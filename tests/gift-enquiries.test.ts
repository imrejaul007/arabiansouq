import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient, transaction } from "../src/lib/db";
import {
  listGiftEnquiries,
  giftEnquiryPeriods,
  parseGiftEnquiry,
  saveGiftEnquiry,
} from "../src/lib/gift-enquiries";
import { handleGiftEnquiry } from "../src/lib/gift-enquiry-http";
import {
  getGiftEnquiryTopic,
  readGiftEnquiryTopic,
} from "../src/lib/gift-enquiry-topics";
import { giftGuides } from "../src/lib/gift-guides";
import { finderEnquiryMessage, giftServices } from "../src/lib/gift-services";
import { parseGiftPreferences } from "../src/lib/gifting";
import designs from "../data/ramadan-gifts-20-concepts.json";

const origin = "https://arabiansouq.online";
const sample = () => ({
  requestId: randomUUID(),
  locale: "en" as const,
  guide: "for-sister",
  email: "test+gift@example.com",
  message: "Is a set available?",
});
function post(
  input: unknown,
  form = false,
  headers: Record<string, string> = {},
) {
  const body =
    typeof input === "string"
      ? input
      : form
        ? new URLSearchParams(input as Record<string, string>).toString()
        : JSON.stringify(input);
  return new Request(origin + "/api/gift-enquiries", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": form
        ? "application/x-www-form-urlencoded"
        : "application/json",
      ...headers,
    },
    body,
  });
}

test("enquiry validation accepts public guides, multiline messages and a bounded reply address", () => {
  const input = sample();
  assert.deepEqual(parseGiftEnquiry(input), input);
  assert.deepEqual(parseGiftEnquiry({ ...input, message: undefined }), {
    ...input,
    message: "",
  });
  assert.equal(
    parseGiftEnquiry({ ...input, message: "أختي\r\nتحب العود" })?.message,
    "أختي\nتحب العود",
  );
  assert.ok(parseGiftEnquiry({ ...input, message: "🎁".repeat(1000) }));
  assert.ok(parseGiftEnquiry({ ...input, message: "a\r\n".repeat(500) }));
  for (const extra of [
    { requestId: "not-a-uuid" },
    { requestId: "10000000-0000-1000-8000-000000000000" },
    { guide: "../admin" },
    { guide: "nonexistent" },
    { locale: "fr" },
    { email: "x" },
    { email: "a@example.com\nBcc:foo@example.com" },
    { message: "🎁".repeat(1001) },
    { message: "x\u0000" },
    { message: "\ud800" },
    { message: null },
    { extra: true },
  ]) {
    assert.equal(parseGiftEnquiry({ ...input, ...extra }), null);
  }
});

