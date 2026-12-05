import test from "node:test";
import assert from "node:assert/strict";
import { builderPage } from "../src/lib/builder-page";
import { products } from "../src/lib/catalog";
import { applyBagAdditions } from "../src/lib/bag-state";
import { GET } from "../src/app/api/gift-builder/route";
test("builder pages retain the catalogue cursor and exclude previews and unavailable options", async () => {
  const base = products.find((p) => p.category === "fashion")!;
  const v = { ...base.variants[0], available: true, price: 100 };
  const product = {
    ...base,
    sample: false,
    variants: [
      { ...v, id: "small" },
      { ...v, id: "large" },
      { ...v, available: false },
      { ...v, price: 0 },
      { ...v, inventoryMode: "components" as const },
    ],
  };
  const result = await builderPage(
    "ar",
    "fashion",
    "cursor",
    async (options) => {
      assert.deepEqual(options, {
        locale: "ar",
        first: 12,
        after: "cursor",
        query: "category:fashion",
        availableOnly: true,
        includeSamples: false,
        includeVariants: true,
        excludeGiftSets: true,
      });
      return {
        products: [base, product],
        pageInfo: { hasNextPage: true, endCursor: "next" },
      };
    },
  );
  assert.equal(result.next, "next");
  assert.equal(result.products.length, 1);
  const piece = result.products[0];
  assert.deepEqual(
    piece.variants.map((v) => v.id),
    ["small", "large"],
  );
  const bag = applyBagAdditions(
    [],
    piece.variants.map((v) => ({ product: piece, variantId: v.id })),
  );
  assert.ok(bag.ok);
  assert.equal(bag.items.length, 2);
});
test("builder pagination rejects unsupported inputs and stays closed before launch", async () => {
  for (const [query, status] of [
    ["locale=en&category=unknown&after=a", 400],
    ["locale=ar&category=oud&after=!", 400],
    ["locale=en&category=oud&after=a", 404],
  ] as const) {
    const response = await GET(
      new Request("https://example.org/api/gift-builder?" + query),
    );
    assert.equal(response.status, status);
    assert.match(response.headers.get("cache-control")!, /no-store/);
  }
});
