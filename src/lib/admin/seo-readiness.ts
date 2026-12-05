import "server-only";
import {
  variantAvailableStockSql,
  variantSellableSql,
} from "../commerce/inventory";
import { query } from "../db";
import { getPublishedInfoSlugs, salesPolicySlugs } from "../content-store";
import { getReviewedResearchGuides, researchGuides } from "../research-library";
import { getSiteUrl, launchReady } from "../site";
import { isStoreIndexable } from "../site-indexing";

type ProductRow = {
  slug: string;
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
export function inspectProductSeo(row: ProductRow): ProductSeoGap {
  const blocking: string[] = [];
  const improvements: string[] = [];
  if (!row.nameEn.trim() || !row.nameAr.trim())
    blocking.push("A bilingual product title is missing");
  if (!row.descriptionEn.trim() || !row.descriptionAr.trim())
    blocking.push("A bilingual product description is missing");
  if (!row.image || row.image.startsWith("/images/"))
    blocking.push("No product-specific primary image URL");
  if (row.activeVariants < 1 || row.pricedVariants < row.activeVariants)
    blocking.push("A usable approved variant price is missing");
  if (row.stockedVariants < 1)
    improvements.push("No physical stock is available");
  if (row.galleryCount < 1)
    improvements.push("No product-specific gallery angles");
  return {
    slug: row.slug,
    name: row.nameEn || row.slug,
    category: row.category,
    blocking,
    improvements,
  };
}

export async function getOwnerSeoReadiness() {
  const [counts, products, infoSlugs, commercialIndexReady, cmsDrafts] =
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
      query<ProductRow>(`SELECT p.slug, p.category, p.name->>'en' AS "nameEn",
        p.name->>'ar' AS "nameAr",
        p.description->>'en' AS "descriptionEn",
        p.description->>'ar' AS "descriptionAr",
        p.image, jsonb_array_length(p.gallery)::int AS "galleryCount",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active) AS "activeVariants",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.price_minor>0) AS "pricedVariants",
        (SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND ${variantSellableSql("v")} AND ${variantAvailableStockSql("v")}>0) AS "stockedVariants"
        FROM products p WHERE p.status='ACTIVE' AND NOT p.is_sample
        ORDER BY p.category,p.slug LIMIT 200`),
      getPublishedInfoSlugs({ strict: true }),
      isStoreIndexable(),
      query<{ slug: string }>(
        "SELECT slug FROM editorial_entries WHERE kind='guide' AND status='draft'",
      ),
    ]);
  const existingPages = new Set(infoSlugs);
  const researchSlugs = new Set(researchGuides.map((guide) => guide.slug));
  return {
    counts: counts.rows[0],
    review: {
      reviewedResearch: getReviewedResearchGuides().length,
      duplicateCmsDrafts: cmsDrafts.rows.filter((row) =>
        researchSlugs.has(row.slug),
      ).length,
      unreviewedResearch:
        researchGuides.length - getReviewedResearchGuides().length,
    },
    launchReady: launchReady(),
    commercialIndexReady,
    canonical: getSiteUrl(),
    missingPolicies: salesPolicySlugs.filter(
      (slug) => !existingPages.has(slug),
    ),
    productLimit: 200,
    products: products.rows.map(inspectProductSeo),
  };
}
