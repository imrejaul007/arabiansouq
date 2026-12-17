import "server-only";
import {
  variantAvailableStockSql,
  variantSellableSql,
} from "../commerce/inventory";
import { query, type DatabaseClient } from "../db";
import { getPublishedInfoSlugs, salesPolicySlugs } from "../content-store";
import { getReviewedResearchGuides, researchGuides } from "../research-library";
import { getSiteUrl, launchReady } from "../site";
import { isProductImageUrl } from "../media";
import { hasIndexableProducts } from "../site-indexing";

type ProductRow = {
  slug: string;
  brandActive?: boolean;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  category: string;
  image: string;
  galleryCount: number;
  activeVariants: number;
  pricedVariants: number;
  stockedVariants: number;
};

export type ProductSeoGap = {
  slug: string;
  name: string;
  category: string;
  blocking: string[];
  improvements: string[];
};

/** Pure diagnostics; never converts unverified merchant data into sales claims. */
export function inspectProductSeo(
  row: ProductRow,
  locale: "ar" | "en" = "en",
): ProductSeoGap {
  const arabic: Record<string, string> = {
    "Inactive brand": "العلامة التجارية غير مفعّلة",
    "A bilingual product title is missing": "أكمل اسم المنتج باللغتين",
    "A bilingual product description is missing": "أكمل وصف المنتج باللغتين",
    "No product-specific primary image URL":
      "أضف رابط صورة رئيسية معتمدة للمنتج",
    "A usable approved variant price is missing":
      "تأكّد من وجود خيار للبيع المنفرد وسعر معتمد لكل خيار نشط يُباع منفرداً",
    "No physical stock is available": "لا يتوفر مخزون للبيع حالياً",
    "No product-specific gallery angles": "أضف صوراً للمنتج من زوايا أخرى",
  };
  const localize = (issue: string) =>
    locale === "ar" ? (arabic[issue] ?? issue) : issue;
  const blocking: string[] = [];
  const improvements: string[] = [];
  if (row.brandActive === false) blocking.push("Inactive brand");
  if (!row.nameEn?.trim() || !row.nameAr?.trim())
    blocking.push("A bilingual product title is missing");
  if (!row.descriptionEn?.trim() || !row.descriptionAr?.trim())
    blocking.push("A bilingual product description is missing");
  if (!isProductImageUrl(row.image) || row.image.startsWith("/images/"))
    blocking.push("No product-specific primary image URL");
  if (row.activeVariants < 1 || row.pricedVariants < row.activeVariants)
    blocking.push("A usable approved variant price is missing");
  if (row.stockedVariants < 1)
    improvements.push("No physical stock is available");
  if (row.galleryCount < 1)
    improvements.push("No product-specific gallery angles");
  return {
    slug: row.slug,
    name: (locale === "ar" ? row.nameAr : row.nameEn) || row.slug,
    category: row.category,
    blocking: blocking.map(localize),
    improvements: improvements.map(localize),
  };
}

export const auditPageSize = 50;
export function auditPage(value: unknown) {
  if (value === undefined) return 1;
  return typeof value === "string" && /^[1-9]\d{0,7}$/.test(value)
    ? Number(value)
    : null;
}
export function auditProducts(database: DatabaseClient, page: number) {
  return database.query<ProductRow>(
    `SELECT p.slug, p.category,b.active AS "brandActive", p.name->>'en' AS "nameEn",
        p.name->>'ar' AS "nameAr",
        p.description->>'en' AS "descriptionEn",
        p.description->>'ar' AS "descriptionAr",
        p.image, (SELECT COUNT(DISTINCT photo)::int FROM jsonb_array_elements_text(p.gallery) AS photos(photo)
          WHERE photo <> p.image AND photo LIKE 'https://%.public.blob.vercel-storage.com/%') AS "galleryCount",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.sold_individually) AS "activeVariants",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND ${variantSellableSql("v")}) AS "pricedVariants",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND ${variantSellableSql("v")} AND ${variantAvailableStockSql("v")}>0) AS "stockedVariants"
        FROM products p JOIN brands b ON b.id=p.brand_id WHERE p.status='ACTIVE' AND NOT p.is_sample
        ORDER BY p.category,p.slug,p.id LIMIT $1 OFFSET $2`,
    [auditPageSize, (page - 1) * auditPageSize],
  );
}
export async function getOwnerSeoReadiness(
  page = 1,
  locale: "ar" | "en" = "en",
) {
  const [counts, products, infoSlugs, eligibleProduct, cmsDrafts] =
    await Promise.all([
      query<{
        samples: number;
        draftProducts: number;
        realActiveProducts: number;
        availableVariants: number;
        publishedGuides: number;
        draftGuides: number;
        draftLandings: number;
      }>(`SELECT
        (SELECT count(*)::int FROM products WHERE is_sample) AS samples,
        (SELECT count(*)::int FROM products WHERE status='DRAFT') AS "draftProducts",
        (SELECT count(*)::int FROM products WHERE status='ACTIVE' AND NOT is_sample) AS "realActiveProducts",
        (SELECT count(*)::int FROM variants v
          JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
          WHERE p.status='ACTIVE' AND NOT p.is_sample AND b.active
            AND ${variantSellableSql("v")} AND ${variantAvailableStockSql("v")}>0) AS "availableVariants",
        (SELECT count(*)::int FROM editorial_entries WHERE kind='guide' AND status='published') AS "publishedGuides",
        (SELECT count(*)::int FROM editorial_entries WHERE kind='guide' AND status='draft') AS "draftGuides",
        (SELECT count(*)::int FROM editorial_entries WHERE kind='landing' AND status='draft') AS "draftLandings"`),
      auditProducts({ query }, page),
      getPublishedInfoSlugs({ strict: true }),
      hasIndexableProducts(),
      query<{ slug: string }>(
        "SELECT slug FROM editorial_entries WHERE kind='guide' AND status='draft'",
      ),
    ]);
  const existingPages = new Set(infoSlugs);
  const researchSlugs = new Set(researchGuides.map((guide) => guide.slug));
  const missingPolicies = salesPolicySlugs.filter(
    (slug) => !existingPages.has(slug),
  );
  const overlaps = cmsDrafts.rows
    .map((r) => r.slug)
    .filter((slug) => researchSlugs.has(slug))
    .sort();
  return {
    counts: counts.rows[0],
    review: {
      reviewedResearch: getReviewedResearchGuides().length,
      duplicateCmsDrafts: overlaps.length,
      overlaps,
      unreviewedResearch:
        researchGuides.length - getReviewedResearchGuides().length,
    },
    launchReady: launchReady(),
    eligibleProduct,
    commercialIndexReady:
      launchReady() && eligibleProduct && !missingPolicies.length,
    canonical: getSiteUrl(),
    missingPolicies,
    page,
    totalPages: Math.max(
      1,
      Math.ceil(counts.rows[0].realActiveProducts / auditPageSize),
    ),
    products: products.rows.map((row) => inspectProductSeo(row, locale)),
  };
}
