import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import {
  browseCanonicalPath,
  browseOptions,
  isIndexableBrowse,
  languageSearch,
} from "../src/lib/browse";
import { readBrowsePage } from "../src/lib/catalogue-page";
import { catalogueMetadata, publicShopLanding } from "../src/lib/catalogue-seo";
import { CommerceError } from "../src/lib/commerce/errors";
import {
  buildStoreSitemap,
  publishedEditorialPaths,
  sitemapResponse,
} from "../src/lib/sitemap-data";
import { productStructuredData, productImages } from "../src/lib/product-seo";
import {
  productCardPrice,
  previewPricePending,
  productVariantPath,
  selectedProductVariant,
} from "../src/lib/product-presentation";
import { pageMetadata } from "../src/lib/site";

const base = "https://arabiansouq.vercel.app";
const product: Product = {
  ...products[0],
  sample: false,
  gallery: ["https://catalogue.public.blob.vercel-storage.com/item.webp"],
  variants: [
    {
      id: "small",
      sku: "REAL-S",
      label: { en: "Small", ar: "صغير" },
      price: 100,
      available: false,
    },
    {
      id: "large",
      sku: "REAL-L",
      label: { en: "Large", ar: "كبير" },
      price: 150,
      available: true,
    },
  ],
};
const emptyPage = {
  products: [],
  pageInfo: { hasNextPage: false, endCursor: null },
};

test("pagination is self-canonical without copying a locale-bound cursor into hreflang", async () => {
  const options = browseOptions(
    { category: "oud", after: "cursor/with+symbols=" },
    { category: "oud" },
  );
  const path = browseCanonicalPath("/collections/oud", options, {
    category: "oud",
  });
  const parsed = new URL(path, base);
  assert.equal(parsed.searchParams.get("after"), options.after);
  assert.equal(parsed.searchParams.has("category"), false);
  assert.equal(isIndexableBrowse(options, { category: "oud" }), true);
  const metadata = await catalogueMetadata(
    "en",
    "Oud",
    "Oud gifts",
    "/collections/oud",
    {
      options,
      result: { ...emptyPage, products: [product] },
      resetCursor: false,
    },
    { category: "oud" },
  );
  assert.ok(String(metadata.alternates?.canonical).endsWith(path));
  assert.equal(metadata.alternates?.languages, undefined);
  assert.equal(
    metadata.robots.index,
    false,
    "a preview remains noindex even when a real product is supplied",
  );
  for (const params of [
    { q: "oud" },
    { sort: "low" },
    { budget: "under250" },
    { brand: "al-mutalib" },
  ])
    assert.equal(
      isIndexableBrowse(browseOptions(params, { category: "oud" }), {
        category: "oud",
      }),
      false,
    );
});

test("language links restart pagination while preserving the relevant user selection", () => {
  const query = new URLSearchParams(
    languageSearch("?q=عود&category=oud&after=english-cursor&token=private"),
  );
  assert.equal(query.get("q"), "عود");
  assert.equal(query.get("category"), "oud");
  assert.equal(query.has("after"), false);
  assert.equal(query.has("token"), false);
  assert.equal(
    languageSearch("?scope=ramadan-guidebook&q=card"),
    "?scope=ramadan-guidebook&q=card",
  );
  assert.equal(languageSearch("?scope=internal&q=card"), "?q=card");
  assert.equal(
    languageSearch("?topic=gift-advice&email=private", "contact"),
    "?topic=gift-advice",
  );
  assert.equal(
    languageSearch("?variant=large&after=old", "product"),
    "?variant=large",
  );
  assert.equal(
    languageSearch("?token=private&after=old", "order"),
    "?token=private",
  );
  assert.equal(
    languageSearch(
      "?recipient=for-her&type=abaya&budget=500&size=unknown&after=old",
      "gift",
    ),
    "?recipient=for-her&type=abaya&budget=500&size=unknown",
  );
});

test("bad cursors recover but a provider outage is not disguised as a first page", async () => {
  let calls = 0;
  const recovered = await readBrowsePage(
    "en",
    browseOptions({ q: "oud", after: "bad" }),
    async (request) => {
      calls++;
      if (request.after) throw new CommerceError("INVALID_INPUT");
      assert.equal(request.query, '"oud"');
      return emptyPage;
    },
  );
  assert.equal(calls, 2);
  assert.equal(recovered.resetCursor, true);
  assert.equal(recovered.options.after, undefined);
  await assert.rejects(
    readBrowsePage("en", browseOptions({ after: "cursor" }), async () => {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }),
    (error: unknown) =>
      error instanceof CommerceError && error.code === "PROVIDER_UNAVAILABLE",
  );
});

