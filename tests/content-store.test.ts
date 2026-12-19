import { auditProducts } from "../src/lib/admin/seo-readiness";
import { corporatePageWithEnquiries } from "../src/lib/content-store";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { AdminError } from "../src/lib/admin/errors";
import type { DatabaseClient } from "../src/lib/db";
import {
  defaultEditablePage,
  hasPublishedSalesPolicies,
  missingSalesPolicySlugs,
  parsePageInput,
  parseStoredPages,
  salesPoliciesPublished,
  salesPolicySlugs,
  savePageTransaction,
  type PageInput,
} from "../src/lib/content-store";
import { infoSlugs, type InfoSlug } from "../src/lib/policies";
import { GET, POST } from "../src/app/api/admin/pages/route";
import { hasIndexableProducts } from "../src/lib/site-indexing";

async function migrateDatabase(database: PGlite): Promise<void> {
  const directory = new URL("../db/migrations/", import.meta.url);
  for (const file of (await readdir(directory))
    .filter((name) => name.endsWith(".sql"))
    .sort())
    await database.exec(await readFile(new URL(file, directory), "utf8"));
}

const isCode = (code: string) => (error: unknown) =>
  error instanceof AdminError && error.code === code;
const approvedInput = (slug: InfoSlug = "contact"): PageInput => ({
  slug,
  title: {
    en: "A test merchant's reviewed information",
    ar: "معلومات تاجر تجريبي معتمدة",
  },
  body: {
    en: "Test fixture only: reviewed English store information for a fictional merchant. This is never published to a real store.",
    ar: "بيانات للاختبار فقط: معلومات متجر راجعها تاجر افتراضي. لا تُنشر هذه البيانات في متجر حقيقي، وليست سياسة تشغيل فعلية.",
  },
  published: true,
  expectedUpdatedAt: null,
});
const stored = (slug: InfoSlug) => {
  const { expectedUpdatedAt: _, slug: __, ...page } = approvedInput(slug);
  return { ...page, updatedAt: "2026-12-01T12:00:00.000Z" };
};

test("all information pages start as drafts and unchanged preview text cannot be published", () => {
  for (const slug of infoSlugs) {
    const { updatedAt, ...page } = defaultEditablePage(slug);
    assert.equal(page.published, false);
    assert.equal(updatedAt, null);
    assert.equal(
      parsePageInput({ ...page, expectedUpdatedAt: null }).slug,
      slug,
    );
    assert.throws(
      () =>
        parsePageInput({ ...page, published: true, expectedUpdatedAt: null }),
      isCode("INVALID_INPUT"),
    );
  }
});

test("page inputs require bounded bilingual plain text, a known slug and exact concurrency fields", () => {
  const input = approvedInput();
  assert.deepEqual(parsePageInput(input), input);
  assert.equal(
    parsePageInput({
      ...input,
      body: {
        ...input.body,
        en: "  " + input.body.en + "\r\n\r\nA paragraph.  ",
      },
    }).body.en,
    input.body.en + "\n\nA paragraph.",
  );
  for (const invalid of [
    { ...input, slug: "../admin" },
    { ...input, title: { en: "Missing Arabic" } },
    { ...input, title: { ...input.title, en: "x".repeat(161) } },
    { ...input, body: { ...input.body, ar: "" } },
    { ...input, body: { ...input.body, ar: 42 } },
    { ...input, body: { ...input.body, en: "x".repeat(12001) } },
    { ...input, body: { ...input.body, en: input.body.en + "\u0000" } },
    { ...input, body: { ...input.body, fr: "unexpected field" } },
    { ...input, published: "true" },
    { ...input, expectedUpdatedAt: "2026-02-30T12:00:00.000Z" },
    { ...input, expectedUpdatedAt: "yesterday" },
    { ...input, admin: true },
  ])
    assert.throws(() => parsePageInput(invalid), isCode("INVALID_INPUT"));
  const scriptText = `${input.body.en}\n\n<script>alert('literal text')</script>`;
  assert.equal(
    parsePageInput({ ...input, body: { ...input.body, en: scriptText } }).body
      .en,
    scriptText,
  );
});

