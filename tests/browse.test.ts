import assert from "node:assert/strict";
import test from "node:test";
import {
  browseOptions,
  browseQuery,
  browseSort,
  browseHref,
} from "../src/lib/browse";
import { createStoreCatalog } from "../src/lib/store-catalog";
import { products } from "../src/lib/catalog";

test("browse query bounds user input and preserves fixed collection scope", () => {
  const options = browseOptions(
    {
      q: "x".repeat(1000) + '" OR vendor:*',
      category: "unknown",
      brand: "<script>",
      after: "x".repeat(2048),
      budget: "250to500",
      sort: "anything",
    },
    { category: "fragrance" },
  );
  assert.equal(options.q.length, 60);
  assert.equal(options.category, "fragrance");
  assert.equal(options.brand, "all");
  assert.equal(options.after, undefined);
  assert.ok(browseQuery(options)!.length <= 200);
  assert.ok(browseQuery(options)!.startsWith("product_type:fragrance"));
  assert.deepEqual(browseSort(options), {});
  const cleaned = browseOptions({ q: 'oud" OR vendor:*' });
  assert.equal(cleaned.q, "oud OR vendor");
  assert.equal(browseQuery(cleaned), '"oud OR vendor"');
});

test("browse links preserve filters while changing cursor and sort upstream", () => {
  const options = browseOptions({
    q: "oud",
    category: "oud",
    brand: "al-mutalib",
    sort: "high",
    after: "old",
  });
  assert.deepEqual(browseSort(options), { sortKey: "PRICE", reverse: true });
  const url = new URL(
    browseHref("/ar/shop", options, "next/opaque+="),
    "https://example.com",
  );
  assert.equal(url.searchParams.get("after"), "next/opaque+=");
  assert.equal(url.searchParams.get("brand"), "al-mutalib");
  assert.equal(
    new URL(
      browseHref("/ar/shop", options),
      "https://example.com",
    ).searchParams.has("after"),
    false,
  );
});

test("preview price filters and sorting happen before pagination", async () => {
  const catalog = createStoreCatalog({
    getCommerceStatus: () => ({
      configured: false,
      checkoutEnabled: false,
      provider: "shopify",
    }),
    getProducts: async () => {
      throw new Error("Unexpected provider call");
    },
    getProductByHandle: async () => {
      throw new Error("Unexpected provider call");
    },
  });
  const options = browseOptions({ budget: "under250", sort: "high" });
  const first = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    query: browseQuery(options),
    ...browseSort(options),
  });
  assert.equal(first.products.length, 2);
  assert.ok(first.products[0].price >= first.products[1].price);
  assert.ok(first.products.every((p) => p.variants.some((v) => v.price < 250)));
  assert.ok(
    first.products[0].price <=
      Math.max(
        ...products
          .filter((p) => p.variants.some((v) => v.price < 250))
          .map((p) => p.price),
      ),
  );
  if (first.pageInfo.hasNextPage) {
    const next = await catalog.getCatalogPage({
      locale: "en",
      first: 2,
      after: first.pageInfo.endCursor!,
      query: browseQuery(options),
      ...browseSort(options),
    });
    assert.ok(
      next.products.every((p) => !first.products.some((a) => a.id === p.id)),
    );
  }
});
