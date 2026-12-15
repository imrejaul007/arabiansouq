import test from "node:test";
import assert from "node:assert/strict";
import { answerFeed, publicAnswers } from "../src/lib/public-answers";
import {
  giftSearchAdvice,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import {
  categoryEnquiryInterest,
  searchAnswers,
} from "../src/lib/answer-search";
import {
  researchGuides,
  isReviewedResearchGuide,
} from "../src/lib/research-library";
import { researchGiftLink } from "../src/lib/content/gift-buying";
import { GET } from "../src/app/feeds/answers/[locale]/route";

test("all draft intents lead to different public answer anchors without publishing manuscripts", () => {
  const drafts = researchGuides.filter((x) => !isReviewedResearchGuide(x));
  const destinations = drafts.map((x) => researchGiftLink(x.slug)?.target);
  const paths = new Set(publicAnswers.map((a) => a.path));
  assert.equal(paths.size, publicAnswers.length);
  assert.equal(new Set(destinations).size, 85);
  for (const dest of destinations)
    assert.ok(dest && dest.includes("#") && paths.has(dest), String(dest));
  for (const g of drafts) assert.ok(!paths.has("/research/" + g.slug));
});

test("answer search supports full questions, UAE spellings, Arabic and commercial identifiers", () => {
  for (const a of publicAnswers)
    for (const l of ["en", "ar"] as const)
      assert.equal(
        searchAnswers(a.question[l])[0]?.path,
        a.path,
        a.question[l],
      );
  for (const q of ["oud grades", "oudh grade", "درجات العود", "دَرَجات العُود"])
    assert.equal(searchAnswers(q)[0]?.path, "/research/reading-oud-grades");
  for (const q of ["دهن العود", "what is dehn al oud"])
    assert.equal(searchAnswers(q)[0]?.path, "/answers#what-is-dehnal-oud");
  for (const q of [
    "",
    "oud",
    "SKU oud grades",
    "ASQ-AM-ZY-12G",
    "overhead projector",
  ])
    assert.deepEqual(searchAnswers(q), []);
});

test("English and Arabic guidance feeds match and cite public HTML", () => {
  const base = "https://www.arabiansouq.online";
  const en = answerFeed(base, "en"),
    ar = answerFeed(base, "ar");
  assert.ok(en.items.length >= 198);
  assert.equal(ar.items.length, en.items.length);
  en.items.forEach((entry, i) => {
    assert.equal(entry.alternate, ar.items[i].url);
    assert.equal(entry.url, ar.items[i].alternate);
    assert.ok(entry.url.startsWith(base + "/en/"));
    assert.match(ar.items[i].answer, /\p{Script=Arabic}/u);
    assert.ok(entry.references.every((s) => s.startsWith("https://")));
  });
});

test("the guidance feed stays closed on preview and rejects unknown locales", async () => {
  for (const locale of ["en", "ar", "fr"]) {
    const r = await GET(
      new Request("https://example.org/feeds/answers/" + locale),
      { params: Promise.resolve({ locale }) },
    );
    assert.equal(r.status, 404);
    assert.equal(r.headers.get("x-robots-tag"), "noindex");
  }
});

test("shopping phrases return the right subject even when the visitor uses a different wording", () => {
  for (const [q, path] of [
    ["how much oud should I buy", "/research/oud-packs-12g-60g-250g"],
    ["شو الفرق بين العود والبخور", "/research/oud-chips-vs-bakhoor"],
    ["مقاس الخاتم", "/answers#ring-sizing-as-a-gift"],
    [
      "hotel reception",
      "/ramadan-gifts/guidebook/abu-dhabi#sending-a-ramadan-gift-to-someone-staying-at-a-hotel",
    ],
  ])
    assert.equal(searchAnswers(q)[0]?.path, path);
});
test("category searches lead with a direct bilingual answer, never an unrelated grading question", () => {
  for (const [query, slug] of [
    ["oud oil", "what-is-dehnal-oud"],
    ["زيت العود", "what-is-dehnal-oud"],
    ["abaya", "abaya-fit-and-length-guide"],
    ["عبايات", "abaya-fit-and-length-guide"],
    ["perfume", "how-to-read-fragrance-notes"],
    ["بخور", "bakhoor"],
  ]) {
    assert.ok(searchAnswers(query)[0]?.path.endsWith(slug), query);
  }
  assert.ok(
    publicAnswers.every((a) =>
      a.sources.every((s) => !s.endsWith("/social-responsibility")),
    ),
  );
});

test("direct shopping queries preserve only the recognised category in a bilingual enquiry", () => {
  for (const [phrase, expected] of [
    ["oud oil", "dehn-al-oud"],
    ["دهن العود", "dehn-al-oud"],
    ["عطر", "perfume"],
    ["perfume", "perfume"],
    ["عباية", "abaya"],
    ["abaya", "abaya"],
    ["بخور", "bakhoor"],
    ["bakhoor", "bakhoor"],
    ["oud wood", "oud"],
    ["attar", "attar"],
  ] as const) {
    const interest = categoryEnquiryInterest(phrase);
    assert.equal(interest, expected);
    const path = giftSearchAdvice([], { interests: [interest] }).path;
    assert.ok(path);
    const url = new URL(path, "https://example.org");
    assert.equal(url.searchParams.get("interest"), expected);
    assert.equal(url.searchParams.has("q"), false);
    for (const locale of ["ar", "en"] as const)
      assert.ok(
        searchGiftBrief(locale, Object.fromEntries(url.searchParams)).message,
      );
  }
  assert.equal(
    categoryEnquiryInterest("perfume for someone in London"),
    undefined,
  );
});
