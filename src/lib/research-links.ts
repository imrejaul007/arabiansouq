import type { GiftProductType } from "./gifting";
import { collectionGuides } from "./collection-guides";
import { getReviewedResearchGuides } from "./research-library";

export const readingByType: Partial<Record<GiftProductType, string[]>> = {
  oud: [
    "reading-oud-grades",
    "oud-packs-12g-60g-250g",
    "select-oud-for-majlis",
    "oud-chips-vs-bakhoor",
  ],
  "dehn-al-oud": ["oud-oil-vs-oud-chips"],
  bakhoor: [
    "oud-chips-vs-bakhoor",
    "ramadan-majlis-host-gifts",
    "iftar-host-gift-abu-dhabi",
  ],
  attar: [
    "eid-al-fitr-gifts-for-parents",
    "ramadan-gift-box-contents-checklist",
  ],
  "gift-set": [
    "ramadan-gift-box-contents-checklist",
    "meaningful-ramadan-gifts-on-budget",
    "eid-gifts-for-newlyweds",
    "ramadan-gifts-for-emirati-families",
  ],
};
export function readingFor(type: GiftProductType) {
  const published = getReviewedResearchGuides();
  return (readingByType[type] ?? []).flatMap((slug) =>
    published.filter((article) => article.slug === slug),
  );
}
export function buyingGuidesFor(slug: string) {
  return collectionGuides.filter((guide) =>
    readingByType[guide.type]?.includes(slug),
  );
}
