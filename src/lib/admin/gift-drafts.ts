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
};

export type GiftDraftGap =
  | "title"
  | "description"
  | "image"
  | "variant"
  | "price"
  | "stock"
  | "components";

/** An owner checklist, not a certification of supplier or merchant approval. */
export function inspectGiftDraft(row: GiftDraftRecord): GiftDraftGap[] {
  const gaps: GiftDraftGap[] = [];
  if (!row.name.en.trim() || !row.name.ar.trim()) gaps.push("title");
  if (!row.description.en.trim() || !row.description.ar.trim())
    gaps.push("description");
  if (!row.image || row.image.startsWith("/images/")) gaps.push("image");
  if (row.variants === 0) gaps.push("variant");
  if (row.pricedVariants === 0) gaps.push("price");
  if (row.stockedVariants === 0) gaps.push("stock");
  // Prepacked standalone products can be valid; this is a review reminder.
  if (row.linkedComponents === 0) gaps.push("components");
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
      '(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id) AS variants,',
      '(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.price_minor>0) AS "pricedVariants",',
      '(SELECT count(*)::int FROM variants v WHERE v.product_id=p.id AND v.active AND v.stock_on_hand>v.stock_reserved) AS "stockedVariants",',
      '(SELECT count(*)::int FROM variant_components vc JOIN variants v ON v.id=vc.parent_variant_id WHERE v.product_id=p.id) AS "linkedComponents"',
      "FROM products p",
      "WHERE p.category='gifts' AND p.slug LIKE 'concept-ramadan-%'",
      "ORDER BY p.slug LIMIT 50",
    ].join(" "),
  );
  return result.rows;
}
