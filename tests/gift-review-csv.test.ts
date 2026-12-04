import assert from "node:assert/strict";
import test from "node:test";
import {
  giftComponentReviewCsv,
  giftBoxReviewCsv,
  safeCsvCell,
} from "../src/lib/admin/gift-review-csv";
import {
  giftComponentNeedsReview,
  getOwnerGiftDraftComponents,
  type GiftDraftComponent,
  type GiftDraftRecord,
} from "../src/lib/admin/gift-drafts";
import type { DatabaseClient } from "../src/lib/db";
import { GET as exportGifts } from "../src/app/api/admin/gifts/export/route";

const component: GiftDraftComponent = {
  giftSlug: "concept-ramadan-abaya-and-attar",
  giftName: { en: "Abaya and Attar", ar: "عباية وعطر" },
  giftSku: "CONCEPT-R27-004",
  componentSku: "DEMO-AM-MUSK-6",
  componentName: { en: "Soft Musk Attar", ar: "عطر مسك" },
  componentLabel: { en: "6 ml", ar: "٦ مل" },
  componentBrand: "al-mutalib",
  quantity: 2,
  unitReferenceMinor: "6900",
  onHand: 0,
  availableStock: 0,
  componentActive: true,
  componentProductStatus: "ACTIVE",
  componentSample: true,
};

const gift: GiftDraftRecord = {
  slug: component.giftSlug,
  name: component.giftName,
  description: { en: "Proposed", ar: "مقترح" },
  status: "DRAFT",
  isSample: true,
  image: "/images/gift-concepts/concept-ramadan-abaya-and-attar.webp",
  galleryCount: 0,
  variants: 1,
  pricedVariants: 0,
  stockedVariants: 0,
  linkedComponents: 1,
  unverifiedComponents: 1,
  unpricedComponents: 0,
  referenceSubtotalMinor: "13800",
};

test("draft gift worksheets include real reference SKUs and blank merchant signoff fields", () => {
  const components = giftComponentReviewCsv([component]);
  assert.ok(components.startsWith("\uFEFF"));
  assert.match(components, /DEMO-AM-MUSK-6/);
  assert.match(components, /"69\.00"/);
  assert.match(components, /"138\.00"/);
  assert.match(components, /"approved_physical_sku_TO_COMPLETE"/);
  assert.match(components, /"merchant_approval_TO_COMPLETE"/);
  assert.equal(components.trim().split("\r\n").length, 2);
  const boxes = giftBoxReviewCsv([gift]);
  assert.match(boxes, /"138\.00"/);
  assert.match(boxes, /"approved_sale_price_aed_TO_COMPLETE"/);
  assert.match(boxes, /"tax_shipping_policy_review_TO_COMPLETE"/);
  assert.equal(boxes.trim().split("\r\n").length, 2);
});

test("CSV serialization prevents spreadsheet formula execution and escapes special characters", () => {
  for (const candidate of [
    '=HYPERLINK("https://evil.example")',
    "+3+4",
    "-cmd",
    "@SUM(1,2)",
    " \t=1+2",
  ]) {
    assert.ok(
      safeCsvCell(candidate).startsWith("\"'"),
      `Expected to neutralize: ${candidate}`,
    );
  }
  assert.equal(safeCsvCell('Pearl " Gold, Dubai'), '"Pearl "" Gold, Dubai"');
  assert.equal(safeCsvCell("Safe Arabian text"), '"Safe Arabian text"');
});

test("component availability never grants approval to a demo or missing-stock item", () => {
  assert.equal(giftComponentNeedsReview(component), true);
  assert.equal(
    giftComponentNeedsReview({
      ...component,
      componentSample: false,
      availableStock: 2,
    }),
    false,
  );
  assert.equal(
    giftComponentNeedsReview({
      ...component,
      componentSample: false,
      availableStock: 1,
    }),
    true,
  );
});

test("gift composition export query is bounded and tied to private gift concepts", async () => {
  let called = 0;
  const database: DatabaseClient = {
    query: async (sql) => {
      called++;
      assert.match(sql, /variant_components/);
      assert.match(sql, /concept-ramadan-%/);
      assert.match(sql, /CONCEPT-RAM27-%/);
      assert.match(sql, /LIMIT 500/);
      return { rows: [component], rowCount: 1 } as never;
    },
  };
  assert.deepEqual(await getOwnerGiftDraftComponents(database), [component]);
  assert.equal(called, 1);
});

test("gift review CSV download refuses access without a secure owner session", async () => {
  const old = process.env.ADMIN_AUTH_ENABLED;
  process.env.ADMIN_AUTH_ENABLED = "false";
  try {
    const response = await exportGifts(
      new Request(
        "https://arabiansouq.example/api/admin/gifts/export?kind=components",
      ),
    );
    assert.equal(response.status, 503);
    assert.match(response.headers.get("cache-control") || "", /no-store/);
    assert.equal(response.headers.get("content-type"), "application/json");
  } finally {
    if (old === undefined) delete process.env.ADMIN_AUTH_ENABLED;
    else process.env.ADMIN_AUTH_ENABLED = old;
  }
});
