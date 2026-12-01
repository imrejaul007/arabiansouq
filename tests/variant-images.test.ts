import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import { AdminError } from "../src/lib/admin/errors";
import { parseVariantAttributes } from "../src/lib/admin/validation";
import { productImageSources } from "../src/lib/product-presentation";
import { productImages, productStructuredData } from "../src/lib/product-seo";
import { variantAttributeEntries } from "../src/lib/product-attributes";
import {
  applyBagAdditions,
  readSavedBag,
  refreshBagDisplay,
} from "../src/lib/bag-state";
import { pageMetadata } from "../src/lib/site";

const base = "https://arabiansouq.vercel.app";
const red = "https://catalogue.public.blob.vercel-storage.com/red.webp";
const blue = "https://catalogue.public.blob.vercel-storage.com/blue.webp";
const shared = "https://catalogue.public.blob.vercel-storage.com/shared.webp";
const product: Product = {
  ...products[0],
  sample: false,
  gallery: [shared],
  variants: [
    {
      id: "red",
      sku: "EXACT-RED",
      label: { en: "Red", ar: "أحمر" },
      price: 100,
      available: false,
      attributes: { image: red, colour: { en: "Red", ar: "أحمر" } },
    },
    {
      id: "blue",
      sku: "EXACT-BLUE",
      label: { en: "Blue", ar: "أزرق" },
      price: 120,
      available: true,
      attributes: { image: blue, colour: { en: "Blue", ar: "أزرق" } },
    },
  ],
};

test("variant photographs accept only approved image URLs and remain separate from physical attributes", () => {
  assert.deepEqual(parseVariantAttributes({ image: ` ${blue} `, size: "L" }), {
    image: blue,
    size: "L",
  });
  assert.deepEqual(parseVariantAttributes(undefined), {});
  assert.deepEqual(variantAttributeEntries({ image: blue }, "en"), []);
  for (const image of [
    "",
    "javascript:alert(1)",
    "data:image/png;base64,abc",
    "https://attacker.example/image.webp",
    "https://localhost/image.webp",
    "http://catalogue.public.blob.vercel-storage.com/image.webp",
    `${blue}?token=private`,
    `${blue}#fragment`,
    "https://catalogue.public.blob.vercel-storage.com/image.svg",
  ])
    assert.throws(
      () => parseVariantAttributes({ image }),
      (error: unknown) =>
        error instanceof AdminError && error.code === "INVALID_INPUT",
    );
});

test("the exact selected variant owns its image; missing or invalid overrides use approved product photos", () => {
  assert.deepEqual(productImageSources(product, "red"), [red]);
  assert.deepEqual(productImageSources(product, "blue"), [blue]);
  assert.deepEqual(
    productImageSources(product),
    [blue],
    "the default available option has the same photo as its product page",
  );
  assert.deepEqual(productImages(product, base, "red"), [red]);
  const withoutOverride = {
    ...product,
    variants: product.variants.map((variant) => ({
      ...variant,
      attributes: undefined,
    })),
  };
  assert.deepEqual(productImageSources(withoutOverride, "red"), [shared]);
  assert.deepEqual(productImages(withoutOverride, base, "red"), [shared]);
  const untrustedOverride = {
    ...withoutOverride,
    variants: [
      {
        ...withoutOverride.variants[0],
        attributes: { image: "https://attacker.example/image.webp" },
      },
    ],
  };
  assert.deepEqual(productImageSources(untrustedOverride, "red"), [shared]);
  assert.deepEqual(
    productImages({ ...withoutOverride, gallery: [] }, base),
    [],
    "repository concept art cannot become a live SKU image",
  );

  const metadata = pageMetadata(
    "en",
    "Exact option",
    "Description",
    "/products/exact",
    {
      image: productImages(product, base, "red")[0],
      imageAlt: "Exact option — Red",
    },
  );
  assert.deepEqual(metadata.openGraph?.images, metadata.twitter?.images);
  assert.ok(JSON.stringify(metadata.openGraph?.images).includes(red));
  assert.ok(!JSON.stringify(metadata.openGraph?.images).includes(blue));
});

test("each ProductGroup member and a selected-SKU fallback use their own photograph", () => {
  const group = productStructuredData(product, "en", base, "red")!;
  assert.ok(group["@type"] === "ProductGroup");
  assert.deepEqual(
    group.hasVariant.map((variant) => variant.image),
    [[red], [blue]],
  );
  assert.deepEqual(group.image, [red]);
  const fallback = productStructuredData(
    {
      ...product,
      variants: product.variants.map((variant) => ({
        ...variant,
        attributes: { image: variant.attributes!.image },
      })),
    },
    "en",
    base,
    "blue",
  )!;
  assert.ok(fallback["@type"] === "Product");
  assert.equal(fallback.sku, "EXACT-BLUE");
  assert.deepEqual(fallback.image, [blue]);
});

test("adding, restoring and refreshing a bag preserves the selected SKU photograph", () => {
  const result = applyBagAdditions([], [{ product, variantId: "blue" }]);
  assert.ok(result.ok);
  assert.equal(result.items[0].image, blue);
  const restored = readSavedBag({ items: result.items }).items;
  assert.equal(restored[0].image, blue);
  const refreshedProduct = {
    ...product,
    variants: product.variants.map((variant) =>
      variant.id === "blue"
        ? { ...variant, attributes: { ...variant.attributes, image: shared } }
        : variant,
    ),
  };
  assert.equal(
    refreshBagDisplay(restored, [refreshedProduct], "ar")[0].image,
    shared,
  );
  const readded = applyBagAdditions(restored, [
    { product: refreshedProduct, variantId: "blue" },
  ]);
  assert.ok(readded.ok);
  assert.equal(readded.items[0].image, shared);
});
