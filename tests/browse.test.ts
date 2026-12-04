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
  assert.equal(options.q.length, 200);
  assert.equal(options.category, "fragrance");
  assert.equal(options.brand, "all");
  assert.equal(options.after, undefined);
  assert.ok(browseQuery(options)!.length <= 512);
  assert.ok(browseQuery(options)!.startsWith("category:fragrance"));
  assert.deepEqual(browseSort(options), {});
  const cleaned = browseOptions({ q: 'oud" OR vendor:*' });
  assert.equal(cleaned.q, "oud OR vendor");
  assert.equal(browseQuery(cleaned), '"oud OR vendor"');
});

test("long gift questions survive search links and stay within native catalogue bounds", () => {
  const question =
    "I want to take a gift on our first Abu Dhabi visit after Eid to celebrate my sister-in-law.";
  const options = browseOptions({
    q: question,
    brand: "b".repeat(100),
    category: "jewellery",
    budget: "250to500",
  });
  const link = new URL(
    browseHref("/en/shop", options),
    "https://store.example",
  );
  assert.equal(link.searchParams.get("q"), question);
  assert.equal(
    browseOptions(Object.fromEntries(link.searchParams.entries())).q,
    question,
  );
  const bounded = browseOptions({
    ...Object.fromEntries(link.searchParams.entries()),
    q: "a".repeat(199) + "🌙",
  });
  assert.equal(bounded.q.length, 200);
  assert.ok(bounded.q.isWellFormed());
  assert.ok(browseQuery(bounded)!.length <= 512);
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
  const catalog = createStoreCatalog(
    {
      query: async () => {
        throw new Error("Unexpected database call");
      },
    },
    () => false,
  );
  const options = browseOptions({ budget: "under250", sort: "high" });
  const first = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    includeSamples: true,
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
      includeSamples: true,
      after: first.pageInfo.endCursor!,
      query: browseQuery(options),
      ...browseSort(options),
    });
    assert.ok(
      next.products.every((p) => !first.products.some((a) => a.id === p.id)),
    );
  }
});

test("new native brands survive filter parsing and URL round trips", () => {
  const options = browseOptions({
    brand: "new-arabian-house",
    budget: "250to500",
  });
  assert.equal(options.brand, "new-arabian-house");
  assert.match(browseQuery(options)!, /brand:new-arabian-house/);
  assert.equal(
    new URL(
      browseHref("/en/shop", options),
      "https://store.example",
    ).searchParams.get("brand"),
    "new-arabian-house",
  );
});

test("the maximum admin brand identifier remains a valid fixed browse scope", () => {
  const brand = "b".repeat(100),
    options = browseOptions(
      { q: "x".repeat(60), budget: "250to500" },
      { brand },
    );
  assert.equal(options.brand, brand);
  assert.match(browseQuery(options)!, new RegExp("brand:" + brand));
});

test("malformed public filters and Unicode searches remain valid catalogue requests", async () => {
  const catalog = createStoreCatalog(
    {
      query: async () => {
        throw Error("Unexpected database call");
      },
    },
    () => false,
  );
  for (const q of [
    "عود عطر",
    "oud\u0000\u001f AND vendor:*",
    'ＡＮＤ ［عود］ ： （ｏｕｄ） \\"”',
    "\ud800",
    "🧴🌙".repeat(40),
    ["oud", "fragrance"],
  ]) {
    const options = browseOptions({
      q,
      min: "not-a-price",
      max: "Infinity",
      category: ["fragrance", "oud"],
      budget: "NaN",
      sort: "__proto__",
      brand: "<script>",
    });
    const page = await catalog.getCatalogPage({
      locale: "en",
      first: 24,
      query: browseQuery(options),
      ...browseSort(options),
    });
    assert.ok(Array.isArray(page.products));
    assert.equal(options.category, "all");
    assert.equal(options.sort, "curated");
    assert.equal(options.brand, "all");
  }
});
