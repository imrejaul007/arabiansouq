import assert from "node:assert/strict";
import test from "node:test";
import { products, type Locale, type Product } from "../src/lib/catalog";
import { getGuideStructuredData, guides } from "../src/lib/editorial";
import {
  canonicalAliasRedirects,
  getSiteUrl,
  isPublicSiteOrigin,
  launchReady,
  pageMetadata,
  safeJsonLd,
} from "../src/lib/site";
import { buildStoreSitemap } from "../src/lib/sitemap-data";

const base = "https://arabiansouq.vercel.app";
const liveProduct = (id: string, slug = id): Product => ({
  ...products[0],
  id,
  slug,
  sample: false,
  image: "/images/architecture.webp",
  gallery: [],
});
const lastPage = (items: Product[]) => ({
  products: items,
  pageInfo: { hasNextPage: false, endCursor: null },
});

test("canonical origin rejects credentials and non-web URLs and uses a valid fallback", () => {
  assert.equal(getSiteUrl({ APP_URL: `${base}/en` }), base);
  assert.equal(
    getSiteUrl({
      APP_URL: "javascript:alert(1)",
      NEXT_PUBLIC_SITE_URL: "https://store.example",
    }),
    "https://store.example",
  );
  for (const APP_URL of [
    "ftp://store.example",
    "https://name:secret@store.example",
    "http://store.example",
    "https://store.example?secret=x",
    "https://store.example#preview",
    "not a URL",
  ])
    assert.equal(
      getSiteUrl({
        APP_URL,
        VERCEL_PROJECT_PRODUCTION_URL: "arabiansouq.vercel.app",
      }),
      base,
    );
  assert.equal(
    getSiteUrl({ APP_URL: "http://localhost:4173" }),
    "http://localhost:4173",
  );
  assert.equal(getSiteUrl({}), "http://localhost:3000");
});

test("indexing never activates on local or Vercel preview deployments", () => {
  const active = { APP_URL: base, LAUNCH_READY: "true" };
  assert.equal(launchReady(active), true);
  assert.equal(
    launchReady({ ...active, VERCEL: "1", VERCEL_ENV: "production" }),
    true,
  );
  for (const env of [
    { ...active, LAUNCH_READY: "false" },
    { ...active, NODE_ENV: "development" },
    { ...active, VERCEL_ENV: "preview" },
    { ...active, VERCEL_ENV: "development" },
    { ...active, VERCEL: "1" },
    { ...active, APP_URL: "http://localhost:3000" },
    { ...active, APP_URL: "https://127.0.0.1" },
  ])
    assert.equal(launchReady(env), false);
  for (const origin of [
    "http://store.example",
    "https://localhost",
    "https://test.localhost",
    "https://127.0.0.1",
    "https://[::1]",
    "https://store.internal",
    "https://store.invalid",
    "https://store.example:8443",
    "https://user:pass@store.example",
  ])
    assert.equal(isPublicSiteOrigin(origin), false, origin);
});

test("localized social cards use the article's own image and reciprocal page alternates", () => {
  const old = process.env.APP_URL;
  process.env.APP_URL = base;
  try {
    const metadata = pageMetadata("ar", "حكاية", "وصف", "/journal/story", {
      image: "/images/gifting.webp",
      imageAlt: "هدية",
      type: "article",
    });
    assert.equal(metadata.alternates?.canonical, `${base}/ar/journal/story`);
    assert.deepEqual(metadata.alternates?.languages, {
      ar: `${base}/ar/journal/story`,
      en: `${base}/en/journal/story`,
      "x-default": `${base}/ar/journal/story`,
    });
    assert.equal((metadata.openGraph as { type: string }).type, "article");
    assert.equal(metadata.openGraph?.locale, "ar_AE");
    assert.equal(metadata.openGraph?.alternateLocale, "en_AE");
    assert.deepEqual(metadata.twitter?.images, [
      { url: `${base}/images/gifting.webp`, alt: "هدية" },
    ]);
  } finally {
    if (old === undefined) delete process.env.APP_URL;
    else process.env.APP_URL = old;
  }
});

test("home metadata has an explicit branded title in both languages", () => {
  for (const [locale, title] of [
    ["en", "The art of Arabian living"],
    ["ar", "فنّ الحياة العربية"],
  ] as const) {
    const metadata = pageMetadata(locale, title, "", "", {
      absoluteTitle: true,
    });
    assert.deepEqual(metadata.title, { absolute: `${title} | Arabian SouQ` });
    assert.equal(metadata.openGraph?.title, `${title} | Arabian SouQ`);
    assert.equal(metadata.twitter?.title, `${title} | Arabian SouQ`);
  }
});