test("all public service, guide and design references fit the legacy column, are unique and round-trip in the owner inbox", () => {
  const keys = new Set<string>();
  for (const { data, path, sku } of [
    ...Object.keys(giftServices).map((slug) => ({
      data: { service: slug },
      path: slug === "gift-advice" ? "/contact?topic=gift-advice" : "/" + slug,
      sku: undefined,
    })),
    ...giftGuides.map(({ slug }) => ({
      data: { guide: slug },
      path: "/gifts/" + slug,
      sku: undefined,
    })),
    ...designs.map(({ slug, sku }) => ({
      data: { design: slug },
      path: "/products/" + slug,
      sku,
    })),
  ]) {
    const topic = getGiftEnquiryTopic(data);
    assert.ok(topic);
    assert.equal(topic.path, path);
    assert.equal(topic.design?.sku, sku);
    assert.ok(topic.label.en && topic.label.ar);
    assert.match(topic.key, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(topic.key.length <= 120);
    assert.ok(!keys.has(topic.key));
    keys.add(topic.key);
    assert.deepEqual(readGiftEnquiryTopic(topic.key), topic);
  }
  assert.equal(readGiftEnquiryTopic("unknown-legacy-topic"), undefined);
});

test("service briefs retain only the visible choices and go back to the correct page in both languages", async () => {
  const { guide, ...rest } = sample();
  const prefs = parseGiftPreferences({
    recipient: "hosts",
    type: "oud",
    budget: "250",
    size: "unknown",
  });
  assert.equal(finderEnquiryMessage("en", {}), "");
  const brief = {
    quantity: "12",
    unitBudget: "180.50",
    city: "أبوظبي",
    requestedDate: "2027-02-11",
  };
  for (const locale of ["en", "ar"] as const) {
    const message = finderEnquiryMessage(locale, prefs);
    assert.match(message, /250/);
    assert.match(message, locale === "en" ? /iftar host/ : /مضيف الإفطار/);
    assert.match(message, locale === "en" ? /Oud chips/ : /خشب العود/);
    assert.match(message, locale === "en" ? /size/ : /المقاس/);
    for (const service of Object.keys(giftServices)) {
      const input = {
        ...rest,
        locale,
        service,
        message,
        ...(service === "corporate-gifting" ? brief : {}),
      };
      const captured: typeof saveGiftEnquiry = async (data) => {
        assert.equal(data.service, service);
        assert.ok(data.message.endsWith(message));
        if (service === "corporate-gifting") {
          for (const value of Object.values(brief))
            assert.ok(data.message.includes(value));
          assert.ok(!("quantity" in data));
        }
        return { status: "received" };
      };
      assert.equal(
        (await handleGiftEnquiry(post(input), captured)).status,
        200,
      );
      const response = await handleGiftEnquiry(post(input, true), captured);
      assert.equal(response.status, 303);
      const path =
        service === "gift-advice"
          ? "/contact?topic=gift-advice&"
          : "/" + service + "?";
      assert.equal(
        response.headers.get("location"),
        origin + "/" + locale + path + "enquiry=received#gift-enquiry",
      );
    }
  }
  for (const extra of [
    { service: "unknown" },
    { guide, service: "gift-builder" },
    { service: "ramadan-gifts", city: "Dubai" },
    { service: "corporate-gifting", quantity: "0" },
    { service: "corporate-gifting", requestedDate: "2027-02-30" },
    { service: "corporate-gifting", unitBudget: "-1" },
    { service: "corporate-gifting", city: "City\nforged line" },
  ]) {
    assert.equal(parseGiftEnquiry({ ...rest, ...extra }), null);
  }
});

test("design form responses return to the exact localised design and never accept an ambiguous or unknown topic", async () => {
  const { guide, ...fields } = sample();
  const design = designs[0].slug;
  for (const locale of ["en", "ar"]) {
    const input = { ...fields, design, locale };
    const path = `/${locale}/products/${design}`;
    const record: typeof saveGiftEnquiry = async (data) => {
      assert.deepEqual(data, input);
      return { status: "received" };
    };
    const json = await handleGiftEnquiry(post(input), record);
    assert.deepEqual(await json.json(), { received: true });
    const native = await handleGiftEnquiry(post(input, true), record);
    assert.equal(native.status, 303);
    assert.equal(
      native.headers.get("location"),
      origin + path + "?enquiry=received#gift-enquiry",
    );
    const invalid = await handleGiftEnquiry(
      post({ ...input, email: "bad" }, true),
      record,
    );
    assert.equal(invalid.status, 400);
    assert.ok(
      (await invalid.text()).includes('href="' + path + '#gift-enquiry"'),
    );
  }
  for (const data of [
    fields,
    { ...fields, guide, design },
    { ...fields, guide: "design-" + design },
    { ...fields, design: "concept-ramadan-four-dehn-al-oud-discovery" },
    { ...fields, design: "for-sister" },
    { ...fields, design: "https://other.example/product" },
    { ...fields, design: [design] },
    { ...fields, design, sku: designs[0].sku },
  ])
    assert.equal(parseGiftEnquiry(data), null);
});

test("public transport enforces origin, bounded body, proper form redirect and private error responses", async () => {
  const input = sample();
  let writes = 0;
  const record: typeof saveGiftEnquiry = async (fields) => {
    writes++;
    assert.equal(fields.email, input.email);
    return { status: "received" };
  };
  const ok = await handleGiftEnquiry(post(input), record);
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { received: true });
  assert.match(ok.headers.get("cache-control") || "", /no-store/);
  const arabic = { ...input, locale: "ar" };
  const form = await handleGiftEnquiry(post(arabic, true), record);
  assert.equal(form.status, 303);
  assert.equal(
    form.headers.get("location"),
    origin + "/ar/gifts/for-sister?enquiry=received#gift-enquiry",
  );
  const malformed = await handleGiftEnquiry(
    post({ ...arabic, email: "BAD-sentinel" }, true),
    record,
  );
  assert.equal(malformed.status, 400);
  const body = await malformed.text();
  assert.match(body, /dir="rtl"/);
  assert.match(body, /href="\/ar\/gifts\/for-sister#gift-enquiry"/);
  assert.doesNotMatch(body, /BAD-sentinel/);
  for (const [req, code] of [
    [post(input, false, { Origin: "https://elsewhere.example" }), 403],
    [post(input, true, { "Sec-Fetch-Site": "cross-site" }), 403],
    [post(input, false, { "Content-Type": "text/plain" }), 415],
    [post("{"), 400],
    [post("locale=en&locale=ar", true), 400],
    [post("message=%E4%", true), 400],
    [post("x".repeat(24577)), 413],
    [post("x".repeat(24577), true), 413],
  ] as const)
    assert.equal((await handleGiftEnquiry(req, record)).status, code);
  assert.equal(writes, 2);
  for (const formMode of [true, false]) {
    const conflict = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => ({ status: "conflict" }),
    );
    assert.equal(conflict.status, 409);
    const limited = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => ({ status: "limited", retryAfter: 123 }),
    );
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get("retry-after"), "123");
    const unavailable = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => {
        throw Error("sensitive internal info");
      },
    );
    assert.equal(unavailable.status, 503);
    assert.doesNotMatch(
      await unavailable.text(),
      /sensitive internal info|example.com/,
    );
  }
});

