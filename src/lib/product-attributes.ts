import type { Localized, Locale } from "./i18n";

/** Optional merchant-verified facts. Absence never implies a material or size. */
export type VariantAttributes = {
  /** Optional approved photograph of this exact sale option. */
  image?: string;
  size?: string;
  lengthCm?: number;
  colour?: Localized;
  material?: Localized;
  finish?: Localized;
  volumeMl?: number;
  weightG?: number;
};
export type InventoryMode = "standalone" | "components";
export type GiftComponent = {
  variantId: string;
  productId: string;
  sku: string;
  productName: Localized;
  variantLabel: Localized;
  quantity: number;
  attributes?: VariantAttributes;
};

export function variantAttributeEntries(
  attributes: VariantAttributes | undefined,
  locale: Locale,
): { label: string; value: string }[] {
  if (!attributes) return [];
  const entries: { label: string; value: string }[] = [];
  if (attributes.size)
    entries.push({
      label: locale === "ar" ? "المقاس" : "Size",
      value: attributes.size,
    });
  for (const [key, en, ar] of [
    ["colour", "Colour", "اللون"],
    ["material", "Material", "الخامة"],
    ["finish", "Finish", "التشطيب"],
  ] as const)
    if (attributes[key]?.[locale])
      entries.push({
        label: locale === "ar" ? ar : en,
        value: attributes[key]![locale],
      });
  for (const [key, en, ar, unitEn, unitAr] of [
    ["lengthCm", "Length", "الطول", "cm", "سم"],
    ["volumeMl", "Volume", "الحجم", "ml", "مل"],
    ["weightG", "Weight", "الوزن", "g", "غ"],
  ] as const)
    if (attributes[key] !== undefined)
      entries.push({
        label: locale === "ar" ? ar : en,
        value: `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(attributes[key]!)} ${locale === "ar" ? unitAr : unitEn}`,
      });
  return entries;
}
