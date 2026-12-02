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