test("Postgres persists one enquiry across retries, enforces per-client limits, and pages the protected inbox stably", async () => {
  const pg = new PGlite();
  const adapt = (db: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await db.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const transact: typeof transaction = (fn) =>
    pg.transaction((tx) => fn(adapt(tx)));
  try {
    await pg.exec(
      "CREATE ROLE arabian_app; GRANT USAGE ON SCHEMA public TO arabian_app;",
    );
    for (const migration of ["001_catalogue.sql", "009_gift_enquiries.sql"]) {
      await pg.exec(
        await readFile(
          new URL("../db/migrations/" + migration, import.meta.url),
          "utf8",
        ),
      );
    }
    await pg.exec(
      "GRANT SELECT,INSERT,UPDATE,DELETE ON rate_limits TO arabian_app; SET ROLE arabian_app;",
    );
    const input = sample();
    const save: typeof saveGiftEnquiry = (data, bucket) =>
      saveGiftEnquiry(data, bucket, transact);
    const responses = await Promise.all([
      handleGiftEnquiry(post(input), save),
      handleGiftEnquiry(post(input, true), save),
    ]);
    assert.deepEqual(
      responses.map((r) => r.status),
      [200, 303],
    );
    assert.equal(
      (await handleGiftEnquiry(post({ ...input, message: "changed" }), save))
        .status,
      409,
    );
    assert.equal(
      (await pg.query<{ hits: number }>("SELECT hits FROM rate_limits")).rows[0]
        .hits,
      1,
    );
    const { guide: _guide, ...plain } = sample();
    const corporate = {
      ...plain,
      service: "corporate-gifting",
      quantity: "21",
      unitBudget: "150",
      city: "Abu Dhabi",
    };
    assert.equal(
      (await handleGiftEnquiry(post(corporate, true), save)).status,
      303,
    );
    assert.equal((await handleGiftEnquiry(post(corporate), save)).status, 200);
    assert.equal(
      (await handleGiftEnquiry(post({ ...corporate, quantity: "22" }), save))
        .status,
      409,
    );
    for (let i = 0; i < 3; i++)
      assert.equal((await handleGiftEnquiry(post(sample()), save)).status, 200);
    const sixth = await handleGiftEnquiry(post(sample()), save);
    assert.equal(sixth.status, 429);
    assert.ok(Number(sixth.headers.get("retry-after")) > 0);
    assert.deepEqual(
      await (await handleGiftEnquiry(post(input), save)).json(),
      { received: true },
    );
    assert.equal(
      (
        await pg.query<{ count: number }>(
          "SELECT count(*)::integer AS count FROM gift_enquiries",
        )
      ).rows[0].count,
      5,
    );
    const inbox = await listGiftEnquiries(undefined, adapt(pg));
    assert.equal(inbox.rows.length, 5);
    const receivedBrief = inbox.rows.find(
      (row) => row.requestId === corporate.requestId,
    );
    assert.equal(receivedBrief?.topicKey, "service-corporate-gifting");
    assert.ok(receivedBrief?.message.includes("Number of gifts — 21"));
    assert.ok(receivedBrief?.message.includes("Budget per gift (AED) — 150"));
    assert.ok(receivedBrief?.message.includes("Delivery city — Abu Dhabi"));
    assert.deepEqual([inbox.newer, inbox.older], [undefined, undefined]);
    assert.ok(
      inbox.rows.some(
        (row) =>
          row.requestId === input.requestId &&
          row.message === input.message &&
          row.email === input.email,
      ),
    );
    const privileges = await pg.query(
      "SELECT has_table_privilege(current_user,'gift_enquiries','UPDATE') AS can_update, has_table_privilege(current_user,'gift_enquiries','DELETE') AS can_delete",
    );
    assert.deepEqual(privileges.rows[0], {
      can_update: false,
      can_delete: false,
    });
    await pg.query(`INSERT INTO gift_enquiries(request_id,locale,guide,email,message,created_at)
        SELECT gen_random_uuid(),'ar','for-family','other@example.com','',now() FROM generate_series(1,50)`);
    const first = await listGiftEnquiries(undefined, adapt(pg));
    const second = await listGiftEnquiries(
      { direction: "older", id: first.older! },
      adapt(pg),
    );
    const third = await listGiftEnquiries(
      { direction: "older", id: second.older! },
      adapt(pg),
    );
    assert.deepEqual(
      [first.rows.length, second.rows.length, third.rows.length],
      [25, 25, 5],
    );
    assert.equal(first.newer, undefined);
    assert.equal(third.older, undefined);
    assert.equal(
      new Set(
        [...first.rows, ...second.rows, ...third.rows].map((r) => r.requestId),
      ).size,
      55,
    );
    await pg.query(
      "INSERT INTO gift_enquiries(request_id,locale,guide,email) VALUES($1,'ar','for-family','new@example.com')",
      [randomUUID()],
    );
    const previous = await listGiftEnquiries(
      { direction: "newer", id: third.newer! },
      adapt(pg),
    );
    assert.deepEqual(
      previous.rows.map((r) => r.requestId),
      second.rows.map((r) => r.requestId),
    );
    assert.equal(
      (
        await listGiftEnquiries(
          { direction: "older", id: randomUUID() },
          adapt(pg),
        )
      ).rows.length,
      0,
    );
    // Work in a historical interval, independent of the running clock and other fixture enquiries.
    await pg.query(`INSERT INTO gift_enquiries(request_id,locale,guide,email,created_at)
      VALUES(gen_random_uuid(),'ar','question-gold-hallmarks-questions','sample@example.test','2020-02-28T19:59:59Z'),
        (gen_random_uuid(),'ar','question-gold-hallmarks-questions','sample@example.test','2020-02-28T20:00:00Z'),
        (gen_random_uuid(),'ar','question-gold-hallmarks-questions','sample@example.test','2020-02-29T01:30:00Z'),
        (gen_random_uuid(),'en','for-sister','sample@example.test','2020-03-27T19:59:59Z'),
        (gen_random_uuid(),'en','for-sister','sample@example.test','2020-03-27T20:00:00Z')`);
    const report = await giftEnquiryPeriods(
      new Date("2020-03-27T21:30:00Z"),
      adapt(pg),
    );
    assert.equal(report.end.toISOString(), "2020-03-27T20:00:00.000Z");
    assert.deepEqual(report.rows, [
      {
        topicKey: "question-gold-hallmarks-questions",
        locale: "ar",
        recent: 2,
        prior: 1,
      },
      { topicKey: "for-sister", locale: "en", recent: 1, prior: 0 },
    ]);
  } finally {
    await pg.close();
  }
});

test("a design enquiry requires a current public illustrated box, retains its reference on retry and reaches the protected inbox", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const adapt = (db: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await db.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const save: typeof saveGiftEnquiry = (input, address) =>
    saveGiftEnquiry(input, address, (fn) =>
      pg.transaction((tx) => fn(adapt(tx))),
    );
  const migrationPath = new URL("../db/migrations/", import.meta.url);
  for (const name of (await readdir(migrationPath))
    .filter((n) => n.endsWith(".sql"))
    .sort())
    await pg.exec(await readFile(new URL(name, migrationPath), "utf8"));
  const { guide, ...fields } = sample();
  const [first, second] = designs;
  const input = { ...fields, design: first.slug };
  const newEnquiry = () => ({ ...input, requestId: randomUUID() });
  assert.equal((await handleGiftEnquiry(post(input), save)).status, 400);
  await pg.query(
    "INSERT INTO brands(id,name,wordmark) VALUES ('box-house',$1::jsonb,'BOX')",
    [JSON.stringify(first.name)],
  );
  const row = await pg.query<{ id: string }>(
    "INSERT INTO products(slug,name,brand_id,category,status,is_sample,gifting) VALUES ($1,$2::jsonb,'box-house','gifts','ACTIVE',true,$3::jsonb) RETURNING id",
    [first.slug, JSON.stringify(first.name), JSON.stringify(first.gifting)],
  );
  await pg.query(
    "INSERT INTO variants(sku,product_id,label,price_minor) VALUES ($1,$2,$3::jsonb,100)",
    [first.sku, row.rows[0].id, JSON.stringify(first.name)],
  );
  const receipt = await handleGiftEnquiry(post(input), save);
  assert.equal(receipt.status, 200);
  const inbox = await listGiftEnquiries(undefined, adapt(pg));
  assert.equal(inbox.rows.length, 1);
  assert.equal(inbox.rows[0].requestId, input.requestId);
  assert.equal(inbox.rows[0].message, input.message);
  assert.equal(inbox.rows[0].email, input.email);
  assert.equal(
    readGiftEnquiryTopic(inbox.rows[0].topicKey)?.design?.sku,
    first.sku,
  );
  assert.equal(
    (await handleGiftEnquiry(post({ ...input, design: second.slug }), save))
      .status,
    409,
  );
  assert.equal(
    (await handleGiftEnquiry(post({ ...fields, guide }), save)).status,
    409,
  );
  for (const [disable, restore] of [
    [
      "UPDATE products SET status='DRAFT'",
      "UPDATE products SET status='ACTIVE'",
    ],
    [
      "UPDATE products SET is_sample=false",
      "UPDATE products SET is_sample=true",
    ],
    ["UPDATE brands SET active=false", "UPDATE brands SET active=true"],
    ["UPDATE variants SET active=false", "UPDATE variants SET active=true"],
    [
      "UPDATE variants SET sku='CONCEPT-RAM27-02'",
      "UPDATE variants SET sku='CONCEPT-RAM27-01'",
    ],
  ]) {
    await pg.exec(disable);
    assert.equal((await handleGiftEnquiry(post(input), save)).status, 200);
    const rejected = await handleGiftEnquiry(post(newEnquiry(), true), save);
    assert.equal(rejected.status, 400);
    assert.ok(!(await rejected.text()).includes(first.slug));
    await pg.exec(restore);
  }
  assert.equal((await listGiftEnquiries(undefined, adapt(pg))).rows.length, 1);
  assert.equal(
    (await pg.query<{ hits: number }>("SELECT hits FROM rate_limits")).rows[0]
      .hits,
    1,
  );
  const variantId = (await pg.query<{ id: string }>("select id from variants"))
    .rows[0].id;
  const pack = first.slug + "-" + variantId;
  const item = {
    ...fields,
    requestId: randomUUID(),
    locale: "en",
    pack,
    quantity: "3",
    city: "Dubai",
    message: "Check delivery",
    intent: "order",
  };
  for (const extra of [
    { city: " " },
    { quantity: "" },
    { intent: "paid" },
    { pack: "../bad-" + variantId },
    { guide },
    { quantity: "0" },
    { pack: "x" + "a".repeat(80) + "-" + variantId },
  ])
    assert.equal(parseGiftEnquiry({ ...item, ...extra }), null);
  assert.equal((await handleGiftEnquiry(post(item), save)).status, 400);
  await pg.exec("update products set enquiry_listing=true");
  assert.equal(
    (
      await handleGiftEnquiry(
        post({ ...item, pack: first.slug + "-" + randomUUID() }),
        save,
      )
    ).status,
    400,
  );
  const res = await handleGiftEnquiry(post(item, true), save);
  assert.equal(res.status, 303);
  assert.ok(
    res.headers
      .get("location")
      ?.includes(
        "/products/" +
          first.slug +
          "?variant=" +
          variantId +
          "&enquiry=received#gift-enquiry",
      ),
  );
  const received = (await listGiftEnquiries(undefined, adapt(pg))).rows.find(
    (r) => r.requestId === item.requestId,
  )!;
  assert.equal(readGiftEnquiryTopic(received.topicKey)?.pack?.id, variantId);
  assert.match(received.message, /^Order request pending confirmation/);
  assert.match(
    parseGiftEnquiry({ ...item, locale: "ar" })!.message,
    /^طلب شراء بانتظار التأكيد/,
  );
  assert.ok(
    parseGiftEnquiry({ ...item, intent: "question", quantity: "", city: "" }),
  );
  assert.match(received.message, /Quantity — 3/);
  assert.match(received.message, /Dubai/);
  assert.equal((await handleGiftEnquiry(post(item), save)).status, 200);
  assert.deepEqual(
    (
      await pg.query(
        "SELECT city,quantity,design,variant_id FROM online_orders WHERE request_id=$1",
        [item.requestId],
      )
    ).rows,
    [{ city: "Dubai", quantity: 3, design: true, variant_id: variantId }],
  );
  await pg.exec("update variants set active=false");
  assert.equal((await handleGiftEnquiry(post(item), save)).status, 200);
  assert.equal(
    (await handleGiftEnquiry(post({ ...item, requestId: randomUUID() }), save))
      .status,
    400,
  );
});

import {
  currentQuotes,
  saveQuote,
  quoteHistory,
} from "../src/lib/admin/gift-quotes";
test("private quotes retain revisions, reject stale edits and validate AED inputs", async () => {
  const pg = new PGlite();
  try {
    for (const file of ["009_gift_enquiries.sql", "010_gift_quotes.sql"])
      await pg.exec(
        await readFile(
          new URL("../db/migrations/" + file, import.meta.url),
          "utf8",
        ),
      );
    const db = pg as unknown as DatabaseClient;
    const requestId = randomUUID();
    await pg.query(
      "INSERT INTO gift_enquiries(request_id,locale,guide,email) VALUES ($1,'en','service-corporate-gifting','test@example.org')",
      [requestId],
    );
    const details = {
      description: "Gift set",
      terms: "Approval pending",
      qty: "10",
      price: "10.50",
      extra: "0",
      stage: "draft",
    };
    const first = { requestId, revision: 0, details };
    assert.equal((await saveQuote(first, db)).revision, 1);
    await assert.rejects(saveQuote(first, db), { status: 409 });
    await assert.rejects(
      saveQuote(
        { ...first, revision: 1, details: { ...details, price: "-5" } },
        db,
      ),
      { status: 400 },
    );
    await saveQuote(
      {
        ...first,
        revision: 1,
        details: {
          ...details,
          stage: "quoted",
          owner: "Sales",
          approvalRef: "proof-1",
        },
      },
      db,
    );
    const history = await quoteHistory(requestId, undefined, db);
    assert.deepEqual(
      history.rows.map((r) => r.revision),
      [2, 1],
    );
    assert.equal(history.next, null);
    assert.equal(history.rows[0].details.owner, "Sales");
    assert.equal(history.rows[0].details.approvalRef, "proof-1");
    assert.equal(history.rows[1].details.owner, undefined);
    await assert.rejects(
      saveQuote(
        {
          ...first,
          revision: 2,
          details: { ...details, owner: "x".repeat(101) },
        },
        db,
      ),
      { status: 400 },
    );
    assert.deepEqual(
      (await quoteHistory(requestId, 2, db)).rows.map((r) => r.details.stage),
      ["draft"],
    );
    assert.equal(
      (await currentQuotes([requestId], db))[0].details.stage,
      "quoted",
    );
    assert.equal(
      (await pg.query("SELECT revision FROM gift_quote_revisions")).rows.length,
      2,
    );
  } finally {
    await pg.close();
  }
});
