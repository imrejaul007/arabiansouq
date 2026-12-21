import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import {
  buildGoogleFeed,
  MerchantFeedUnavailable,
} from "../src/lib/google-feed";
import type { StoreCatalogPage } from "../src/lib/store-catalog";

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

test("feed rejects conflicting product slugs and merchant SKUs across pages", async () => {
  const other: Product = {
    ...realProduct,
    id: "another-product",
    slug: "another-gift",
    variants: realProduct.variants.map((variant, index) => ({
      ...variant,
      id: "another-variant-" + index,
      sku: "ANOTHER-" + index,
    })),
  };
  const acrossPages = (second: Product) =>
    buildGoogleFeed({
      locale: "en",
      base,
      shippingFeeMinor: 0,
      readPage: async ({ after }) =>
        after ? page([second]) : page([realProduct], "next"),
    });
  await assert.rejects(
    acrossPages({ ...other, slug: realProduct.slug }),
    MerchantFeedUnavailable,
  );
  await assert.rejects(
    acrossPages({
      ...other,
      variants: [
        { ...other.variants[0], sku: " OUD-S " },
        other.variants[1],
      ],
    }),
    MerchantFeedUnavailable,
  );
  assert.equal(
    ((await acrossPages(other)).match(/<item>/g) || []).length,
    4,
  );
});
