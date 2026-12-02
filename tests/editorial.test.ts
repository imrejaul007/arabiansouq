import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import {
  parseEditorialInput,
  type EditorialInput,
} from "../src/lib/editorial-model";
import {
  saveEditorialTransaction,
  conflictsWithReviewedResearch,
  getPublishedGuides,
} from "../src/lib/editorial-store";
import { AdminError } from "../src/lib/admin/errors";
import type { DatabaseClient } from "../src/lib/db";
import { GET, POST } from "../src/app/api/admin/editorial/route";
import { parseGiftPreferences, recommendGifts } from "../src/lib/gifting";
import { products } from "../src/lib/catalog";

const fixture = (): EditorialInput => ({
  slug: "test-editorial-guide",
  kind: "guide",
  status: "published",
  category: "gifts",
  title: { en: "Test gift guide", ar: "دليل هدايا تجريبي" },
  excerpt: {
    en: "A fictional guide used only to verify the bilingual editorial publishing workflow.",
    ar: "دليل افتراضي للاختبار فقط، يُستخدم للتحقق من عمل نشر المحتوى باللغتين ولا يُنشر في المتجر الفعلي.",
  },
  image: "/images/gifting.webp",
  readingMinutes: 3,
  sections: [
    {
      heading: { en: "Test heading", ar: "عنوان تجريبي" },
      paragraphs: [{ en: "This is test content.", ar: "هذا محتوى للاختبار." }],
    },
  ],
  relatedProducts: [],
  relatedGuides: [],
  relatedLinks: [],
  sources: [],
  expectedUpdatedAt: null,
});
const isCode = (code: string) => (error: unknown) =>
  error instanceof AdminError && error.code === code;

test("editorial drafts accept unfinished translations, but publication requires both languages and bounded safe links", () => {
  assert.deepEqual(parseEditorialInput(fixture()), fixture());
  const incomplete = {
    ...fixture(),
    status: "draft",
    title: { en: "Work in progress", ar: "" },
  };
  assert.equal(parseEditorialInput(incomplete).status, "draft");
  for (const invalid of [
    { ...incomplete, status: "published" },
    { ...fixture(), slug: "../admin" },
    { ...fixture(), unexpected: true },
    { ...fixture(), expectedUpdatedAt: "yesterday" },
    { ...fixture(), image: "https://untrusted.example/tracker.svg" },
    {
      ...fixture(),
      relatedLinks: [
        { href: "//untrusted.example", label: { en: "Link", ar: "رابط" } },
      ],
    },
    {
      ...fixture(),
      sections: [
        {
          heading: { en: "Only English", ar: "" },
          paragraphs: [{ en: "Text", ar: "نص" }],
        },
      ],
    },
    {
      ...fixture(),
      sources: [
        {
          title: { en: "Source", ar: "مصدر" },
          supports: { en: "Test", ar: "اختبار" },
          url: "javascript:alert(1)",
        },
      ],
    },
    {
      ...fixture(),
      sections: [
        {
          heading: fixture().title,
          paragraphs: [],
          table: {
            columns: [fixture().title, fixture().title],
            rows: [[fixture().title]],
          },
        },
      ],
    },
  ])
    assert.throws(() => parseEditorialInput(invalid), isCode("INVALID_INPUT"));
  for (const url of ["https://", "not-a-url"])
    assert.throws(
      () =>
        parseEditorialInput({
          ...fixture(),
          sources: [{ title: fixture().title, supports: fixture().title, url }],
        }),
      isCode("INVALID_INPUT"),
    );
});

test("invalid landing product selectors are input errors before any database write", async () => {
  const client = {
    query: async () => {
      throw new Error("Database must not be called");
    },
  } as unknown as DatabaseClient;
  await assert.rejects(
    saveEditorialTransaction(client, {
      ...fixture(),
      kind: "landing",
      path: "/ramadan-gifts/for-her",
      productQuery: "category:unknown",
    }),
    isCode("INVALID_INPUT"),
  );
});

