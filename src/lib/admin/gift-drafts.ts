import "server-only";
import { query, type DatabaseClient } from "../db";
import type { Localized } from "../catalog";

export type GiftDraftRecord = {
  slug: string;
  name: Localized;
  description: Localized;
  status: "DRAFT" | "ACTIVE" | "ARCHIVED";
  isSample: boolean;
  image: string;
  galleryCount: number;
  variants: number;
  pricedVariants: number;
  stockedVariants: number;
  linkedComponents: number;
  unverifiedComponents: number;
  unpricedComponents: number;
  referenceSubtotalMinor: string | number;
};

export type GiftDraftGap =
  | "title"
  | "description"
  | "image"
  | "variant"
  | "price"
  | "stock"
  | "components"
  | "approval";

/** An owner checklist, not a certification of supplier or merchant approval. */
export function inspectGiftDraft(row: GiftDraftRecord): GiftDraftGap[] {
  const gaps: GiftDraftGap[] = [];
  if (!row.name.en.trim() || !row.name.ar.trim()) gaps.push("title");
  if (!row.description.en.trim() || !row.description.ar.trim())
    gaps.push("description");
  if (!row.image || row.image.startsWith("/images/")) gaps.push("image");
  if (row.variants === 0) gaps.push("variant");
  if (row.pricedVariants === 0 || (row.isSample && row.status === "ACTIVE"))
    gaps.push("price");
  if (row.stockedVariants === 0 || row.isSample) gaps.push("stock");
  // Prepacked standalone products can be valid; this is a review reminder.
  if (row.linkedComponents === 0) gaps.push("components");
  else if (row.unverifiedComponents > 0) gaps.push("approval");
  return gaps;
}

export async function getOwnerGiftDrafts(
  database: DatabaseClient = { query },
): Promise<GiftDraftRecord[]> {
  const result = await database.query<GiftDraftRecord>(
    [
      "SELECT p.slug,p.name,p.description,p.status,",
      'p.is_sample AS "isSample",p.image,',
      'jsonb_array_length(p.gallery)::int AS "galleryCount",',
      "(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id) AS variants,",
      '(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.price_minor>0) AS "pricedVariants",',
      '(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.stock_on_hand>v.stock_reserved) AS "stockedVariants",',
      '(SELECT count(*)::int FROM variant_components vc JOIN variants v ON v.id=vc.parent_variant_id WHERE v.product_id=p.id) AS "linkedComponents",',
      "(SELECT count(*)::int FROM variant_components vc JOIN variants parent ON parent.id=vc.parent_variant_id JOIN variants component ON component.id=vc.component_variant_id JOIN products cp ON cp.id=component.product_id WHERE parent.product_id=p.id AND (cp.is_sample OR cp.status<>'ACTIVE' OR NOT component.active OR component.price_minor<=0 OR component.stock_on_hand<=component.stock_reserved)) AS \"unverifiedComponents\",",
      '(SELECT count(*)::int FROM variant_components vc JOIN variants parent ON parent.id=vc.parent_variant_id JOIN variants component ON component.id=vc.component_variant_id WHERE parent.product_id=p.id AND component.price_minor<=0) AS "unpricedComponents",',
      '(SELECT COALESCE(sum(component.price_minor*vc.quantity),0)::text FROM variant_components vc JOIN variants parent ON parent.id=vc.parent_variant_id JOIN variants component ON component.id=vc.component_variant_id WHERE parent.product_id=p.id) AS "referenceSubtotalMinor"',
      "FROM products p",
      `WHERE p.category='gifts' AND p.is_sample=true AND
      (p.slug LIKE 'concept-ramadan-%' OR
        (p.slug LIKE 'ramadan-%' AND EXISTS (
          SELECT 1 FROM variants sv
          WHERE sv.product_id=p.id AND sv.sku LIKE 'CONCEPT-RAM27-%'
        ))) ORDER BY p.slug LIMIT 100`,
    ].join(" "),
  );
  return result.rows;
}

/** Private merchandising bill of materials. Never expose through customer routes. */
export type GiftDraftComponent = {
  giftSlug: string;
  giftName: Localized;
  giftSku: string;
  componentSku: string;
  componentName: Localized;
  componentLabel: Localized;
  componentBrand: string;
  quantity: number;
  unitReferenceMinor: string | number;
  onHand: number;
  availableStock: number;
  componentActive: boolean;
  componentProductStatus: "ACTIVE" | "DRAFT" | "ARCHIVED";
  componentSample: boolean;
};

export function giftComponentNeedsReview(
  component: GiftDraftComponent,
): boolean {
  return (
    component.componentSample ||
    component.componentProductStatus !== "ACTIVE" ||
    !component.componentActive ||
    Number(component.unitReferenceMinor) <= 0 ||
    component.availableStock < component.quantity
  );
}

/** A single bounded query for all 20 gift boxes; no per-component N+1 reads. */
export async function getOwnerGiftDraftComponents(
  database: DatabaseClient = { query },
): Promise<GiftDraftComponent[]> {
  const result = await database.query<GiftDraftComponent>(
    `SELECT p.slug AS "giftSlug",p.name AS "giftName",
      pv.sku AS "giftSku",cv.sku AS "componentSku",
      cp.name AS "componentName",cv.label AS "componentLabel",
      cp.brand_id AS "componentBrand",vc.quantity::int AS quantity,
      cv.price_minor::text AS "unitReferenceMinor",
      cv.stock_on_hand::int AS "onHand",
      (cv.stock_on_hand-cv.stock_reserved)::int AS "availableStock",
      cv.active AS "componentActive",cp.status AS "componentProductStatus",
      cp.is_sample AS "componentSample"
     FROM products p
     JOIN variants pv ON pv.product_id=p.id
     JOIN variant_components vc ON vc.parent_variant_id=pv.id
     JOIN variants cv ON cv.id=vc.component_variant_id
     JOIN products cp ON cp.id=cv.product_id
     WHERE p.category='gifts' AND p.is_sample=true AND
      (p.slug LIKE 'concept-ramadan-%' OR
        (p.slug LIKE 'ramadan-%' AND EXISTS (
          SELECT 1 FROM variants sv
          WHERE sv.product_id=p.id AND sv.sku LIKE 'CONCEPT-RAM27-%'
        )))
     ORDER BY p.slug,pv.sku,cv.sku LIMIT 500`,
  );
  return result.rows;
}
