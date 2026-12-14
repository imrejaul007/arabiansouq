import { collectionGuides, guidePath } from "./collection-guides";
import { ramadanBook, buyingBook } from "./content/gift-guidebooks";
import { getReviewedResearchGuides } from "./research-library";
import { quickAnswers } from "./quick-answers";
import type { Locale } from "./catalog";
import { countryShoppingAnswers } from "./country-shopping";

// An explicit allow-list of public content. Never serialize the draft corpus,
// unpublished inventory, contact form submissions or internal catalogue data.
export const publicAnswers = [
  ...countryShoppingAnswers,
  ...quickAnswers.map(({ slug, question, answer, reference }) => ({
    path: "/answers#" + slug,
    question,
    answer,
    sources: reference ? [reference] : [],
  })),
  ...getReviewedResearchGuides().map((g) => {
    const section = g.sections.find(
      (s) =>
        s.paragraphs[0]?.en === g.excerpt.en &&
        s.paragraphs[0]?.ar === g.excerpt.ar,
    );
    return {
      path: "/research/" + g.slug,
      question: section?.heading ?? g.title,
      answer: g.excerpt,
      sources: g.sources.map((s) => s.url),
    };
  }),
  ...collectionGuides.map((g) => ({
    path: guidePath(g),
    question: g.question,
    answer: g.answer,
    sources: [],
  })),
  ...[buyingBook, ramadanBook].flatMap((b) =>
    b.chapters.flatMap((c) =>
      c.topics.map((t) => ({
        path: b.base + "/" + c.slug + "#" + t.slug,
        question: t.question,
        answer: t.answer,
        sources: [...(t.sources ?? []), ...c.sources].map((s) => s.url),
      })),
    ),
  ),
];

export function answerFeed(base: string, locale: Locale) {
  return {
    language: locale,
    publisher: "Arabian SouQ",
    home: base + "/" + locale + "/answers",
    scope:
      locale === "ar"
        ? "إرشادات للشراء. تحقّق من السعر والمخزون والتوصيل عند الطلب."
        : "Buying guidance. Confirm price, inventory and delivery when ordering.",
    items: publicAnswers.map((a) => ({
      question: a.question[locale],
      answer: a.answer[locale],
      url: base + "/" + locale + a.path,
      alternate: base + (locale === "ar" ? "/en" : "/ar") + a.path,
      references: [...new Set(a.sources)],
    })),
  };
}
