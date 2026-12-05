import type { CategoryId, Localized, Product } from "./catalog";

export const giftRecipients = [
  "for-her",
  "for-him",
  "parents",
  "hosts",
  "corporate",
] as const;
export type GiftRecipient = (typeof giftRecipients)[number];
export const giftProductTypes = [
  "abaya",
  "jalabiya",
  "jewellery",
  "attar",
  "dehn-al-oud",
  "oud",
  "bakhoor",
  "tasbih",
  "gift-set",
] as const;
export type GiftProductType = (typeof giftProductTypes)[number];
export const giftTypeCategory: Record<GiftProductType, CategoryId> = {
  abaya: "fashion",
  jalabiya: "fashion",
  jewellery: "jewellery",
  attar: "fragrance",
  "dehn-al-oud": "fragrance",
  oud: "oud",
  bakhoor: "oud",
  tasbih: "gifts",
  "gift-set": "gifts",
};

export function isGiftProductType(value: unknown): value is GiftProductType {
  return giftProductTypes.some((type) => type === value);
}

export type GiftingAttributes = {
  occasions: ("ramadan" | "eid")[];
  recipients: GiftRecipient[];
  productType?: GiftProductType;
  sizeRequired: boolean;
  giftPackagingIncluded: boolean;
};
export const giftRecipientLabels: Record<GiftRecipient, Localized> = {
  "for-her": { en: "For her", ar: "لها" },
  "for-him": { en: "For him", ar: "له" },
  parents: { en: "For parents", ar: "للوالدين" },
  hosts: { en: "For an iftar host", ar: "لمضيف الإفطار" },
  corporate: { en: "For colleagues & clients", ar: "للزملاء والعملاء" },
};
export const giftProductTypeLabels: Record<GiftProductType, Localized> = {
  abaya: { en: "Abayas", ar: "عبايات" },
  jalabiya: { en: "Jalabiyas", ar: "جلابيات" },
  jewellery: { en: "Jewellery", ar: "مجوهرات" },
  attar: { en: "Attar", ar: "عطور زيتية" },
  "dehn-al-oud": { en: "Dehn al oud", ar: "دهن العود" },
  oud: { en: "Oud chips", ar: "خشب العود" },
  bakhoor: { en: "Bakhoor", ar: "بخور" },
  tasbih: { en: "Tasbih", ar: "سبح" },
  "gift-set": { en: "Gift sets", ar: "أطقم هدايا" },
};
export type GiftPreferences = {
  recipient?: GiftRecipient;
  productType?: GiftProductType;
  budget?: number;
  sizeKnown?: boolean;
};

export function parseGiftPreferences(
  search: Record<string, string | string[] | undefined>,
): GiftPreferences {
  const one = (key: string) =>
    typeof search[key] === "string" ? search[key] : undefined;
  const recipient = one("recipient");
  const productType = one("type");
  const amount = one("budget");
  const budget =
    amount && /^\d{1,6}(?:\.\d{1,2})?$/.test(amount) && Number(amount) > 0
      ? Number(amount)
      : undefined;
  return {
    ...(giftRecipients.includes(recipient as GiftRecipient)
      ? { recipient: recipient as GiftRecipient }
      : {}),
    ...(isGiftProductType(productType) ? { productType } : {}),
    ...(budget !== undefined ? { budget } : {}),
    ...(one("size") === "unknown" ? { sizeKnown: false } : {}),
  };
}
export function landingGiftRecipient(path: string): GiftRecipient | undefined {
  const value = path.split("/").at(-1);
  return giftRecipients.includes(value as GiftRecipient)
    ? (value as GiftRecipient)
    : undefined;
}

/** Recommendations depend on merchant-entered attributes and currently purchasable variants. */
export function recommendGifts(
  products: Product[],
  preferences: GiftPreferences,
): Product[] {
  return products.filter((product) => {
    if (product.sample || !product.gifting?.occasions.includes("ramadan"))
      return false;
    if (
      preferences.recipient &&
      !product.gifting.recipients.includes(preferences.recipient)
    )
      return false;
    if (
      preferences.productType &&
      product.gifting.productType !== preferences.productType
    )
      return false;
    if (preferences.sizeKnown === false && product.gifting.sizeRequired)
      return false;
    return product.variants.some(
      (variant) =>
        variant.available &&
        variant.price > 0 &&
        (preferences.budget === undefined ||
          variant.price <= preferences.budget),
    );
  });
}
