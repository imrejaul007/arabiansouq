import assert from "node:assert/strict";
import test from "node:test";
import { products as previewProducts, type Product } from "../src/lib/catalog";
import { CommerceError } from "../src/lib/commerce/errors";
import type { ShopifyProduct } from "../src/lib/commerce/types";
import {
  createStoreCatalog,
  normalizeStoreProduct,
  type StoreCatalogProvider,
  type CatalogPageOptions,
} from "../src/lib/store-catalog";

const money = { amount: "190.00", currencyCode: "AED" };
function product(overrides: Partial<ShopifyProduct> = {}): ShopifyProduct {
  return {
    id: "gid://shopify/Product/1",
    handle: "sahar-attar",
    title: "Sahar Attar",
    description: "An approved product description.",
    vendor: "Al Mutalib",
    productType: "fragrance",
    availableForSale: true,
    featuredImage: null,
    images: [],
    priceRange: { minVariantPrice: money, maxVariantPrice: money },
    variants: [
      {
        id: "gid://shopify/ProductVariant/1",
        title: "12 ml",
        availableForSale: true,
        price: money,
        selectedOptions: [{ name: "Size", value: "12 ml" }],
      },
    ],
    variantsPageInfo: { hasNextPage: false, endCursor: null },
    seo: { title: null, description: null },
    ...overrides,
  };
}
function provider(
  overrides: Partial<StoreCatalogProvider> = {},
): StoreCatalogProvider {
  return {
    getCommerceStatus: () => ({
      configured: true,
      checkoutEnabled: false,
      provider: "shopify",
    }),
    getProducts: async () => ({
      products: [product()],
      pageInfo: { hasNextPage: false, endCursor: null },
    }),
    getProductByHandle: async () => product(),
    ...overrides,
  };
}
const errorCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;
function sample(index: number, overrides: Partial<Product> = {}): Product {
  return {
    ...previewProducts[0],
    id: "sample-" + index,
    slug: "sample-" + index,
    ...overrides,
  };
}

test("catalog maps only explicit types/vendors, including Arabic, without inferring from names", () => {
  const clothing = normalizeStoreProduct(
    product({
      vendor: "  Al Rida  ",
      productType: "ملابس",
      title: "Oud Evening",
    }),
    "ar",
  );
  assert.equal(clothing?.category, "fashion");
  assert.equal(clothing?.brand, "al-rida");
  assert.equal(
    normalizeStoreProduct(
      product({ vendor: "10 Stone", productType: "Jewelry" }),
      "en",
    )?.category,
    "jewellery",
  );
  assert.equal(
    normalizeStoreProduct(
      product({
        productType: "oud-scented stationery",
        title: "Al Mutalib Perfume",
      }),
      "en",
    ),
    null,
  );
  assert.equal(
    normalizeStoreProduct(product({ vendor: "10 Stone Supplier" }), "en"),
    null,
  );
  assert.equal(
    normalizeStoreProduct(
      product({ productType: "", title: "Fragrance" }),
      "en",
    ),
    null,
  );
});

test("catalog rejects unsupported/malformed currency and honors product-level unavailability", () => {
  assert.throws(
    () =>
      normalizeStoreProduct(
        product({
          priceRange: {
            minVariantPrice: { ...money, currencyCode: "USD" },
            maxVariantPrice: money,
          },
        }),
        "en",
      ),
    errorCode("PROVIDER_UNAVAILABLE"),
  );
  for (const invalid of [
    { ...money, currencyCode: "SAR" },
    { ...money, amount: "-1" },
    { ...money, amount: "not-a-price" },
  ]) {
    const item = product();
    item.variants[0].price = invalid;
    assert.throws(
      () => normalizeStoreProduct(item, "en"),
      errorCode("PROVIDER_UNAVAILABLE"),
    );
  }
  assert.equal(
    normalizeStoreProduct(product({ availableForSale: false }), "en")
      ?.variants[0].available,
    false,
  );
});

test("live catalog fetches exactly one bounded page and preserves the provider cursor after exclusions", async () => {
  const calls: CatalogPageOptions[] = [];
  const reader = createStoreCatalog(
    provider({
      getProducts: async (options) => {
        calls.push(options);
        return {
          products: [
            product(),
            product({ id: "unmapped", productType: "unsupported" }),
          ],
          pageInfo: { hasNextPage: true, endCursor: "opaque-next" },
        };
      },
    }),
  );
  const page = await reader.getCatalogPage({
    locale: "ar",
    first: 4,
    after: "opaque-previous",
    query: 'vendor:"Al Mutalib"',
  });
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0], {
    locale: "ar",
    first: 4,
    after: "opaque-previous",
    query: 'vendor:"Al Mutalib"',
  });
  assert.deepEqual(
    page.products.map((item) => item.id),
    ["gid://shopify/Product/1"],
  );
  assert.deepEqual(page.pageInfo, {
    hasNextPage: true,
    endCursor: "opaque-next",
  });
  await reader.getCatalog("en", 4);
  assert.equal(calls.length, 2);
  assert.equal(calls[1].first, 4);
});

