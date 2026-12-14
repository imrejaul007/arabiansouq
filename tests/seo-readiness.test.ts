import assert from "node:assert/strict";
import test from "node:test";
import { inspectProductSeo } from "../src/lib/admin/seo-readiness";

test("owner SEO audit finds missing approved facts without treating stock as a claim", () => {
  const row = {
    slug: "test-item",
    nameEn: "Product",
    nameAr: "منتج",
    descriptionEn: "Product information",
    descriptionAr: "معلومات المنتج",
    category: "oud",
    image: "/images/oud.webp",
    galleryCount: 0,
    activeVariants: 1,
    pricedVariants: 0,
    stockedVariants: 0,
  };
  const gaps = inspectProductSeo(row);
  assert.deepEqual(gaps.blocking, [
    "No product-specific primary image URL",
    "A usable approved variant price is missing",
  ]);
  assert.deepEqual(gaps.improvements, [
    "No physical stock is available",
    "No product-specific gallery angles",
  ]);
  assert.equal(gaps.slug, "test-item");
});

test("owner SEO audit keeps a complete sold-out product informative", () => {
  const gaps = inspectProductSeo({
    slug: "real-oud",
    nameEn: "Actual oud",
    nameAr: "عود",
    descriptionEn: "Identified wood",
    descriptionAr: "خشب موثق",
    category: "oud",
    image: "https://shop.public.blob.vercel-storage.com/real.webp",
    galleryCount: 2,
    activeVariants: 2,
    pricedVariants: 2,
    stockedVariants: 0,
  });
  assert.deepEqual(gaps.blocking, []);
  assert.deepEqual(gaps.improvements, ["No physical stock is available"]);
});

import { auditPage } from "../src/lib/admin/seo-readiness";
test("owner audit supports later pages and rejects ambiguous offsets", () => {
  assert.equal(auditPage(undefined), 1);
  assert.equal(auditPage("7"), 7);
  for (const value of [
    "-1",
    "0",
    "01",
    "2.1",
    "1e3",
    "999999999999",
    ["1", "2"],
  ])
    assert.equal(auditPage(value), null);
});
test("owner audit flags inactive brands and non-catalogue image hosts in Arabic", () => {
  const result = inspectProductSeo(
    {
      slug: "oud",
      nameEn: "Oud",
      nameAr: "عود",
      descriptionEn: "Wood",
      descriptionAr: "خشب",
      category: "oud",
      image: "https://example.org/wood.jpg",
      brandActive: false,
      galleryCount: 0,
      activeVariants: 0,
      pricedVariants: 0,
      stockedVariants: 0,
    },
    "ar",
  );
  assert.equal(result.name, "عود");
  assert.equal(result.blocking.length, 3);
  assert.ok(
    [...result.blocking, ...result.improvements].every((issue) =>
      /[ا-ي]/.test(issue),
    ),
  );
});

import {
  adminViewFromSearch,
  policyPrompts,
} from "../src/lib/admin/admin-view";
import { salesPolicySlugs } from "../src/lib/content-store";
test("only known single policy keys can open a specific bilingual editor", () => {
  assert.deepEqual(
    Object.keys(policyPrompts).sort(),
    [...salesPolicySlugs].sort(),
  );
  for (const policy of salesPolicySlugs) {
    assert.equal(
      adminViewFromSearch({ tab: "content", policy }).initialPolicy,
      policy,
    );
    assert.equal(
      adminViewFromSearch({ tab: "settings", policy }).initialPolicy,
      undefined,
    );
    assert.match(policyPrompts[policy][1], /\p{Script=Arabic}/u);
  }
  for (const policy of [
    "__proto__",
    "constructor",
    "/terms",
    "",
    ["terms", "contact"],
  ])
    assert.equal(
      adminViewFromSearch({ tab: "content", policy }).initialPolicy,
      undefined,
    );
});
