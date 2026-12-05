import type { Localized } from "../catalog";
import type { GiftProductType } from "../gifting";

export type GiftGuideGroup = "family" | "people" | "occasion" | "preferences";
export type GiftGuide = {
  slug: string;
  group: GiftGuideGroup;
  label: Localized;
  title: Localized;
  intro: Localized;
  summary: Localized;
  scenarios: { title: Localized; body: Localized }[];
  choices: { title: Localized; body: Localized; type: GiftProductType }[];
  questions: { q: Localized; a: Localized }[];
  related: string[];
  sources?: { label: Localized; url: { en: string; ar?: string } }[];
  belowAed?: number;
  sizeUnknown?: boolean;
};