test("preview filters before offset pagination and advances without duplicates or provider calls", async () => {
  const samples = [
    sample(0),
    sample(1, { brand: "al-rida", category: "fashion" }),
    sample(2),
    sample(3),
    sample(4),
  ];
  const reader = createStoreCatalog(
    provider({
      getCommerceStatus: () => ({
        configured: false,
        checkoutEnabled: false,
        provider: "shopify",
      }),
      getProducts: async () => {
        throw new Error("Preview must not call provider");
      },
    }),
    samples,
  );
  const query = 'vendor:"Al Mutalib" AND product_type:fragrance';
  const first = await reader.getCatalogPage({ locale: "en", first: 2, query });
  assert.deepEqual(
    first.products.map((item) => item.id),
    ["sample-0", "sample-2"],
  );
  assert.equal(first.pageInfo.hasNextPage, true);
  const second = await reader.getCatalogPage({
    locale: "en",
    first: 2,
    query,
    after: first.pageInfo.endCursor!,
  });
  assert.deepEqual(
    second.products.map((item) => item.id),
    ["sample-3", "sample-4"],
  );
  assert.equal(second.pageInfo.hasNextPage, false);
  assert.deepEqual(
    (await reader.getCatalog("ar", 1, "product_type:ملابس")).map(
      (item) => item.id,
    ),
    ["sample-1"],
  );
});

test("page inputs and preview cursors cannot bypass bounded requests", async () => {
  let calls = 0;
  const reader = createStoreCatalog(
    provider({
      getProducts: async () => {
        calls++;
        return {
          products: [],
          pageInfo: { hasNextPage: false, endCursor: null },
        };
      },
    }),
  );
  for (const first of [0, -1, 1.5, 51, Infinity])
    await assert.rejects(
      reader.getCatalogPage({ locale: "en", first }),
      errorCode("INVALID_INPUT"),
    );
  await assert.rejects(
    reader.getCatalogPage({ locale: "en", query: "a".repeat(201) }),
    errorCode("INVALID_INPUT"),
  );
  assert.equal(calls, 0);
  const preview = createStoreCatalog(
    provider({
      getCommerceStatus: () => ({
        configured: false,
        checkoutEnabled: false,
        provider: "shopify",
      }),
    }),
  );
  for (const after of [
    "provider-cursor",
    "preview:-1",
    "preview:1.5",
    "preview:9007199254740992",
  ]) {
    await assert.rejects(
      preview.getCatalogPage({ locale: "en", after }),
      errorCode("INVALID_INPUT"),
    );
  }
});

test("product details fail closed for incomplete variants and exclude unknown types", async () => {
  const incomplete = createStoreCatalog(
    provider({
      getProductByHandle: async () =>
        product({
          variantsPageInfo: { hasNextPage: true, endCursor: "more-variants" },
        }),
    }),
  );
  await assert.rejects(
    incomplete.getStoreProduct("sahar-attar", "en"),
    errorCode("PROVIDER_UNAVAILABLE"),
  );
  const empty = createStoreCatalog(
    provider({ getProductByHandle: async () => product({ variants: [] }) }),
  );
  await assert.rejects(
    empty.getStoreProduct("sahar-attar", "en"),
    errorCode("PROVIDER_UNAVAILABLE"),
  );
  const unsupported = createStoreCatalog(
    provider({
      getProductByHandle: async () => product({ productType: "unknown" }),
    }),
  );
  assert.equal(await unsupported.getStoreProduct("sahar-attar", "en"), null);
  assert.equal(
    (await createStoreCatalog(provider()).getStoreProduct("sahar-attar", "ar"))
      ?.sample,
    false,
  );
});

test("configured provider failures propagate instead of substituting demo inventory", async () => {
  const reader = createStoreCatalog(
    provider({
      getProducts: async () => {
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      },
      getProductByHandle: async () => {
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      },
    }),
  );
  await assert.rejects(
    reader.getCatalog("en", 4),
    errorCode("PROVIDER_UNAVAILABLE"),
  );
  await assert.rejects(
    reader.getStoreProduct("sahar-attar", "en"),
    errorCode("PROVIDER_UNAVAILABLE"),
  );
});
