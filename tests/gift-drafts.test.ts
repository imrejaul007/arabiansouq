import assert from "node:assert/strict";
import test from "node:test";
import { adminViewFromSearch } from "../src/lib/admin/admin-view";
import {
  getOwnerGiftDrafts,
  inspectGiftDraft,
  type GiftDraftRecord,
} from "../src/lib/admin/gift-drafts";
import type { DatabaseClient } from "../src/lib/db";

const draft: GiftDraftRecord = {
  slug: "concept-ramadan-oud-and-attar",
  name: { en: "Oud and Attar", ar: "عود وعطر" },
  description: { en: "Proposed contents", ar: "المحتويات المقترحة" },
  status: "DRAFT",
  isSample: true,
  image: "/images/gifting.webp",
  galleryCount: 0,
  variants: 1,
  pricedVariants: 0,
  stockedVariants: 0,
  linkedComponents: 0,
  unverifiedComponents: 0,
  unpricedComponents: 0,
  referenceSubtotalMinor: "0",
};

test("gift draft checklists never pretend that samples are priced stock", () => {
  assert.deepEqual(inspectGiftDraft(draft), [
    "image",
    "price",
    "stock",
    "components",
  ]);
  assert.deepEqual(
    inspectGiftDraft({
      ...draft,
      image: "https://assets.public.blob.vercel-storage.com/gift.webp",
      pricedVariants: 1,
      stockedVariants: 1,
      linkedComponents: 2,
      unverifiedComponents: 0,
      unpricedComponents: 0,
      referenceSubtotalMinor: "50000",
      isSample: false,
      status: "ACTIVE",
    }),
    [],
  );
  assert.ok(
    inspectGiftDraft({ ...draft, name: { en: "", ar: "عود" } }).includes(
      "title",
    ),
  );
});

test("the gift draft query is bounded and only selects the intended catalogue", async () => {
  let calls = 0;
  const client: DatabaseClient = {
    query: async (sql) => {
      calls++;
      assert.match(sql, /category='gifts'/);
      assert.match(sql, /concept-ramadan-%/);
      assert.match(sql, /CONCEPT-RAM27-%/);
      assert.match(sql, /LIMIT 100/);
      return { rows: [draft], rowCount: 1 } as never;
    },
  };
  assert.deepEqual(await getOwnerGiftDrafts(client), [draft]);
  assert.equal(calls, 1);
});

test("linked preview stock is never treated as merchant-approved components", () => {
  assert.deepEqual(
    inspectGiftDraft({
      ...draft,
      linkedComponents: 3,
      unverifiedComponents: 3,
      unpricedComponents: 1,
      referenceSubtotalMinor: "40000",
    }),
    ["image", "price", "stock", "approval"],
  );
});

test("the private owner editor allows safe deep links to gift products", () => {
  assert.deepEqual(
    adminViewFromSearch({
      tab: "products",
      q: "concept-ramadan-four-oud-wood-selection",
    }),
    {
      initialTab: "products",
      initialSearch: "concept-ramadan-four-oud-wood-selection",
    },
  );
  assert.deepEqual(adminViewFromSearch({ tab: "random", q: "gift" }), {
    initialTab: "overview",
    initialSearch: "",
  });
  assert.deepEqual(
    adminViewFromSearch({ tab: "products", q: "x".repeat(101) }),
    { initialTab: "products", initialSearch: "" },
  );
  assert.deepEqual(
    adminViewFromSearch({ tab: "orders", q: "concept-ramadan-" }),
    { initialTab: "orders", initialSearch: "" },
  );
});
