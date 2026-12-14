import {
  ramadanBook,
  buyingBook,
  type GiftGuidebook,
} from "./content/gift-guidebooks";
import { giftWordReadings, normalizeGiftText } from "./gift-search";
import { searchQueryMaxLength } from "./browse";

const commonWords = new Set(
  normalizeGiftText(
    "a an the about as at and before by can could did do does for from have how i in into is it me my of on one or our should some that the their them they this to we what when where which who with without would you your buy buying choose choosing give giving gift gifts gifting ramadan eid " +
      "هل كيف متى ما ماذا شو وش اي أيهما كم في من مع عن إلى على عند أو أن إذا هذا هذه التي الذي التي له لها هم هو هي أنا نحن يمكن أختار اختار نختار أهدي اهدي هدية هدايا رمضان رمضانية عيد",
  ).split(" "),
);

const equivalents = new Map(
  Object.entries({
    jewellery: "jewelry",
    necklaces: "necklace",
    messages: "message",
    cards: "card",
    guests: "guest",
    sending: "deliver",
    send: "deliver",
    توصيل: "اوصل",
    delivery: "deliver",
    delivering: "deliver",
    delivered: "deliver",
    packaging: "pack",
    packing: "pack",
    wrapping: "wrap",
    garment: "clothing",
    garments: "clothing",
    clothes: "clothing",
    personalised: "personalise",
    personalized: "personalise",
    personalizing: "personalise",
    personalising: "personalise",
    hotels: "hotel",
    visiting: "visit",
    sizes: "size",
    sizing: "size",
    measuring: "measure",
    measurements: "measure",
    writing: "write",
    wording: "message",
    counts: "count",
    beads: "bead",
    metres: "metre",
    اخي: "اخ",
    اخوي: "اخ",
    اختي: "اخت",
    امي: "ام",
    والدتي: "ام",
    ابوي: "اب",
    والدي: "اب",
    فنادق: "فندق",
    حبات: "حبه",
    مقاسات: "مقاس",
    عباءه: "عبايه",
  }),
);

export function terms(value: string): Set<string> {
  const result = new Set<string>();
  for (const word of normalizeGiftText(value).split(" ")) {
    if (word.length < 2 || commonWords.has(word)) continue;
    // For indexing, remove only common written prefixes. The alternative
    // readings used to match phrases also strip initial letters of some nouns.
    let term = word;
    if (/^[\u0621-\u064a]/u.test(word)) {
      term = word.replace(/^[وف]?(?:بال|كال|لل|ال)(?=.{2})/u, "");
      if (commonWords.has(term)) continue;
    } else {
      term = giftWordReadings(word).values().next().value ?? word;
      if (term.length > 4 && term.endsWith("s") && !term.endsWith("ss"))
        term = equivalents.get(term) ?? term.slice(0, -1);
    }
    result.add(equivalents.get(term) ?? term);
  }
  return result;
}

function indexBook(book: GiftGuidebook) {
  const topics = book.chapters.flatMap((chapter) =>
    chapter.topics.map((topic) => ({
      topic,
      chapter,
      path: book.base + "/" + chapter.slug + "#" + topic.slug,
      names: [topic.question.en, topic.question.ar, topic.slug].map(
        normalizeGiftText,
      ),
      words: terms(
        [topic.question.en, topic.question.ar, topic.slug].join(" "),
      ),
      bodyWords: terms(topic.answer.en + " " + topic.answer.ar),
    })),
  );
  const frequency = new Map<string, number>();
  for (const item of topics)
    for (const word of item.words)
      frequency.set(word, (frequency.get(word) ?? 0) + 1);

  return { topics, frequency };
}
const indexes = {
  "ramadan-guidebook": indexBook(ramadanBook),
  "gift-buying": indexBook(buyingBook),
};

/** Product names alone stay in catalogue search. The guidebook form also accepts short topic names. */
export function searchBookQuestions(
  book: GiftGuidebook,
  query: string,
  scoped = false,
) {
  const { topics, frequency } = indexes[book.scope];
  const n = normalizeGiftText(query.slice(0, searchQueryMaxLength));
  const exact = topics.find((item) => item.names.includes(n));
  if (exact) return [exact];
  if (!n || /(?:^| )(?:sku|concept ram27|demo)(?: |$)/.test(n)) return [];
  if (
    !scoped &&
    !(
      book.scope === "gift-buying" &&
      /^(?:how|can|which|what|should|كيف|هل|ما|ماذا|اي) /.test(n)
    ) &&
    !/(?:^| )(?:ramadan|iftar|eid|gifts?|gifting|رمضان(?:يه)?|(?:ال)?افطار|العيد|عيد|[ولب]?(?:ال)?(?:هدايا|هديه))(?: |$)/u.test(
      n,
    )
  )
    return [];

  const queryTerms = terms(n);
  const ranked = topics
    .map((item) => {
      let count = 0,
        score = 0,
        bodyCount = 0,
        rareMatches = 0;
      for (const word of queryTerms) {
        if (item.words.has(word)) {
          count++;
          const occurrences = frequency.get(word) ?? 1;
          score += Math.log(1 + topics.length / occurrences);
          if (occurrences <= 3) rareMatches++;
        } else if (scoped && item.bodyWords.has(word)) bodyCount++;
      }
      const enough = scoped
        ? count >= 2 ||
          (count === 1 &&
            (queryTerms.size === 1 ||
              bodyCount > 0 ||
              (rareMatches > 0 && queryTerms.size <= 3)))
        : count >= 2 && count >= Math.ceil(queryTerms.size * 0.45);
      return {
        item,
        score: enough ? score + Math.min(bodyCount, 3) * 0.35 : 0,
      };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
  return ranked
    .filter((item) => item.score >= ranked[0].score * 0.72)
    .slice(0, scoped ? 8 : 2)
    .map(({ item }) => item);
}

export const searchRamadanQuestions = (query: string, scoped = false) =>
  searchBookQuestions(ramadanBook, query, scoped);
