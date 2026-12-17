import { execFileSync } from "node:child_process";
import { compareLanding, feedItem } from "../scripts/merchant-parity.mjs";
import { productStructuredData } from "../src/lib/product-seo";

import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import {
  buildGoogleFeed,
  googleFeedResponse,
  merchantFeedReady,
  MerchantFeedUnavailable,
} from "../src/lib/google-feed";
import type {
  CatalogPageOptions,
  StoreCatalogPage,
} from "../src/lib/store-catalog";

const base = "https://arabiansouq.vercel.app";
const realProduct: Product = {
  ...products[0],
  id: "real-product",
  slug: "oud-gift",
  sample: false,
  name: { en: 'Oud & "Rose"', ar: "عود وورد" },
  description: {
    en: "A merchant description <with> & details.\u0000",
    ar: "وصف التاجر للمنتج ومحتوياته",
  },
  brandName: { en: "Al Mutalib", ar: "المطالب" },
  gallery: ["https://catalogue.public.blob.vercel-storage.com/item.webp"],
  variants: [
    {
      id: "variant-small",
      sku: "OUD-S",
      label: { en: "Small", ar: "صغير" },
      price: 100,
      available: false,
      attributes: { volumeMl: 50 },
    },
    {
      id: "variant-large",
      sku: "OUD-L",
      label: { en: "Large", ar: "كبير" },
      price: 150,
      available: true,
      attributes: { volumeMl: 100 },
    },
  ],
};
const page = (items: Product[], after?: string): StoreCatalogPage => ({
  products: items,
  pageInfo: { hasNextPage: Boolean(after), endCursor: after || null },
});
const feed = (items: Product[], locale: "en" | "ar" = "en") =>
  buildGoogleFeed({
    locale,
    base,
    shippingFeeMinor: 2500,
    readPage: async () => page(items),
  });

test("feed exports every native SKU with matching variant links, price, stock, shipping and real facts", async () => {
  const calls: CatalogPageOptions[] = [];
  const xml = await buildGoogleFeed({
    locale: "en",
    base,
    shippingFeeMinor: 2500,
    readPage: async (options) => {
      calls.push(options);
      return options.after
        ? page([realProduct])
        : page([{ ...products[1], sample: true }], "next-page");
    },
  });
  assert.equal(calls.length, 2);
  assert.ok(calls.every((call) => call.includeVariants === true));
  assert.equal(calls[1].after, "next-page");
  assert.equal((xml.match(/<item>/g) || []).length, 2);
  assert.match(xml, /xmlns:g="http:\/\/base.google.com\/ns\/1.0"/);
  assert.match(xml, /Oud &amp; &quot;Rose&quot; — Small/);
  assert.match(xml, /&lt;with&gt; &amp; details\./);
  assert.ok(!xml.includes("\u0000"));
  assert.match(xml, /<g:id>variant-small<\/g:id>/);
  assert.match(
    xml,
    /<g:link>https:\/\/arabiansouq.vercel.app\/en\/products\/oud-gift\?variant=variant-small<\/g:link>/,
  );
  assert.match(
    xml,
    /<g:canonical_link>https:\/\/arabiansouq.vercel.app\/en\/products\/oud-gift<\/g:canonical_link>/,
  );
  assert.match(
    xml,
    /<g:availability>out_of_stock<\/g:availability><g:price>100.00 AED<\/g:price>/,
  );
  assert.match(
    xml,
    /<g:availability>in_stock<\/g:availability><g:price>150.00 AED<\/g:price>/,
  );
  assert.match(
    xml,
    /<g:attribute_name>SKU<\/g:attribute_name><g:attribute_value>OUD-S<\/g:attribute_value>/,
  );
  assert.match(xml, /<g:item_group_id>real-product<\/g:item_group_id>/);
  assert.ok(xml.includes("<g:size>50 ml</g:size>"));
  assert.match(xml, /<g:name>volume<\/g:name><g:value>50 ml<\/g:value>/);
  assert.match(
    xml,
    /<g:shipping><g:country>AE<\/g:country><g:price>25.00 AED<\/g:price><\/g:shipping>/,
  );
  assert.ok(
    !/<g:(?:gtin|mpn|identifier_exists|condition|is_bundle)>/.test(xml),
  );

  const arabic = await feed([realProduct], "ar");
  assert.match(arabic, /عود وورد — صغير/);
  assert.match(arabic, /<g:id>variant-small<\/g:id>/);
  assert.match(arabic, /\/ar\/products\/oud-gift\?variant=variant-small/);
  assert.match(arabic, /<g:brand>المطالب<\/g:brand>/);
  assert.match(arabic, /<g:name>الحجم<\/g:name>/);
});

