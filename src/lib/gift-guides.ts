import type { Localized } from "./catalog";
import type { GiftGuideGroup } from "./content/gift-guide-types";
import { accessoryGiftGuides } from "./content/gift-accessory-guides";
import { remainingGiftGuides } from "./content/gift-remaining-guides";
import { clothingGiftGuides } from "./content/gift-clothing-gift-guides";
import { aromaticGiftGuides } from "./content/gift-aromatics-guides";
import { newFamilyGiftGuides } from "./content/gift-new-family";
import { recipientNextGiftGuides } from "./content/gift-recipients-next";
import { budgetGiftGuides } from "./content/gift-budgets-next";
import { calendarGiftGuides } from "./content/gift-calendar";
import { familyGiftGuides } from "./content/gift-family";
import { socialGiftGuides } from "./content/gift-social";
import { preferenceGiftGuides } from "./content/gift-preferences";

import { additionalGiftGuides } from "./content/gift-more";
import { occasionAndRecipientGuides } from "./content/gift-occasions-and-recipients";

export const giftGuideGroups: { id: GiftGuideGroup; title: Localized }[] = [
  { id: "family", title: { en: "Family", ar: "العائلة" } },
  {
    id: "people",
    title: { en: "Friends and people in your life", ar: "الأصدقاء ومن حولك" },
  },
  { id: "occasion", title: { en: "By occasion", ar: "حسب المناسبة" } },
  {
    id: "preferences",
    title: {
      en: "Budget, size and preferences",
      ar: "حسب الميزانية والمقاس والذوق",
    },
  },
];

const alwaysPublishedGuides = [
  ...familyGiftGuides,
  ...socialGiftGuides,
  ...preferenceGiftGuides,
  ...additionalGiftGuides,
  ...occasionAndRecipientGuides,
  ...calendarGiftGuides,
  ...recipientNextGiftGuides,
  ...newFamilyGiftGuides,
  ...clothingGiftGuides,
  ...aromaticGiftGuides,
  ...accessoryGiftGuides,
  ...remainingGiftGuides,
];
export const giftGuides = [...alwaysPublishedGuides, ...budgetGiftGuides];
export const giftGuidePath = (slug: string) => `/gifts/${slug}`;
export const getGiftGuide = (slug: string) =>
  giftGuides.find((guide) => guide.slug === slug);
export const giftEditorialPaths = [
  "/gifts",
  ...alwaysPublishedGuides.map((guide) => giftGuidePath(guide.slug)),
];

export { giftTypeCategory } from "./gifting";
