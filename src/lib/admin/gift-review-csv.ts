import type { GiftDraftComponent, GiftDraftRecord } from "./gift-drafts";

export function safeCsvCell(
  value: string | number | boolean | null | undefined,
): string {
  const raw = value == null ? "" : String(value);
  // Spreadsheets interpret a leading =, +, -, @, tab or whitespace-prefixed
  // expression as a formula; never execute names or notes from merchant data.
  const safe =
    /^[\s]*[=+@-]/.test(raw) || /^[\t\r]/.test(raw) ? "'" + raw : raw;
  return '"' + safe.replaceAll('"', '""') + '"';
}

function csv(rows: (string | number | boolean | null | undefined)[][]): string {
  return (
    "\uFEFF" +
    rows.map((row) => row.map(safeCsvCell).join(",")).join("\r\n") +
    "\r\n"
  );
}

function aed(minor: string | number): string {
  const value = Number(minor);
  return Number.isSafeInteger(value) && value >= 0
    ? (value / 100).toFixed(2)
    : "";
}

export function giftComponentReviewCsv(
  components: readonly GiftDraftComponent[],
): string {
  const header = [
    "gift_slug",
    "gift_name_en",
    "gift_name_ar",
    "gift_variant_sku",
    "reference_component_sku",
    "reference_component_en",
    "reference_component_ar",
    "reference_variant_en",
    "reference_variant_ar",
    "brand",
    "quantity_per_box",
    "catalogue_reference_unit_aed_NOT_APPROVED",
    "catalogue_reference_total_aed_NOT_APPROVED",
    "is_demo_or_sample",
    "reference_status",
    "reference_variant_active",
    "reference_available_units",
    "approved_physical_sku_TO_COMPLETE",
    "approved_unit_cost_aed_TO_COMPLETE",
    "approved_available_stock_TO_COMPLETE",
    "approved_component_photo_TO_COMPLETE",
    "verified_origin_material_safety_TO_COMPLETE",
    "merchant_approval_TO_COMPLETE",
  ];
  return csv([
    header,
    ...components.map((c) => [
      c.giftSlug,
      c.giftName.en,
      c.giftName.ar,
      c.giftSku,
      c.componentSku,
      c.componentName.en,
      c.componentName.ar,
      c.componentLabel.en,
      c.componentLabel.ar,
      c.componentBrand,
      c.quantity,
      aed(c.unitReferenceMinor),
      aed(Number(c.unitReferenceMinor) * c.quantity),
      c.componentSample,
      c.componentProductStatus,
      c.componentActive,
      c.availableStock,
      "",
      "",
      "",
      "",
      "",
      "",
    ]),
  ]);
}

/** Gift approval is distinct from component costing; never infer final retail price. */
export function giftBoxReviewCsv(gifts: readonly GiftDraftRecord[]): string {
  const header = [
    "gift_slug",
    "gift_name_en",
    "gift_name_ar",
    "draft_status",
    "sample_only",
    "linked_component_lines",
    "unapproved_component_lines",
    "component_reference_subtotal_aed_NOT_COST_OR_PRICE",
    "unpriced_reference_lines",
    "confirmed_box_contents_TO_COMPLETE",
    "approved_packaging_type_TO_COMPLETE",
    "actual_box_photo_URL_TO_COMPLETE",
    "size_options_TO_COMPLETE",
    "approved_packaging_cost_aed_TO_COMPLETE",
    "approved_labour_cost_aed_TO_COMPLETE",
    "approved_sale_price_aed_TO_COMPLETE",
    "tax_shipping_policy_review_TO_COMPLETE",
    "safety_usage_claims_review_TO_COMPLETE",
    "merchant_signoff_TO_COMPLETE",
  ];
  return csv([
    header,
    ...gifts.map((gift) => [
      gift.slug,
      gift.name.en,
      gift.name.ar,
      gift.status,
      gift.isSample,
      gift.linkedComponents,
      gift.unverifiedComponents,
      aed(gift.referenceSubtotalMinor),
      gift.unpricedComponents,
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ]),
  ]);
}