test("only complete valid published merchant contact and sales policies satisfy readiness", () => {
  const records = Object.fromEntries(
    salesPolicySlugs.map((slug) => [slug, stored(slug)]),
  );
  assert.equal(salesPoliciesPublished(parseStoredPages(records)), true);
  assert.deepEqual(missingSalesPolicySlugs(parseStoredPages(records)), []);
  assert.deepEqual(missingSalesPolicySlugs({}), [...salesPolicySlugs]);
  for (const slug of salesPolicySlugs) {
    assert.deepEqual(
      missingSalesPolicySlugs(
        parseStoredPages({
          ...records,
          [slug]: { ...stored(slug), published: false },
        }),
      ),
      [slug],
    );
    assert.equal(
      salesPoliciesPublished(
        parseStoredPages({
          ...records,
          [slug]: { ...stored(slug), published: false },
        }),
      ),
      false,
    );
    assert.equal(
      salesPoliciesPublished(
        parseStoredPages({
          ...records,
          [slug]: { ...stored(slug), body: { en: "Missing Arabic" } },
        }),
      ),
      false,
    );
  }
  assert.deepEqual(parseStoredPages(null), {});
  assert.deepEqual(parseStoredPages([]), {});
  assert.deepEqual(
    parseStoredPages({
      contact: { ...stored("contact"), updatedAt: "not-a-date" },
    }),
    {},
  );
  assert.deepEqual(
    parseStoredPages({
      contact: {
        ...stored("contact"),
        body: defaultEditablePage("contact").body,
      },
    }),
    {},
  );
});

test("policy readiness is false without a configured database", async () => {
  const old = process.env.DATABASE_URL;
  delete process.env.DATABASE_URL;
  try {
    assert.equal(await hasPublishedSalesPolicies(), false);
  } finally {
    if (old !== undefined) process.env.DATABASE_URL = old;
  }
});

test("pages API requires owner authentication and same-origin mutations and never caches private responses", async () => {
  const old = process.env.ADMIN_AUTH_ENABLED;
  process.env.ADMIN_AUTH_ENABLED = "false";
  try {
    const url = "https://arabiansouq.example/api/admin/pages";
    const response = await GET(new Request(url));
    assert.equal(response.status, 503);
    assert.match(response.headers.get("cache-control")!, /no-store/);
    assert.equal(
      (
        await POST(
          new Request(url, {
            method: "POST",
            headers: {
              origin: "https://arabiansouq.example",
              "content-type": "application/json",
            },
            body: "{}",
          }),
        )
      ).status,
      503,
    );
    assert.equal(
      (
        await POST(
          new Request(url, {
            method: "POST",
            headers: {
              origin: "https://untrusted.example",
              "content-type": "application/json",
            },
            body: "{}",
          }),
        )
      ).status,
      403,
    );
  } finally {
    if (old === undefined) delete process.env.ADMIN_AUTH_ENABLED;
    else process.env.ADMIN_AUTH_ENABLED = old;
  }
});

test("native policy persistence preserves other pages, rejects stale edits and rolls back when the audit write fails", async () => {
  const database = new PGlite();
  try {
    await migrateDatabase(database);
    const save = (input: PageInput) =>
      database.transaction((client) =>
        savePageTransaction(
          client as unknown as DatabaseClient,
          parsePageInput(input),
        ),
      );
    const contact = await save(approvedInput());
    const about = await save(approvedInput("about"));
    const second = await save({
      ...approvedInput(),
      title: { en: "Updated title", ar: "عنوان محدّث" },
      expectedUpdatedAt: contact.updatedAt,
    });
    assert.notEqual(second.updatedAt, contact.updatedAt);
    const row = await database.query<{ value: unknown }>(
      "SELECT value FROM commerce_settings WHERE key='pages'",
    );
    const pages = parseStoredPages(row.rows[0].value);
    assert.equal(pages.contact?.title.en, "Updated title");
    assert.equal(pages.about?.updatedAt, about.updatedAt);
    await assert.rejects(
      save({ ...approvedInput(), expectedUpdatedAt: contact.updatedAt }),
      isCode("STALE_RECORD"),
    );
    assert.equal(
      (await database.query("SELECT id FROM audit_log")).rows.length,
      3,
    );
    await assert.rejects(
      database.transaction((client) =>
        savePageTransaction(
          {
            query: async (sql: string, values?: unknown[]) => {
              if (sql.startsWith("INSERT INTO audit_log"))
                throw new Error("simulated audit storage failure");
              return client.query(sql, values);
            },
          } as DatabaseClient,
          {
            ...approvedInput(),
            published: false,
            expectedUpdatedAt: second.updatedAt,
          },
        ),
      ),
      /simulated audit storage failure/,
    );
    const afterFailure = parseStoredPages(
      (
        await database.query<{ value: unknown }>(
          "SELECT value FROM commerce_settings WHERE key='pages'",
        )
      ).rows[0].value,
    );
    assert.equal(afterFailure.contact?.published, true);
    assert.equal(afterFailure.contact?.updatedAt, second.updatedAt);
    const draft = await save({
      ...approvedInput(),
      published: false,
      expectedUpdatedAt: second.updatedAt,
    });
    assert.equal(draft.published, false);
    const audit = await database.query<{
      action: string;
      details: Record<string, unknown>;
    }>("SELECT action,details FROM audit_log WHERE action='page.draft_saved'");
    assert.equal(audit.rows[0].details.previouslyPublished, true);
    assert.equal("body" in audit.rows[0].details, false);
  } finally {
    await database.close();
  }
});

