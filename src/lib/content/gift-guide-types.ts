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
  choices: { title: Localized; body: Localized; type?: GiftProductType }[];
  questions: { q: Localized; a: Localized }[];
  related: string[];
  sources?: { label: Localized; url: { en: string; ar?: string } }[];
  belowAed?: number;
  sizeUnknown?: boolean;
};

// Only choices linked to a catalogue type can drive merchandise recommendations.
export function guideProductTypes(guide: GiftGuide): GiftProductType[] {
  return [
    ...new Set(guide.choices.flatMap(({ type }) => (type ? [type] : []))),
  ];
}

export type GiftQuestion = {
  slug: string;
  question: Localized;
  answer: Localized;
  sources?: { url: string; title: Localized }[];
};
export type GiftChapter = {
  slug: string;
  title: Localized;
  summary: Localized;
  topics: GiftQuestion[];
  related: { path: string; label: Localized }[];
  sources: { url: string; title: Localized }[];
};
