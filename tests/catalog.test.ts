import assert from "node:assert/strict";
import test from "node:test";
import {
  brands,
  categories,
  formatPrice,
  getBrand,
  getProduct,
  isLocale,
  products,
} from "../src/lib/catalog";
import { getGuide, guides } from "../src/lib/editorial";
import { ramadanGuides } from "../src/lib/content/ramadan-guides";
import { dictionaries } from "../src/lib/i18n";
import {
  getInfoPage,
  infoPages,
  infoSlugs,
  isInfoSlug,
} from "../src/lib/policies";

function unique(values: string[], description: string) {
  assert.equal(new Set(values).size, values.length, description);
}

function checkLocalisedFields(value: unknown, path: string) {
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  if (Object.hasOwn(record, "en") || Object.hasOwn(record, "ar")) {
    assert.equal(typeof record.en, "string", `${path}.en`);
    assert.equal(typeof record.ar, "string", `${path}.ar`);
    assert.ok(
      (record.en as string).trim().length > 0,
      `${path}.en must not be empty`,
    );
    assert.ok(
      (record.ar as string).trim().length > 0,
      `${path}.ar must not be empty`,
    );
  }
  for (const [key, child] of Object.entries(record))
    checkLocalisedFields(child, `${path}.${key}`);
}

test("preview catalogue contains the intended 16 products across all five collections and founding houses", () => {
  assert.equal(products.length, 16);
  assert.equal(categories.length, 5);
  unique(
    products.map((product) => product.id),
    "Product IDs must be stable and unique",
  );
  unique(
    products.map((product) => product.slug),
    "Product routes must be unique",
  );
  unique(
    brands.map((brand) => brand.id),
    "Brand IDs must be unique",
  );
  unique(
    products.flatMap((product) =>
      product.variants.map((variant) => variant.id),
    ),
    "Variant IDs must be unique across products",
  );
  for (const category of categories)
    assert.ok(
      products.some((product) => product.category === category.id),
      category.id,
    );
  for (const product of products) {
    assert.match(product.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(getBrand(product.brand), product.brand);
    assert.ok(
      categories.some((category) => category.id === product.category),
      product.category,
    );
    assert.equal(getProduct(product.slug), product);
  }
  assert.equal(getProduct("does-not-exist"), undefined);
});

test("no preview product can be mistaken for a stocked provider item", () => {
  for (const product of products) {
    assert.equal(product.sample, true, product.id);
    assert.ok(Number.isFinite(product.price) && product.price > 0, product.id);
    assert.ok(product.variants.length > 0, product.id);
    for (const variant of product.variants) {
      assert.equal(variant.available, false, variant.id);
      assert.equal(variant.commerceVariantId, undefined, variant.id);
      assert.ok(
        Number.isFinite(variant.price) && variant.price > 0,
        variant.id,
      );
    }
  }
});

test("gift components reference real catalogue items and never themselves", () => {
  for (const gift of products.filter((product) => product.components)) {
    assert.equal(gift.category, "gifts");
    assert.ok(gift.components!.length >= 2);
    for (const component of gift.components!) {
      assert.ok(
        products.some((product) => product.id === component.productId),
        `${gift.id}: ${component.productId}`,
      );
      assert.notEqual(component.productId, gift.id);
      assert.ok(
        Number.isSafeInteger(component.quantity) && component.quantity > 0,
      );
    }
  }
});

test("catalogue, guides and information pages have complete Arabic and English fields", () => {
  checkLocalisedFields(
    { products, brands, categories, guides, infoPages },
    "content",
  );
  assert.deepEqual(
    Object.keys(dictionaries.ar.nav).sort(),
    Object.keys(dictionaries.en.nav).sort(),
  );
  assert.deepEqual(
    Object.keys(dictionaries.ar.common).sort(),
    Object.keys(dictionaries.en.common).sort(),
  );
  assert.equal(isLocale("ar"), true);
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(isLocale("../admin"), false);
  assert.match(formatPrice(190, "en"), /190/);
  assert.ok(formatPrice(190, "ar").length > 0);
});

test("all six original guides have complete sections and resolving product links", () => {
  assert.equal(guides.length, 6);
  unique(
    guides.map((guide) => guide.slug),
    "Guide routes must be unique",
  );
  for (const guide of guides) {
    assert.equal(getGuide(guide.slug), guide);
    assert.ok(categories.some((category) => category.id === guide.category));
    assert.ok(guide.sections.length >= 3);
    assert.ok(guide.sections.every((section) => section.paragraphs.length > 0));
    assert.ok(guide.relatedProducts.length > 0);
    for (const slug of guide.relatedProducts)
      assert.ok(getProduct(slug), `${guide.slug}: ${slug}`);
  }
  assert.equal(getGuide("not-a-guide"), undefined);
});

test("information page allowlist is exact and internal links point to implemented route families", () => {
  assert.equal(infoPages.length, 10);
  assert.deepEqual(
    infoPages.map((page) => page.slug).sort(),
    [...infoSlugs].sort(),
  );
  unique(
    infoPages.map((page) => page.slug),
    "Information routes must be unique",
  );
  const knownPaths = new Set([
    "/shop",
    "/brands",
    "/journal",
    ...infoSlugs.map((slug) => `/${slug}`),
    ...categories.map((category) => `/collections/${category.id}`),
    ...ramadanGuides.map((guide) => `/journal/${guide.slug}`),
  ]);
  for (const page of infoPages) {
    assert.equal(getInfoPage(page.slug), page);
    assert.equal(isInfoSlug(page.slug), true);
    for (const link of page.links)
      assert.ok(knownPaths.has(link.href), `${page.slug}: ${link.href}`);
  }
  assert.equal(isInfoSlug("admin"), false);
  assert.equal(getInfoPage("unexpected-route"), undefined);
});
