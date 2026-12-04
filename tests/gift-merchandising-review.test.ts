import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient } from "../src/lib/db";
import type { AdminDatabase } from "../src/lib/admin/database";
import { AdminError } from "../src/lib/admin/errors";
import {
  giftPlanningMargin,
  parseGiftReviewInput,
  type GiftReviewInput,
} from "../src/lib/admin/gift-review-input";
import {
  listGiftMerchandisingReviews,
  saveGiftMerchandisingReview,
} from "../src/lib/admin/gift-review-store";
import {
  GET as getReviewRoute,
  POST as saveReviewRoute,
} from "../src/app/api/admin/gifts/reviews/route";

const valid = (): GiftReviewInput => ({
  slug: "concept-ramadan-test-gift",
  expectedRevision: 0,
  stage: "planning",
  packagingPlan: { en: "", ar: "" },
  ownerNotes: { en: "Verify both components", ar: "تحقق من المكونات" },
  componentCostMinor: null,
  packagingCostMinor: null,
  laborCostMinor: null,
  proposedPriceMinor: null,
  leadTimeDays: null,
});
const isCode = (code: string) => (error: unknown) =>
  error instanceof AdminError && error.code === code;

test("private gift review input requires exact bounded bilingual fields and integer AED fils", () => {
  assert.deepEqual(parseGiftReviewInput(valid()), valid());
  assert.equal(
    parseGiftReviewInput({
      ...valid(),
      slug: "ramadan-four-dehnal-oud-oils-gift-set",
    }).slug,
    "ramadan-four-dehnal-oud-oils-gift-set",
  );
  const no = [
    { ...valid(), slug: "../admin" },
    { ...valid(), slug: "demo-musk-attar" },
    { ...valid(), unexpected: true },
    { ...valid(), expectedRevision: -1 },
    { ...valid(), expectedRevision: 0.5 },
    { ...valid(), stage: "approved" },
    { ...valid(), ownerNotes: { en: "=SUM(1)", ar: "تم", extra: "x" } },
    { ...valid(), packagingPlan: { en: "x".repeat(1201), ar: "تم" } },
    { ...valid(), ownerNotes: { en: "bad\u0000data", ar: "تم" } },
    { ...valid(), componentCostMinor: -1 },
    { ...valid(), packagingCostMinor: 100000001 },
    { ...valid(), proposedPriceMinor: 0 },
    { ...valid(), proposedPriceMinor: 19.99 },
    { ...valid(), leadTimeDays: 121 },
    { ...valid(), stage: "signoff_pending" },
  ];
  for (const item of no)
    assert.throws(() => parseGiftReviewInput(item), isCode("INVALID_INPUT"));
  const ready: GiftReviewInput = {
    ...valid(),
    stage: "signoff_pending",
    packagingPlan: { en: "Verified dimensions", ar: "الأبعاد المعتمدة" },
    componentCostMinor: 20000,
    packagingCostMinor: 1000,
    laborCostMinor: 500,
    proposedPriceMinor: 30000,
    leadTimeDays: 4,
  };
  assert.equal(parseGiftReviewInput(ready).stage, "signoff_pending");
  assert.deepEqual(giftPlanningMargin(ready), {
    profitMinor: 8500,
    marginPct: (8500 / 30000) * 100,
  });
  assert.equal(giftPlanningMargin(valid()), null);
});

