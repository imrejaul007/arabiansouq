import type { GiftProductInterest } from "./gift-product-interests";
import { publicAnswers } from "./public-answers";
import { countryShoppingPhrases } from "./country-shopping";
import { normalizeGiftText } from "./gift-search";
import { terms } from "./gift-question-search";
import { searchQueryMaxLength } from "./browse";

const aliases = new Map(
  Object.entries({
    oudh: "oud",
    agarwood: "oud",
    بخور: "bakhoor",
    دخون: "bakhoor",
    بخورعود: "bakhoor",
    bakhour: "bakhoor",
    bukhoor: "bakhoor",
    dukhon: "bakhoor",
    دهن: "oil",
    عود: "oud",
    عطور: "perfume",
    درجات: "grade",
    درجه: "grade",
    تصنيف: "grade",
    عيار: "karat",
    عباءه: "abaya",
    عباءات: "abaya",
    عبايه: "abaya",
    دبل: "double",
    سوبر: "super",
    عطر: "perfume",
    dehn: "oil",
    dehnal: "oil",
    dahn: "oil",
    دهنالعود: "oud",
    oudhwood: "oud",
    dukhoon: "bakhoor",
    خاتم: "ring",
    مقاس: "size",
    هدايا: "gift",
    giftbox: "box",
  }),
);
function tokens(input: string) {
  return new Set([...terms(input)].map((term) => aliases.get(term) ?? term));
}
const phrases: Record<string, string[]> = {
  ...countryShoppingPhrases,
  "/answers#abaya-fit-and-length-guide": [
    "abaya",
    "abayas",
    "عباية",
    "عبايات",
    "عباءة",
    "عباءات",
  ],
  "/answers#how-to-read-fragrance-notes": [
    "perfume",
    "perfumes",
    "fragrance",
    "عطر",
    "عطور",
  ],
  "/answers#beginner-oud-buying": [
    "oud wood",
    "oud chips",
    "agarwood chips",
    "خشب العود",
    "عود بخور",
  ],
  "/collections/oud/bakhoor": ["bakhoor", "bukhoor", "بخور", "دخون"],
  "/collections/fragrance/attar": ["attar", "عطر زيتي", "عطور زيتية"],
  "/research/oud-packs-12g-60g-250g": [
    "how much oud should I buy",
    "how much oud do I need",
    "كم غرام عود اشتري",
    "كم جرام عود اشتري",
  ],
  "/research/oud-chips-vs-bakhoor": [
    "oud vs bakhoor",
    "شو الفرق بين العود والبخور",
    "ما الفرق بين العود والبخور",
  ],
  "/research/reading-oud-grades": [
    "oud grading",
    "oud quality grades",
    "تصنيف العود",
  ],
  "/answers#what-is-dehnal-oud": [
    "oud oil",
    "oudh oil",
    "agarwood oil",
    "دهن عود",
    "زيت العود",
    "dehn al oud",
    "dehnal oud",
    "دهن العود",
    "ما هو دهن العود",
  ],
  "/ramadan-gifts/guidebook/abu-dhabi#sending-a-ramadan-gift-to-someone-staying-at-a-hotel":
    ["hotel reception", "توصيل هدية لفندق"],
};
// Only explicit category aliases may prefill an enquiry. Loose matches and
// country guidance must never infer a product preference from prose.
const categoryAliases = new Map<string, GiftProductInterest>();
for (const [path, interest] of [
  ["/answers#abaya-fit-and-length-guide", "abaya"],
  ["/answers#how-to-read-fragrance-notes", "perfume"],
  ["/answers#beginner-oud-buying", "oud"],
  ["/collections/oud/bakhoor", "bakhoor"],
  ["/collections/fragrance/attar", "attar"],
  ["/answers#what-is-dehnal-oud", "dehn-al-oud"],
] as const) {
  for (const alias of phrases[path])
    categoryAliases.set(normalizeGiftText(alias), interest);
}

export function categoryEnquiryInterest(query: string) {
  return categoryAliases.get(normalizeGiftText(query));
}

const index = publicAnswers.map((item) => {
  const names = [
    item.question.en,
    item.question.ar,
    ...(phrases[item.path] ?? []),
    item.path.split(/[/#]/).at(-1)!,
  ].map(normalizeGiftText);
  return {
    item,
    names,
    title: tokens(names.join(" ")),
    body: tokens(item.answer.en + " " + item.answer.ar),
  };
});
export function searchAnswers(query: string) {
  const key = normalizeGiftText(query.slice(0, searchQueryMaxLength));
  if (!key || /(?:^| )(sku|demo|concept ram27)(?: |$)/.test(key)) return [];
  // A country term may be a generic product alias too. Preserve full questions
  // and prefer the general product answer unless the shopper specifies a market.
  const exact = index.filter((x) => x.names.includes(key));
  const match =
    exact.find((x) => x.names.slice(0, 2).includes(key)) ??
    exact.find((x) => !x.item.path.startsWith("/international#")) ??
    exact[0];
  if (match) return [match.item];
  const words = tokens(key);
  if (words.size < 2) return [];
  return index
    .flatMap(({ title, body, item }) => {
      let hits = 0,
        support = 0;
      for (const term of words)
        if (title.has(term)) hits++;
        else if (body.has(term)) support++;
      if (hits < 2 || hits + support < Math.ceil(words.size * 0.6)) return [];
      return [{ item, score: hits * 4 + support }];
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.item);
}