test("indexing requires an active real bilingual product and priced variant from an active brand", async () => {
  const database = new PGlite();
  const connection = database as unknown as DatabaseClient;
  try {
    await migrateDatabase(database);
    assert.equal(await hasIndexableProducts(connection), false);
    await database.query(
      "INSERT INTO brands(id,name,wordmark) VALUES('test-house',$1::jsonb,'TEST')",
      [JSON.stringify({ en: "Test", ar: "اختبار" })],
    );
    const product = await database.query<{ id: string }>(
      "INSERT INTO products(slug,name,brand_id,category,status,is_sample) VALUES('test-item',$1::jsonb,'test-house','fragrance','ACTIVE',true) RETURNING id",
      [JSON.stringify({ en: "Test item", ar: "قطعة اختبار" })],
    );
    await database.query(
      "INSERT INTO variants(product_id,sku,label,price_minor) VALUES($1,'TEST-1',$2::jsonb,1000)",
      [product.rows[0].id, JSON.stringify({ en: "One", ar: "واحد" })],
    );
    assert.equal(
      await hasIndexableProducts(connection),
      false,
      "sample-only stock cannot activate indexing",
    );
    await database.query("UPDATE products SET is_sample=false");
    assert.equal(
      await hasIndexableProducts(connection),
      true,
      "sold-out real items may remain discoverable",
    );
    for (const [disable, restore] of [
      [
        "UPDATE products SET status='DRAFT'",
        "UPDATE products SET status='ACTIVE'",
      ],
      [
        "UPDATE products SET name=jsonb_set(name,'{ar}','\"\"')",
        "UPDATE products SET name=jsonb_set(name,'{ar}','\"اختبار\"')",
      ],
      ["UPDATE brands SET active=false", "UPDATE brands SET active=true"],
      ["UPDATE variants SET active=false", "UPDATE variants SET active=true"],
      [
        "UPDATE variants SET price_minor=0",
        "UPDATE variants SET price_minor=1000",
      ],
    ]) {
      await database.query(disable);
      assert.equal(await hasIndexableProducts(connection), false);
      await database.query(restore);
    }
    await database.query(
      "INSERT INTO variants(product_id,sku,label,price_minor,sold_individually) VALUES($1,'INTERNAL',$2::jsonb,0,false)",
      [product.rows[0].id, JSON.stringify({ en: "Internal", ar: "داخلي" })],
    );
    const first = (await auditProducts(connection, 1)).rows[0];
    assert.equal(first.activeVariants, 1);
    assert.equal(first.pricedVariants, 1);
    assert.equal(first.stockedVariants, 0);
    await database.query(
      "INSERT INTO products(slug,name,brand_id,category,status,is_sample) SELECT 'audit-'||n,name,brand_id,category,status,false FROM products CROSS JOIN generate_series(1,200) n WHERE slug='test-item'",
    );
    const last = (await auditProducts(connection, 5)).rows;
    assert.equal(last.length, 1);
    assert.equal(last[0].slug, "test-item");
  } finally {
    await database.close();
  }
});

test("only the retired corporate enquiry notice is replaced in published copy", async () => {
  const release = JSON.parse(
    await readFile(
      new URL(
        "../data/public-information-pages-2026-12-02.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const source = release.published.find(
    (entry: { slug: string }) => entry.slug === "corporate-gifting",
  ).body;
  const copy = corporatePageWithEnquiries(source);
  assert.match(copy.en, /Use the enquiry form/);
  assert.match(copy.ar, /نموذج الاستفسار/);
  assert.ok(!copy.en.includes("should appear only after"));
  for (const locale of ["en", "ar"] as const)
    assert.deepEqual(
      copy[locale].split("\n\n").slice(0, -1),
      source[locale].split("\n\n").slice(0, -1),
    );
  const edited = {
    en: "A merchant's updated corporate brief.",
    ar: "تفاصيل اعتمدها التاجر.",
  };
  assert.deepEqual(corporatePageWithEnquiries(edited), edited);
});
