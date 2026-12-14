import { quickAnswers } from "../quick-answers";
import existingLinks from "./gift-research-links.json";
import type { Localized } from "../catalog";
import type { GiftChapter } from "./gift-guide-types";
import meta from "./gift-buying-chapters.json";
import clothing from "./gift-notes-clothing.json";
import fragrance from "./gift-notes-fragrance.json";
import jewellery from "./gift-notes-jewellery.json";
import presentation from "./gift-notes-presentation.json";
import visits from "./gift-notes-uae-visits.json";

type Source = { label: Localized; url: string };
type Note = {
  slug: string;
  question: Localized;
  answer: Localized;
  source: Source;
  secondSource?: Source;
};
const notes: Record<string, Note[]> = {
  clothing,
  fragrance,
  jewellery,
  presentation,
  "uae-visits": visits,
};
export const giftBuyingBase = "/gift-buying";
export const giftBuyingChapters: GiftChapter[] = meta.map((chapter) => ({
  ...chapter,
  sources: [],
  topics: notes[chapter.slug].map(
    ({ slug, question, answer, source, secondSource }) => ({
      slug,
      question,
      answer,
      sources: (secondSource ? [source, secondSource] : [source]).map((s) => ({
        url: s.url,
        title: s.label,
      })),
    }),
  ),
}));
export const giftBuyingPaths = [
  giftBuyingBase,
  ...giftBuyingChapters.map((c) => giftBuyingBase + "/" + c.slug),
];

const researchLinks = new Map<
  string,
  { target: string | null; itemEvidence: boolean }
>(Object.entries(existingLinks));
for (const item of quickAnswers)
  researchLinks.set(item.slug, {
    target: "/answers#" + item.slug,
    itemEvidence: researchLinks.get(item.slug)?.itemEvidence ?? false,
  });
for (const chapter of giftBuyingChapters) {
  for (const topic of chapter.topics) {
    researchLinks.set(topic.slug, {
      target: giftBuyingBase + "/" + chapter.slug + "#" + topic.slug,
      itemEvidence: researchLinks.get(topic.slug)?.itemEvidence ?? false,
    });
  }
}
export const researchGiftLink = (slug: string) => researchLinks.get(slug);