test("genuine attributes distinguish identical display labels, while ambiguous or unfinished catalogue records stay out", async () => {
  const sized = {
    ...realProduct,
    variants: realProduct.variants.map((variant, index) => ({
      ...variant,
      label: { en: "Standard", ar: "أساسي" },
      attributes: { size: index === 0 ? "S" : "L" },
    })),
  };
  const xml = await feed([sized]);
  assert.match(xml, /— size: S/);
  assert.match(xml, /<g:size>L<\/g:size>/);
  assert.ok(!xml.includes("<g:name>Selection</g:name>"));
  for (const invalid of [
    { ...realProduct, sample: true },
    { ...realProduct, gallery: [], image: "/images/fragrance.webp" },
    {
      ...realProduct,
      variants: realProduct.variants.map((variant) => ({
        ...variant,
        sku: undefined,
      })),
    },
    {
      ...realProduct,
      variants: realProduct.variants.map((variant) => ({
        ...variant,
        price: 0,
      })),
    },
    {
      ...sized,
      variants: sized.variants.map((variant) => ({
        ...variant,
        attributes: { size: "S" },
      })),
    },
  ])
    await assert.rejects(feed([invalid]), MerchantFeedUnavailable);
});

test("a gift set exports its sale SKU and total price, never its internal component SKUs", async () => {
  const gift: Product = {
    ...realProduct,
    variants: [
      {
        ...realProduct.variants[1],
        price: 375,
        inventoryMode: "components",
        components: [
          {
            variantId: "hidden-box",
            productId: "box",
            sku: "INTERNAL-BOX",
            productName: { en: "Box", ar: "صندوق" },
            variantLabel: { en: "Box", ar: "صندوق" },
            quantity: 1,
          },
        ],
      },
    ],
  };
  const xml = await feed([gift]);
  assert.equal((xml.match(/<item>/g) || []).length, 1);
  assert.match(xml, /<g:price>375.00 AED<\/g:price>/);
  assert.ok(!xml.includes("INTERNAL-BOX"));
  assert.ok(!xml.includes("hidden-box"));
});

test("variant feed photos are exact and never borrow unrelated shared-gallery images", async () => {
  const firstImage =
    "https://catalogue.public.blob.vercel-storage.com/first-option.webp";
  const secondImage =
    "https://catalogue.public.blob.vercel-storage.com/second-option.webp";
  const photographed: Product = {
    ...realProduct,
    variants: realProduct.variants.map((variant, index) => ({
      ...variant,
      attributes: {
        ...variant.attributes,
        image: index === 0 ? firstImage : secondImage,
      },
    })),
  };
  const xml = await feed([photographed]);
  const items = xml.match(/<item>.*?<\/item>/g)!;
  assert.equal(items.length, 2);
  assert.ok(items[0].includes(`<g:image_link>${firstImage}</g:image_link>`));
  assert.ok(items[1].includes(`<g:image_link>${secondImage}</g:image_link>`));
  assert.ok(!items[0].includes(secondImage));
  assert.ok(!items[1].includes(firstImage));
  assert.ok(!xml.includes(realProduct.gallery[0]));
  assert.ok(!xml.includes("<g:additional_image_link>"));
  const noSharedPhoto = await feed([{ ...photographed, gallery: [] }]);
  assert.equal(
    (noSharedPhoto.match(/<item>/g) || []).length,
    2,
    "exact photos make variants eligible even without a real parent photo",
  );
  const mixed = await feed([
    {
      ...photographed,
      variants: [photographed.variants[0], realProduct.variants[1]],
    },
  ]);
  const mixedItems = mixed.match(/<item>.*?<\/item>/g)!;
  assert.ok(mixedItems[0].includes(firstImage));
  assert.ok(!mixedItems[0].includes(realProduct.gallery[0]));
  assert.ok(
    mixedItems[1].includes(realProduct.gallery[0]),
    "a variant with no override retains the shared-photo fallback",
  );
});

test("feeds remain unavailable until commercial readiness and price/tax consistency pass", () => {
  const ready = {
    indexable: true,
    checkoutEnabled: true,
    taxRateBps: 0,
    shippingFeeMinor: 0,
  };
  assert.equal(merchantFeedReady(ready), true);
  assert.equal(
    merchantFeedReady({ ...ready, taxRateBps: 500, pricesIncludeTax: true }),
    true,
  );
  for (const settings of [
    { ...ready, indexable: false },
    { ...ready, checkoutEnabled: false },
    { ...ready, taxRateBps: 500 },
    { ...ready, shippingFeeMinor: undefined },
    { ...ready, shippingFeeMinor: -1 },
  ])
    assert.equal(merchantFeedReady(settings), false);
});