test("product social cards use the selected photograph and translated alt text without a hero fallback", () => {
  const image = "https://catalogue.public.blob.vercel-storage.com/oud.webp";
  const metadata = pageMetadata("ar", "عطر العود", "وصف", "/products/oud", {
    image,
    imageAlt: "عطر العود",
  });
  assert.deepEqual(metadata.twitter?.images, [
    { url: image, alt: "عطر العود" },
  ]);
  assert.deepEqual(metadata.openGraph?.images, metadata.twitter?.images);
  const withoutPhoto = pageMetadata(
    "en",
    "Oud",
    "Description",
    "/products/oud",
    { image: null },
  );
  assert.deepEqual(withoutPhoto.twitter?.images, []);
  assert.deepEqual(withoutPhoto.openGraph?.images, []);
  assert.equal((withoutPhoto.twitter as { card: string }).card, "summary");
});

test("article semantic data matches visible localized content without invented author or dates", () => {
  const data = getGuideStructuredData(guides[0], "ar", base);
  const article = data["@graph"].find((item) => "headline" in item)!;
  assert.equal(article.headline, guides[0].title.ar);
  assert.equal(article.description, guides[0].excerpt.ar);
  assert.equal(article.inLanguage, "ar");
  assert.equal(article.image, `${base}${guides[0].image}`);
  assert.equal("datePublished" in article, false);
  assert.equal("author" in article, false);
  assert.match(
    safeJsonLd({ name: "</script><script>alert(1)</script>" }),
    /\\u003c/,
  );
  assert.equal(safeJsonLd({ name: "</script>" }).includes("</script>"), false);
});

test("sitemap consumes all pages and pairs translated slugs by stable product identity", async () => {
  const calls: Array<{ locale: Locale; after?: string }> = [];
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: ["", "/brands/new-house", "/brands/new-house"],
    readPage: async ({ locale, after }) => {
      calls.push({ locale, after });
      if (!after)
        return {
          products: [liveProduct("one", locale === "ar" ? "عطر" : "attar")],
          pageInfo: { hasNextPage: true, endCursor: "next" },
        };
      return lastPage([liveProduct("two", "second-piece")]);
    },
  });
  assert.equal(calls.length, 4);
  assert.equal(entries.length, 8);
  assert.equal(new Set(entries.map((entry) => entry.url)).size, entries.length);
  const product = entries.find(
    (entry) => entry.url === `${base}/en/products/attar`,
  )!;
  assert.deepEqual(product.alternates?.languages, {
    ar: `${base}/ar/products/${encodeURIComponent("عطر")}`,
    en: `${base}/en/products/attar`,
    "x-default": `${base}/ar/products/${encodeURIComponent("عطر")}`,
  });
});

test("sitemap never fetches on a disabled or non-public site and never publishes sample-only data", async () => {
  let calls = 0;
  const readPage = async () => {
    calls++;
    return lastPage(products);
  };
  assert.deepEqual(
    await buildStoreSitemap({
      base,
      enabled: false,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.deepEqual(
    await buildStoreSitemap({
      base: "http://localhost:3000",
      enabled: true,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.equal(calls, 0);
  assert.deepEqual(
    await buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.equal(calls, 2);
});

test("sitemap includes only usable live product image URLs and no editorial fallback image", async () => {
  const imageProduct = liveProduct("with-photo");
  imageProduct.gallery = [
    "https://catalogue.public.blob.vercel-storage.com/item.webp",
    "https://catalogue.public.blob.vercel-storage.com/item.webp",
    "/images/fragrance.webp",
    "javascript:alert(1)",
    "data:image/png;base64,AA",
    "https://user:secret@images.example/item.webp",
    "https://localhost/image.png",
    "http://images.example/item.jpg",
    "https://images.example/item.webp",
  ];
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async () =>
      lastPage([imageProduct, liveProduct("without-photo")]),
  });
  assert.deepEqual(
    entries.find((entry) => entry.url.endsWith("/with-photo"))?.images,
    [
      "https://catalogue.public.blob.vercel-storage.com/item.webp",
      `${base}/images/fragrance.webp`,
    ],
  );
  assert.equal(
    entries.find((entry) => entry.url.endsWith("/without-photo"))?.images,
    undefined,
  );
});

test("sitemap continues past a filtered empty page without inventing language alternates", async () => {
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async ({ locale, after }) =>
      locale === "ar"
        ? lastPage([])
        : !after
          ? {
              products: [],
              pageInfo: { hasNextPage: true, endCursor: "filtered" },
            }
          : lastPage([liveProduct("english-only")]),
  });
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].alternates?.languages, {
    en: `${base}/en/products/english-only`,
    "x-default": `${base}/en/products/english-only`,
  });
});

test("sitemap rejects duplicate identities, unsafe slugs and repeated cursors instead of publishing a partial feed", async () => {
  for (const readPage of [
    async () => lastPage([liveProduct("one"), liveProduct("one", "second")]),
    async () => lastPage([liveProduct("one"), liveProduct("two", "one")]),
    async () => lastPage([liveProduct("one", "../bad")]),
    async () => ({
      products: [],
      pageInfo: { hasNextPage: true, endCursor: "repeat" },
    }),
    async () => ({
      products: [],
      pageInfo: { hasNextPage: true, endCursor: null },
    }),
  ])
    await assert.rejects(
      buildStoreSitemap({ base, enabled: true, staticPaths: [], readPage }),
    );
});

test("sitemap rejects catalogue failures and an incomplete over-budget catalogue", async () => {
  await assert.rejects(
    buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [],
      readPage: async () => {
        throw Error("Database unavailable");
      },
    }),
  );
  let counter = 0;
  await assert.rejects(
    buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [],
      readPage: async () => ({
        products: [],
        pageInfo: { hasNextPage: true, endCursor: String(++counter) },
      }),
    }),
    /pagination budget/,
  );
  assert.ok(counter <= 400);
});

