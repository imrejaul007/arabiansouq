import { giftProductTypeLabels } from "./gifting";

export const giftProductInterests = {
  abaya: {
    guide: "choosing-an-abaya-as-a-gift",
    ...giftProductTypeLabels.abaya,
  },
  jalabiya: {
    guide: "choosing-a-jalabiya-as-a-gift",
    ...giftProductTypeLabels.jalabiya,
  },
  bakhoor: {
    guide: "choosing-bakhoor-as-a-gift",
    ...giftProductTypeLabels.bakhoor,
  },
  "dehn-al-oud": {
    guide: "choosing-dehn-al-oud-as-a-gift",
    ...giftProductTypeLabels["dehn-al-oud"],
  },
  tasbih: {
    guide: "choosing-prayer-beads-as-a-gift",
    ...giftProductTypeLabels.tasbih,
  },
  "gift-set": {
    guide: "choosing-a-gift-set",
    ...giftProductTypeLabels["gift-set"],
  },
  oud: { guide: "for-oud-lovers", ...giftProductTypeLabels.oud },
  attar: { guide: "for-perfume-lovers", ...giftProductTypeLabels.attar },
  perfume: { guide: "for-perfume-lovers", en: "Perfume", ar: "العطور" },
  jewellery: {
    guide: "for-jewellery-lovers",
    ...giftProductTypeLabels.jewellery,
  },
} as const;

export type GiftProductInterest = keyof typeof giftProductInterests;

export function parseProductInterests(
  value: unknown,
  recipient?: unknown,
): GiftProductInterest[] {
  if (
    typeof value !== "string" ||
    value.length > 100 ||
    ["for-a-child", "for-a-newborn", "becoming-an-older-sibling"].some(
      (slug) => slug === recipient,
    )
  )
    return [];
  const keys = value.split(",");
  if (
    !keys.every((key): key is GiftProductInterest =>
      Object.hasOwn(giftProductInterests, key),
    )
  )
    return [];
  return [...new Set(keys)];
}