test("native editorial edits are atomic, versioned, optimistic and reversible without overwriting other articles", async () => {
  const db = new PGlite();
  try {
    for (const filename of [
      "001_catalogue.sql",
      "002_commerce.sql",
      "005_editorial.sql",
    ])
      await db.exec(
        await readFile(
          new URL(`../db/migrations/${filename}`, import.meta.url),
          "utf8",
        ),
      );
    const save = (input: EditorialInput) =>
      db.transaction((client) =>
        saveEditorialTransaction(
          client as unknown as DatabaseClient,
          parseEditorialInput(input),
        ),
      );
    const first = await save(fixture());
    const second = await save({ ...fixture(), slug: "another-test-guide" });
    const changed = await save({
      ...fixture(),
      title: { en: "Changed title", ar: "عنوان مُعدّل" },
      expectedUpdatedAt: first.updatedAt,
    });
    assert.notEqual(changed.updatedAt, first.updatedAt);
    assert.equal(changed.publishedAt, first.publishedAt);
    await assert.rejects(
      save({ ...fixture(), expectedUpdatedAt: first.updatedAt }),
      isCode("STALE_RECORD"),
    );
    assert.equal(
      (await db.query("SELECT id FROM editorial_revisions")).rows.length,
      3,
    );
    await assert.rejects(
      db.transaction((client) =>
        saveEditorialTransaction(
          {
            query: async (sql: string, values?: unknown[]) => {
              if (sql.startsWith("INSERT INTO audit_log"))
                throw new Error("audit unavailable");
              return client.query(sql, values);
            },
          } as DatabaseClient,
          {
            ...fixture(),
            status: "draft",
            expectedUpdatedAt: changed.updatedAt,
          },
        ),
      ),
      /audit unavailable/,
    );
    assert.equal(
      (
        await db.query<{ status: string }>(
          "SELECT status FROM editorial_entries WHERE slug=$1",
          [first.slug],
        )
      ).rows[0].status,
      "published",
    );
    const draft = await save({
      ...fixture(),
      status: "draft",
      expectedUpdatedAt: changed.updatedAt,
    });
    assert.equal(draft.status, "draft");
    assert.equal(draft.publishedAt, first.publishedAt);
    assert.equal(
      (
        await db.query<{ document: { title: { en: string } } }>(
          "SELECT document FROM editorial_entries WHERE slug=$1",
          [second.slug],
        )
      ).rows[0].document.title.en,
      second.title.en,
    );
    assert.equal(
      (await db.query("SELECT id FROM editorial_revisions")).rows.length,
      4,
    );
  } finally {
    await db.close();
  }
});

test("editorial APIs remain private and reject cross-origin writes", async () => {
  const old = process.env.ADMIN_AUTH_ENABLED;
  process.env.ADMIN_AUTH_ENABLED = "false";
  try {
    const url = "https://arabiansouq.example/api/admin/editorial";
    const response = await GET(new Request(url));
    assert.equal(response.status, 503);
    assert.match(response.headers.get("cache-control")!, /private.*no-store/);
    const blocked = await POST(
      new Request(url, {
        method: "POST",
        headers: {
          origin: "https://untrusted.example",
          "content-type": "application/json",
        },
        body: JSON.stringify(fixture()),
      }),
    );
    assert.equal(blocked.status, 403);
  } finally {
    if (old === undefined) delete process.env.ADMIN_AUTH_ENABLED;
    else process.env.ADMIN_AUTH_ENABLED = old;
  }
  assert.deepEqual(await getPublishedGuides(), []);
});

test("gift discovery respects real stock, the recipient, budget and unknown sizing", () => {
  const base = {
    ...products[0],
    sample: false,
    gifting: {
      occasions: ["ramadan"] as ("ramadan" | "eid")[],
      recipients: ["for-her"] as "for-her"[],
      productType: "attar" as const,
      sizeRequired: false,
      giftPackagingIncluded: false,
    },
    variants: [
      {
        id: "test-variant",
        label: { en: "Test", ar: "اختبار" },
        price: 200,
        available: true,
      },
    ],
  };
  assert.equal(
    recommendGifts([base], {
      recipient: "for-her",
      budget: 200,
      sizeKnown: false,
    }).length,
    1,
  );
  assert.equal(recommendGifts([base], { recipient: "for-him" }).length, 0);
  assert.equal(recommendGifts([base], { budget: 199 }).length, 0);
  assert.equal(recommendGifts([{ ...base, sample: true }], {}).length, 0);
  assert.equal(
    recommendGifts(
      [{ ...base, variants: [{ ...base.variants[0], available: false }] }],
      {},
    ).length,
    0,
  );
  assert.equal(
    recommendGifts(
      [{ ...base, gifting: { ...base.gifting, sizeRequired: true } }],
      { sizeKnown: false },
    ).length,
    0,
  );
  assert.deepEqual(
    parseGiftPreferences({
      recipient: "for-her",
      type: "tasbih",
      budget: "250.50",
      size: "unknown",
    }),
    {
      recipient: "for-her",
      productType: "tasbih",
      budget: 250.5,
      sizeKnown: false,
    },
  );
  assert.deepEqual(
    parseGiftPreferences({ recipient: "bad", type: ["attar"], budget: "-1" }),
    {},
  );
});

test("a CMS draft cannot create a second indexed page for an approved research topic", async () => {
  const reviewedSlug = "ramadan-2027-gift-planning-uae";
  const title = {
    en: "Planning Ramadan 2027 Gifts in the UAE",
    ar: "تخطيط هدايا رمضان ٢٠٢٧ في الإمارات",
  };
  const blocked = { ...fixture(), slug: reviewedSlug, title };
  assert.equal(conflictsWithReviewedResearch(blocked), true);
  assert.equal(
    conflictsWithReviewedResearch({
      ...blocked,
      slug: "another-slug-for-the-same-article",
    }),
    true,
  );
  assert.equal(
    conflictsWithReviewedResearch({ ...blocked, status: "draft" }),
    false,
  );
  assert.equal(
    conflictsWithReviewedResearch({
      ...blocked,
      slug: "unique-original-guide",
      title: { en: "Distinct fully researched question", ar: "موضوع مختلف" },
    }),
    false,
  );
  await assert.rejects(
    saveEditorialTransaction(
      {
        query: async () => {
          throw new Error("Should reject before contacting the database.");
        },
      } as unknown as DatabaseClient,
      blocked,
    ),
    isCode("INVALID_INPUT"),
  );
});