test("approved editorial can launch without inventory while samples and empty collections stay out", async () => {
  const published = publishedEditorialPaths(
    [
      {
        slug: "approved",
        sample: false,
        status: "published",
        updatedAt: "2026-12-02T00:00:00.000Z",
      },
      { slug: "sample", sample: true, status: "published" },
      { slug: "draft", sample: false, status: "draft" },
    ],
    ["contact"],
    [],
  );
  assert.deepEqual(published.staticPaths, [
    "/contact",
    "/journal",
    "/ramadan-gifts",
    "/journal/approved",
  ]);
  assert.deepEqual(
    publishedEditorialPaths([], [], [{ path: "/ramadan-gifts" }]).staticPaths,
    [],
    "the hub requires published guides even when a commercial CMS override exists",
  );
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    ...published,
    includeEditorialWithoutProducts: true,
    includeCatalogueNavigation: true,
    readPage: async () => emptyPage,
  });
  assert.equal(entries.length, 10);
  assert.ok(
    entries.every(
      (entry) =>
        !entry.url.includes("/collections/") && !entry.url.endsWith("/shop"),
    ),
  );
  assert.equal(
    entries.find((entry) => entry.url.endsWith("/journal/approved"))
      ?.lastModified,
    "2026-12-02T00:00:00.000Z",
  );
  const stocked = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    includeCatalogueNavigation: true,
    readPage: async () => ({ ...emptyPage, products: [product] }),
  });
  assert.ok(
    stocked.some((entry) =>
      entry.url.endsWith(`/collections/${product.category}`),
    ),
  );
  assert.ok(
    !stocked.some((entry) => entry.url.endsWith("/collections/fashion")),
  );
});

test("sitemap failures return retryable 503 instead of an empty successful feed", async () => {
  const failed = await sitemapResponse(async () => {
    throw Error("storage down");
  });
  assert.equal(failed.status, 503);
  assert.equal(failed.headers.get("Retry-After"), "60");
  const healthy = await sitemapResponse(async () => [
    {
      url: `${base}/en/journal/a?one=1&two=2`,
      alternates: { languages: { ar: `${base}/ar/journal/a` } },
    },
  ]);
  assert.equal(healthy.status, 200);
  assert.match(await healthy.text(), /one=1&amp;two=2/);
});

test("product selection, card price, exact SKU schema and social photos agree", () => {
  assert.equal(selectedProductVariant(product)?.id, "large");
  assert.equal(selectedProductVariant(product, "small")?.id, "small");
  assert.deepEqual(productCardPrice(product), { price: 150, from: false });
  assert.deepEqual(
    productCardPrice({ ...product, priceRange: { min: 150, max: 200 } }),
    { price: 150, from: true },
  );
  const schema = productStructuredData(product, "en", base, "small")!;
  assert.ok(schema["@type"] === "Product");
  assert.equal(schema.sku, "REAL-S");
  assert.equal(schema.offers.price, 100);
  assert.equal(schema.offers.availability, "https://schema.org/OutOfStock");
  assert.equal(
    schema.offers.url,
    `${base}${productVariantPath(product, "small", "en")}`,
  );
  assert.equal("shippingDetails" in schema.offers, false);
  const withShipping = productStructuredData(
    product,
    "en",
    base,
    "small",
    undefined,
    [{ country: "AE", feeMinor: 2250 }],
  )!;
  assert.equal(withShipping["@type"], "Product");
  assert.deepEqual(withShipping.offers?.shippingDetails, [
    {
      "@type": "OfferShippingDetails",
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "AE" },
      shippingRate: { "@type": "MonetaryAmount", value: 22.5, currency: "AED" },
    },
  ]);
  assert.equal("gtin" in schema, false);
  assert.equal(
    productStructuredData({ ...product, sample: true }, "en", base),
    null,
  );
  const images = productImages(product, base);
  const metadata = pageMetadata(
    "en",
    "Product",
    "Description",
    "/products/item",
    { image: images[0], imageAlt: "Product" },
  );
  assert.deepEqual(metadata.openGraph?.images, metadata.twitter?.images);
  assert.ok(JSON.stringify(metadata.twitter?.images).includes("item.webp"));
  assert.ok(!JSON.stringify(metadata.twitter?.images).includes("hero.webp"));
});