test("empty, incomplete, repeated and failed pagination cannot publish a partial successful feed", async () => {
  await assert.rejects(feed([]), MerchantFeedUnavailable);
  await assert.rejects(
    feed([realProduct, realProduct]),
    MerchantFeedUnavailable,
  );
  await assert.rejects(
    feed([
      {
        ...realProduct,
        variants: [realProduct.variants[0], realProduct.variants[0]],
      },
    ]),
    MerchantFeedUnavailable,
  );
  for (const readPage of [
    async () => ({
      products: [],
      pageInfo: { hasNextPage: true, endCursor: null },
    }),
    async () => page([], "repeated-cursor"),
  ])
    await assert.rejects(
      buildGoogleFeed({ locale: "en", base, shippingFeeMinor: 0, readPage }),
      MerchantFeedUnavailable,
    );
  const failed = await googleFeedResponse("en", () =>
    buildGoogleFeed({
      locale: "en",
      base,
      shippingFeeMinor: 0,
      readPage: async (options) => {
        if (options.after) throw new Error("Temporary database outage");
        return page([realProduct], "next");
      },
    }),
  );
  assert.equal(failed.status, 503);
  assert.equal(failed.headers.get("Retry-After"), "300");
  assert.equal(failed.headers.get("Cache-Control"), "no-store");
  assert.ok(!(await failed.text()).includes("<item>"));
  const missing = await googleFeedResponse("zz", async () => {
    throw Error("must not read");
  });
  assert.equal(missing.status, 404);
  const healthy = await googleFeedResponse("en", () => feed([realProduct]));
  assert.equal(healthy.status, 200);
  assert.equal(
    healthy.headers.get("Content-Type"),
    "application/xml; charset=utf-8",
  );
  assert.equal(healthy.headers.get("X-Robots-Tag"), "noindex, nofollow");
});

import { merchantFeedBlockers } from "../src/lib/google-feed";
test("owner diagnostics expose every independent feed configuration failure", () => {
  assert.deepEqual(
    merchantFeedBlockers({
      indexable: false,
      checkoutEnabled: false,
      taxRateBps: 500,
    }),
    ["catalogue", "checkout", "tax", "shipping"],
  );
  assert.deepEqual(
    merchantFeedBlockers({
      indexable: true,
      checkoutEnabled: true,
      taxRateBps: 500,
      pricesIncludeTax: true,
      shippingFeeMinor: 0,
    }),
    [],
  );
});

import { inspectFeedProduct } from "../src/lib/google-feed";
test("owner item checks match actual feed exclusions and expose locale-specific gaps", async () => {
  const item = {
    ...realProduct,
    description: { en: "Gift", ar: " " },
    variants: [
      {
        ...realProduct.variants[0],
        sku: "  ",
        attributes: { image: "/images/oud.webp" },
      },
      realProduct.variants[1],
    ],
  };
  const en = inspectFeedProduct(item, "en", base);
  assert.equal(en.count, 1);
  assert.deepEqual(
    en.excluded.map((x) => x.issue),
    ["photo", "sku"],
  );
  assert.deepEqual(
    inspectFeedProduct(item, "ar", base).excluded.map((x) => x.issue),
    ["copy"],
  );
  assert.doesNotMatch(await feed([item]), /variant-small/);
  await assert.rejects(feed([item], "ar"));
});

test("merchant audit reconciles real feed output with selected offers and rejects inconsistent landing pages", async () => {
  for (const locale of ["en", "ar"] as const) {
    for (const variants of [realProduct.variants, [realProduct.variants[1]]]) {
      const product = {
        ...realProduct,
        variants: variants.map((v) => ({
          ...v,
          sku: v.sku + "&X",
          price: v.price + 0.25,
        })),
      };
      const xml = await feed([product], locale);
      const canonical = base + "/" + locale + "/products/oud-gift";
      const sitemap = new Set([canonical]);
      const rows = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)];
      assert.equal(rows.length, variants.length);
      for (const [, row] of rows) {
        const item = feedItem(row, base, locale, sitemap);
        const schema = productStructuredData(
          product,
          locale,
          base,
          item.id,
          undefined,
          [{ country: "AE", feeMinor: 2500 }],
        );
        const markup = execFileSync(
          process.execPath,
          ["--import", "tsx", "tests/fixtures/render-merchant.cjs"],
          {
            env: { ...process.env, NODE_ENV: "test" },
            input: JSON.stringify({
              product,
              locale,
              selectedVariantId: item.id,
              checkoutEnabled: true,
              siteUrl: base,
            }),
            encoding: "utf8",
          },
        );
        const html =
          markup +
          `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
        assert.deepEqual(compareLanding(item, html), []);
        const errors = compareLanding(
          {
            ...item,
            sku: "other",
            price: 1,
            image: "wrong",
            shipping: 0,
            stock: item.stock === "in_stock" ? "out_of_stock" : "in_stock",
          },
          html,
        );
        for (const error of [
          "schema SKU",
          "visible SKU",
          "visible price",
          "offer price",
          "offer availability",
          "purchase button",
          "primary image",
          "visible image",
          "UAE shipping",
        ])
          assert.ok(errors.includes(error), error);
        assert.ok(
          compareLanding(
            item,
            html.replace('aria-current="true"', ""),
          ).includes("selected variant"),
        );
        assert.throws(() => feedItem(row, base, locale, new Set()), /unlisted/);
        assert.throws(
          () =>
            feedItem(
              row.replace(base, "https://other.example"),
              base,
              locale,
              sitemap,
            ),
          /invalid variant/,
        );
        assert.throws(
          () =>
            feedItem(
              row.replace("<g:price>", "<g:price>0.00 AED<\/g:price><g:price>"),
              base,
              locale,
              sitemap,
            ),
          /duplicate/,
        );
      }
    }
  }
});