test("owner gift review saves are versioned, audited and never change commercial product rows", async () => {
  const pg = new PGlite();
  try {
    for (const name of [
      "001_catalogue.sql",
      "002_commerce.sql",
      "006_gift_sets.sql",
      "008_gift_merchandising_reviews.sql",
    ])
      await pg.exec(
        await readFile(
          new URL("../db/migrations/" + name, import.meta.url),
          "utf8",
        ),
      );
    const bilingual = JSON.stringify({
      en: "Test Ramadan Gift",
      ar: "هدية رمضان",
    });
    await pg.query(
      "INSERT INTO brands(id,name,wordmark) VALUES('arabian-souq',$1::jsonb,'TEST')",
      [bilingual],
    );
    await pg.query(
      "INSERT INTO products(slug,name,description,brand_id,category,status,is_sample) VALUES($1,$2::jsonb,$2::jsonb,'arabian-souq','gifts','DRAFT',true)",
      [valid().slug, bilingual],
    );
    const adapt = (client: Pick<PGlite, "query">): DatabaseClient => ({
      query: async (sql, values = []) => {
        const result = await client.query(sql, values);
        return {
          ...result,
          rowCount:
            result.rowCount ?? result.affectedRows ?? result.rows.length,
        } as never;
      },
    });
    const database: AdminDatabase = {
      isConfigured: () => true,
      query: adapt(pg).query,
      transaction: <T>(fn: (client: DatabaseClient) => Promise<T>) =>
        pg.transaction((tx) => fn(adapt(tx as never))),
    };

    const initial = await listGiftMerchandisingReviews(adapt(pg));
    assert.equal(initial.length, 1);
    assert.equal(initial[0].revision, 0);
    assert.equal(initial[0].componentCostMinor, null);

    const first = await saveGiftMerchandisingReview(valid(), database);
    assert.equal(first.revision, 1);
    assert.equal(first.stage, "planning");
    await assert.rejects(
      saveGiftMerchandisingReview(valid(), database),
      isCode("STALE_RECORD"),
    );

    const second = await saveGiftMerchandisingReview(
      {
        ...valid(),
        expectedRevision: 1,
        stage: "costing",
        packagingPlan: { en: "Rigid box", ar: "صندوق صلب" },
        componentCostMinor: 20000,
        packagingCostMinor: 1500,
        laborCostMinor: 500,
        proposedPriceMinor: 30000,
        leadTimeDays: 5,
      },
      database,
    );
    assert.equal(second.revision, 2);
    const saved = await listGiftMerchandisingReviews(adapt(pg));
    assert.equal(saved[0].revision, 2);
    assert.equal(saved[0].sourceChanged, false);
    assert.equal(saved[0].stage, "costing");
    assert.equal(Number(saved[0].componentCostMinor), 20000);
    const product = await pg.query<{
      status: string;
      is_sample: boolean;
    }>("SELECT status,is_sample FROM products WHERE slug=$1", [valid().slug]);
    assert.deepEqual(product.rows[0], { status: "DRAFT", is_sample: true });
    const logs = await pg.query<{ action: string }>(
      "SELECT action FROM audit_log WHERE entity_type='product'",
    );
    assert.equal(logs.rows.length, 2);
    assert.ok(logs.rows.every((row) => row.action === "gift.review_saved"));

    await pg.query(
      "UPDATE products SET updated_at=now()+interval '1 minute' WHERE slug=$1",
      [valid().slug],
    );
    const staleContent = await listGiftMerchandisingReviews(adapt(pg));
    assert.equal(staleContent[0].sourceChanged, true);
    await pg.query("UPDATE products SET status='ACTIVE' WHERE slug=$1", [
      valid().slug,
    ]);
    // An active sample preview can still be planned privately.
    const third = await saveGiftMerchandisingReview(
      { ...valid(), expectedRevision: 2, stage: "supplier_review" },
      database,
    );
    assert.equal(third.revision, 3);
    await pg.query("UPDATE products SET is_sample=false WHERE slug=$1", [
      valid().slug,
    ]);
    await assert.rejects(
      saveGiftMerchandisingReview(
        { ...valid(), expectedRevision: 3 },
        database,
      ),
      isCode("NOT_FOUND"),
    );
  } finally {
    await pg.close();
  }
});

test("review endpoints deny unsigned access and cross-origin owner writes", async () => {
  const old = process.env.ADMIN_AUTH_ENABLED;
  process.env.ADMIN_AUTH_ENABLED = "false";
  try {
    const get = await getReviewRoute(
      new Request("https://www.arabiansouq.online/api/admin/gifts/reviews"),
    );
    assert.equal(get.status, 503);
    assert.match(get.headers.get("cache-control") || "", /no-store/);
    const post = await saveReviewRoute(
      new Request("https://www.arabiansouq.online/api/admin/gifts/reviews", {
        method: "POST",
        headers: {
          origin: "https://attacker.example",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(valid()),
      }),
    );
    assert.equal(post.status, 403);
  } finally {
    if (old === undefined) delete process.env.ADMIN_AUTH_ENABLED;
    else process.env.ADMIN_AUTH_ENABLED = old;
  }
});