test("ProductGroup is emitted only for complete, verified dimensions that identify each SKU", () => {
  const sized: Product = {
    ...product,
    variants: product.variants.map((variant, index) => ({
      ...variant,
      attributes: {
        size: index === 0 ? "S" : "L",
        material: { en: "Cotton", ar: "قطن" },
        lengthCm: 140,
      },
    })),
  };
  const group = productStructuredData(sized, "ar", base)!;
  assert.ok(group["@type"] === "ProductGroup");
  assert.equal(group.productGroupID, product.id);
  assert.deepEqual(group.variesBy, ["https://schema.org/size"]);
  assert.equal(group.hasVariant.length, 2);
  assert.deepEqual(
    group.hasVariant.map((variant) => variant.sku),
    ["REAL-S", "REAL-L"],
  );
  assert.deepEqual(
    group.hasVariant.map((variant) => variant.offers.price),
    [100, 150],
  );
  assert.equal(group.hasVariant[0].size, "S");
  assert.equal(group.hasVariant[0].material, "قطن");
  assert.ok(group.hasVariant[1].offers.url.endsWith("?variant=large"));
  assert.match(group.hasVariant[1].name, /المقاس: L/);
  assert.ok(
    group.hasVariant[1].additionalProperty.some(
      (property) => property.name === "الطول",
    ),
  );
  assert.equal("aggregateRating" in group, false);

  const measured = productStructuredData(
    {
      ...product,
      variants: product.variants.map((v, i) => ({
        ...v,
        attributes: { volumeMl: i === 0 ? 50 : 100 },
      })),
    },
    "en",
    base,
  )!;
  assert.equal(measured["@type"], "ProductGroup");
  assert.deepEqual(
    measured.hasVariant.map((v) => v.size),
    ["50 ml", "100 ml"],
  );
  for (const incomplete of [
    {
      ...sized,
      variants: sized.variants.map((variant) => ({
        ...variant,
        attributes: { size: "S" },
      })),
    },
    {
      ...sized,
      variants: sized.variants.map((variant, index) => ({
        ...variant,
        attributes: index === 0 ? variant.attributes : undefined,
      })),
    },
    {
      ...sized,
      variants: sized.variants.map((variant) => ({
        ...variant,
        sku: "DUPLICATE",
      })),
    },
    {
      ...product,
      variants: product.variants.map((variant, index) => ({
        ...variant,
        attributes: index === 0 ? { volumeMl: 50 } : undefined,
      })),
    },
  ]) {
    const fallback = productStructuredData(incomplete, "en", base, "large")!;
    assert.ok(fallback["@type"] === "Product");
    assert.equal(fallback.offers.price, 150);
    assert.equal("variesBy" in fallback, false);
  }
});

test("unpriced planning samples never appear as free products", () => {
  assert.equal(previewPricePending({ sample: true }, 0), true);
  assert.equal(previewPricePending({ sample: true }, 150), false);
  const campaign = { sample: true, variants: [{ sku: "CONCEPT-RAM27-18" }] };
  assert.equal(previewPricePending(campaign, 349), true);
  assert.equal(previewPricePending({ ...campaign, sample: false }, 349), false);
  assert.equal(previewPricePending({ sample: false }, 0), false);
});
test("sorting consolidates first-page canonicals and preserves cursor context", () => {
  const scope = { category: "oud" } as const;
  const path = "/collections/oud";
  for (const sort of ["low", "high", "name"]) {
    const options = browseOptions({ sort }, scope);
    assert.equal(browseCanonicalPath(path, options, scope), path);
    assert.equal(isIndexableBrowse(options, scope), false);
    const cursor = new URL(
      browseCanonicalPath(path, { ...options, after: "next" }, scope),
      base,
    );
    assert.equal(cursor.searchParams.get("sort"), sort);
    assert.equal(cursor.searchParams.get("after"), "next");
  }
});

test("public shop landing is distinct from merchant offers and filtered URLs", async () => {
  const enquiry = { ...product, sample: true, enquiryListing: true };
  const page = {
    options: browseOptions({}),
    resetCursor: false,
    result: { ...emptyPage, products: [enquiry] },
  };
  assert.equal(publicShopLanding(page), true);
  assert.equal(publicShopLanding({ ...page, result: emptyPage }), false);
  assert.equal(
    publicShopLanding({
      ...page,
      options: browseOptions({ stocked: "1" }),
    }),
    false,
  );
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    includePublicShop: true,
    readPage: async () => page.result,
  });
  const shops = entries.filter((entry) => entry.url.endsWith("/shop"));
  assert.equal(shops.length, 2);
});