test("canonical redirects are restricted to explicit production storefront aliases", () => {
  const env = {
    APP_URL: base,
    VERCEL_ENV: "production",
    STORE_ALIAS_HOSTS:
      "old.example,old.example,arabiansouq.vercel.app,evil.example/path",
  };
  const redirects = canonicalAliasRedirects(env);
  assert.equal(redirects.length, 3);
  const escapedHostPattern = new RegExp(`^${redirects[0].has[0].value}import assert from "node:assert/strict";
import test from "node:test";
import { products, type Locale, type Product } from "../src/lib/catalog";
import { getGuideStructuredData, guides } from "../src/lib/editorial";
import {
  canonicalAliasRedirects,
  getSiteUrl,
  isPublicSiteOrigin,
  launchReady,
  pageMetadata,
  safeJsonLd,
} from "../src/lib/site";
import { buildStoreSitemap } from "../src/lib/sitemap-data";

const base = "https://arabiansouq.vercel.app";
const liveProduct = (id: string, slug = id): Product => ({
  ...products[0],
  id,
  slug,
  sample: false,
  image: "/images/architecture.webp",
  gallery: [],
});
const lastPage = (items: Product[]) => ({
  products: items,
  pageInfo: { hasNextPage: false, endCursor: null },
});

test("canonical origin rejects credentials and non-web URLs and uses a valid fallback", () => {
  assert.equal(getSiteUrl({ APP_URL: `${base}/en` }), base);
  assert.equal(
    getSiteUrl({
      APP_URL: "javascript:alert(1)",
      NEXT_PUBLIC_SITE_URL: "https://store.example",
    }),
    "https://store.example",
  );
  for (const APP_URL of [
    "ftp://store.example",
    "https://name:secret@store.example",
    "http://store.example",
    "https://store.example?secret=x",
    "https://store.example#preview",
    "not a URL",
  ])
    assert.equal(
      getSiteUrl({
        APP_URL,
        VERCEL_PROJECT_PRODUCTION_URL: "arabiansouq.vercel.app",
      }),
      base,
    );
  assert.equal(
    getSiteUrl({ APP_URL: "http://localhost:4173" }),
    "http://localhost:4173",
  );
  assert.equal(getSiteUrl({}), "http://localhost:3000");
});

test("indexing never activates on local or Vercel preview deployments", () => {
  const active = { APP_URL: base, LAUNCH_READY: "true" };
  assert.equal(launchReady(active), true);
  assert.equal(
    launchReady({ ...active, VERCEL: "1", VERCEL_ENV: "production" }),
    true,
  );
  for (const env of [
    { ...active, LAUNCH_READY: "false" },
    { ...active, NODE_ENV: "development" },
    { ...active, VERCEL_ENV: "preview" },
    { ...active, VERCEL_ENV: "development" },
    { ...active, VERCEL: "1" },
    { ...active, APP_URL: "http://localhost:3000" },
    { ...active, APP_URL: "https://127.0.0.1" },
  ])
    assert.equal(launchReady(env), false);
  for (const origin of [
    "http://store.example",
    "https://localhost",
    "https://test.localhost",
    "https://127.0.0.1",
    "https://[::1]",
    "https://store.internal",
    "https://store.invalid",
    "https://store.example:8443",
    "https://user:pass@store.example",
  ])
    assert.equal(isPublicSiteOrigin(origin), false, origin);
});

test("localized social cards use the article's own image and reciprocal page alternates", () => {
  const old = process.env.APP_URL;
  process.env.APP_URL = base;
  try {
    const metadata = pageMetadata("ar", "حكاية", "وصف", "/journal/story", {
      image: "/images/gifting.webp",
      imageAlt: "هدية",
      type: "article",
    });
    assert.equal(metadata.alternates?.canonical, `${base}/ar/journal/story`);
    assert.deepEqual(metadata.alternates?.languages, {
      ar: `${base}/ar/journal/story`,
      en: `${base}/en/journal/story`,
      "x-default": `${base}/ar/journal/story`,
    });
    assert.equal((metadata.openGraph as { type: string }).type, "article");
    assert.equal(metadata.openGraph?.locale, "ar_AE");
    assert.equal(metadata.openGraph?.alternateLocale, "en_AE");
    assert.deepEqual(metadata.twitter?.images, [
      { url: `${base}/images/gifting.webp`, alt: "هدية" },
    ]);
  } finally {
    if (old === undefined) delete process.env.APP_URL;
    else process.env.APP_URL = old;
  }
});

test("home metadata has an explicit branded title in both languages", () => {
  for (const [locale, title] of [
    ["en", "The art of Arabian living"],
    ["ar", "فنّ الحياة العربية"],
  ] as const) {
    const metadata = pageMetadata(locale, title, "", "", {
      absoluteTitle: true,
    });
    assert.deepEqual(metadata.title, { absolute: `${title} | Arabian SouQ` });
    assert.equal(metadata.openGraph?.title, `${title} | Arabian SouQ`);
    assert.equal(metadata.twitter?.title, `${title} | Arabian SouQ`);
  }
});

test("product social cards use the selected photograph and translated alt text without a hero fallback", () => {
  const image = "https://catalogue.public.blob.vercel-storage.com/oud.webp";
  const metadata = pageMetadata("ar", "عطر العود", "وصف", "/products/oud", {
    image,
    imageAlt: "عطر العود",
  });
  assert.deepEqual(metadata.twitter?.images, [
    { url: image, alt: "عطر العود" },
  ]);
  assert.deepEqual(metadata.openGraph?.images, metadata.twitter?.images);
  const withoutPhoto = pageMetadata(
    "en",
    "Oud",
    "Description",
    "/products/oud",
    { image: null },
  );
  assert.deepEqual(withoutPhoto.twitter?.images, []);
  assert.deepEqual(withoutPhoto.openGraph?.images, []);
  assert.equal((withoutPhoto.twitter as { card: string }).card, "summary");
});

test("article semantic data matches visible localized content without invented author or dates", () => {
  const data = getGuideStructuredData(guides[0], "ar", base);
  const article = data["@graph"].find((item) => "headline" in item)!;
  assert.equal(article.headline, guides[0].title.ar);
  assert.equal(article.description, guides[0].excerpt.ar);
  assert.equal(article.inLanguage, "ar");
  assert.equal(article.image, `${base}${guides[0].image}`);
  assert.equal("datePublished" in article, false);
  assert.equal("author" in article, false);
  assert.match(
    safeJsonLd({ name: "</script><script>alert(1)</script>" }),
    /\\u003c/,
  );
  assert.equal(safeJsonLd({ name: "</script>" }).includes("</script>"), false);
});

test("sitemap consumes all pages and pairs translated slugs by stable product identity", async () => {
  const calls: Array<{ locale: Locale; after?: string }> = [];
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: ["", "/brands/new-house", "/brands/new-house"],
    readPage: async ({ locale, after }) => {
      calls.push({ locale, after });
      if (!after)
        return {
          products: [liveProduct("one", locale === "ar" ? "عطر" : "attar")],
          pageInfo: { hasNextPage: true, endCursor: "next" },
        };
      return lastPage([liveProduct("two", "second-piece")]);
    },
  });
  assert.equal(calls.length, 4);
  assert.equal(entries.length, 8);
  assert.equal(new Set(entries.map((entry) => entry.url)).size, entries.length);
  const product = entries.find(
    (entry) => entry.url === `${base}/en/products/attar`,
  )!;
  assert.deepEqual(product.alternates?.languages, {
    ar: `${base}/ar/products/${encodeURIComponent("عطر")}`,
    en: `${base}/en/products/attar`,
    "x-default": `${base}/ar/products/${encodeURIComponent("عطر")}`,
  });
});

test("sitemap never fetches on a disabled or non-public site and never publishes sample-only data", async () => {
  let calls = 0;
  const readPage = async () => {
    calls++;
    return lastPage(products);
  };
  assert.deepEqual(
    await buildStoreSitemap({
      base,
      enabled: false,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.deepEqual(
    await buildStoreSitemap({
      base: "http://localhost:3000",
      enabled: true,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.equal(calls, 0);
  assert.deepEqual(
    await buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [""],
      readPage,
    }),
    [],
  );
  assert.equal(calls, 2);
});

test("sitemap includes only usable live product image URLs and no editorial fallback image", async () => {
  const imageProduct = liveProduct("with-photo");
  imageProduct.gallery = [
    "https://catalogue.public.blob.vercel-storage.com/item.webp",
    "https://catalogue.public.blob.vercel-storage.com/item.webp",
    "/images/fragrance.webp",
    "javascript:alert(1)",
    "data:image/png;base64,AA",
    "https://user:secret@images.example/item.webp",
    "https://localhost/image.png",
    "http://images.example/item.jpg",
    "https://images.example/item.webp",
  ];
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async () =>
      lastPage([imageProduct, liveProduct("without-photo")]),
  });
  assert.deepEqual(
    entries.find((entry) => entry.url.endsWith("/with-photo"))?.images,
    [
      "https://catalogue.public.blob.vercel-storage.com/item.webp",
      `${base}/images/fragrance.webp`,
    ],
  );
  assert.equal(
    entries.find((entry) => entry.url.endsWith("/without-photo"))?.images,
    undefined,
  );
});

test("sitemap continues past a filtered empty page without inventing language alternates", async () => {
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async ({ locale, after }) =>
      locale === "ar"
        ? lastPage([])
        : !after
          ? {
              products: [],
              pageInfo: { hasNextPage: true, endCursor: "filtered" },
            }
          : lastPage([liveProduct("english-only")]),
  });
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].alternates?.languages, {
    en: `${base}/en/products/english-only`,
    "x-default": `${base}/en/products/english-only`,
  });
});

test("sitemap rejects duplicate identities, unsafe slugs and repeated cursors instead of publishing a partial feed", async () => {
  for (const readPage of [
    async () => lastPage([liveProduct("one"), liveProduct("one", "second")]),
    async () => lastPage([liveProduct("one"), liveProduct("two", "one")]),
    async () => lastPage([liveProduct("one", "../bad")]),
    async () => ({
      products: [],
      pageInfo: { hasNextPage: true, endCursor: "repeat" },
    }),
    async () => ({
      products: [],
      pageInfo: { hasNextPage: true, endCursor: null },
    }),
  ])
    await assert.rejects(
      buildStoreSitemap({ base, enabled: true, staticPaths: [], readPage }),
    );
});

test("sitemap rejects catalogue failures and an incomplete over-budget catalogue", async () => {
  await assert.rejects(
    buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [],
      readPage: async () => {
        throw Error("Database unavailable");
      },
    }),
  );
  let counter = 0;
  await assert.rejects(
    buildStoreSitemap({
      base,
      enabled: true,
      staticPaths: [],
      readPage: async () => ({
        products: [],
        pageInfo: { hasNextPage: true, endCursor: String(++counter) },
      }),
    }),
    /pagination budget/,
  );
  assert.ok(counter <= 400);
});

test("canonical redirects are restricted to explicit production storefront aliases", () => {
  const env = {
    APP_URL: base,
    VERCEL_ENV: "production",
    STORE_ALIAS_HOSTS:
      "old.example,old.example,arabiansouq.vercel.app,evil.example/path",
  };
  const redirects = canonicalAliasRedirects(env);
);
  assert.equal(escapedHostPattern.test("old.example"), true);
  assert.equal(escapedHostPattern.test("oldXexample"), false);
  assert.equal(redirects[0].destination, `${base}/ar/:path*`);
  assert.equal(redirects[2].destination, `${base}/ar`);
  assert.deepEqual(
    canonicalAliasRedirects({ ...env, VERCEL_ENV: "preview" }),
    [],
  );
});

test("sitemap traverses beyond the former forty-page limit", async () => {
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async ({ after }) => {
      const page = Number(after || 0);
      const items = Array.from({ length: 50 }, (_, i) =>
        liveProduct(`product-${page * 50 + i}`),
      );
      return {
        products: items,
        pageInfo: {
          hasNextPage: page < 40,
          endCursor: String(page + 1),
        },
      };
    },
  });
  assert.equal(entries.length, 4100);
});
