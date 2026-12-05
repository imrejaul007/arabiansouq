import assert from "node:assert/strict";
import test from "node:test";
import { getGiftGuide } from "../src/lib/gift-guides";
import {
  giftSearchEnquiryPath,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import { shoppingMatches } from "../src/lib/gift-search";
import { languageSearch } from "../src/lib/browse";
test("a recipient, occasion, city and AED ceiling survive the journey into an editable request in either language", () => {
  const sister = getGiftGuide("for-sister")!,
    birthday = getGiftGuide("birthday")!;
  const path = giftSearchEnquiryPath([sister, birthday], {
    city: "dubai",
    limit: 50,
    requestedLimit: 50,
  })!;
  const url = new URL(path, "https://example.test");
  assert.equal(url.hash, "#gift-enquiry");
  for (const locale of ["en", "ar"] as const) {
    const params = Object.fromEntries(
      new URLSearchParams(languageSearch(url.search, "contact")),
    );
    const { guide, message } = searchGiftBrief(locale, params);
    assert.equal(guide?.slug, "for-sister");
    for (const part of [
      sister.label[locale],
      birthday.label[locale],
      locale === "en" ? "Dubai" : "دبي",
      "50",
    ])
      assert.ok(message.includes(part), part);
  }
  assert.equal(giftSearchEnquiryPath([sister]), undefined);
});
test("invalid categories, dates and personal free text are never copied from a query into a search enquiry", () => {
  const { guide, message } = searchGiftBrief("en", {
    for: "birthday",
    occasion: "for-sister",
    city: "unknown",
    limit: "1200",
    q: "private",
    email: "private@example.com",
  });
  assert.equal(guide, undefined);
  assert.equal(message, "");
  assert.equal(
    languageSearch(
      "?topic=gift-advice&for=private%40example.com&occasion=not%20a%20slug&q=testing",
      "contact",
    ),
    "?topic=gift-advice",
  );
});

test("a custom AED ceiling is quoted precisely without linking a wider catalogue range", () => {
  const url = new URL(
    giftSearchEnquiryPath([], { requestedLimit: 75 })!,
    "https://example.test",
  );
  const mapped = Object.fromEntries(
    new URLSearchParams(languageSearch(url.search, "contact")),
  );
  assert.deepEqual(mapped, { topic: "gift-advice", maxAed: "75" });
  assert.equal(
    searchGiftBrief("en", mapped).message,
    "My budget is under AED 75",
  );
  assert.match(searchGiftBrief("ar", mapped).message, /75 درهم/);
  for (const cap of ["0", "075", "12.50", "1e3", "-1", "1000000", ["75"]]) {
    assert.equal(searchGiftBrief("en", { maxAed: cap }).message, "");
  }
});

test("an inclusive budget is passed to the merchant as the shopper's stated budget", () => {
  const path = giftSearchEnquiryPath([getGiftGuide("for-sister")!], {
    limit: 100,
  });
  const params = new URL(path!, "https://example.test").searchParams;
  assert.equal(params.get("budgetAed"), "100");
  const message = searchGiftBrief("en", Object.fromEntries(params)).message;
  assert.ok(
    message.includes("My gift budget is AED 100") && !message.includes("under"),
  );
});

test("custom strict and inclusive AED budgets survive in standalone and recipient searches", () => {
  const sister = getGiftGuide("for-sister")!;
  for (const [q, standalone, key, amount] of [
    ["under AED 43", true, "maxAed", "43"],
    ["حتى ٨٥ درهم", true, "budgetAed", "85"],
    ["gift for my sister up to AED 85", false, "budgetAed", "85"],
    ["perfume under AED 43", false, "maxAed", "43"],
  ] as const) {
    const b = shoppingMatches(q);
    assert.equal(b.budgetOnly, standalone);
    const path = giftSearchEnquiryPath(q.includes("sister") ? [sister] : [], {
      limit: b.limit,
      requestedLimit: b.requestedLimit,
      statedBudget: b.statedBudget,
    });
    const params = new URL(path!, "https://example.test").searchParams;
    assert.equal(params.get(key), amount, q);
    assert.ok(
      searchGiftBrief("ar", Object.fromEntries(params)).message.includes(
        amount,
      ),
    );
  }
  const foreign = shoppingMatches("gift for my sister up to USD 85");
  assert.equal(
    giftSearchEnquiryPath([sister], {
      limit: foreign.limit,
      requestedLimit: foreign.requestedLimit,
      statedBudget: foreign.statedBudget,
    }),
    undefined,
  );
});

test("an individual relative stays with the right guide through contact, language switch and merchant brief", () => {
  for (const [slug, queryText, member, en, ar] of [
    [
      "for-grandparents",
      "a gift for grandma",
      "grandmother",
      "a grandmother",
      "للجدّة",
    ],
    [
      "for-grandparents",
      "a gift for grandfather",
      "grandfather",
      "a grandfather",
      "للجدّ",
    ],
    [
      "for-in-laws",
      "gift for mother-in-law",
      "mother-in-law",
      "a mother-in-law",
      "لوالدة",
    ],
    [
      "for-in-laws",
      "gift for father-in-law",
      "father-in-law",
      "a father-in-law",
      "لوالد ",
    ],
  ]) {
    const guide = getGiftGuide(slug)!;
    const url = new URL(
      giftSearchEnquiryPath([guide], { queryText })!,
      "https://example.test",
    );
    const switched = new URLSearchParams(languageSearch(url.search, "contact"));
    assert.equal(switched.get("for"), slug);
    assert.equal(switched.get("member"), member);
    assert.equal(url.hash, "#gift-enquiry");
    assert.equal(switched.has("q"), false);
    for (const [locale, wording] of [
      ["en", en],
      ["ar", ar],
    ] as const) {
      const brief = searchGiftBrief(locale, Object.fromEntries(switched));
      assert.equal(brief.guide?.slug, slug);
      assert.ok(brief.message.includes(wording), brief.message);
    }
  }
  for (const member of ["grandfather", "private@example.com", "constructor"]) {
    const params = { topic: "gift-advice", for: "for-in-laws", member };
    assert.equal(
      new URLSearchParams(
        languageSearch(new URLSearchParams(params).toString(), "contact"),
      ).has("member"),
      false,
    );
    assert.equal(
      searchGiftBrief("en", params).message,
      searchGiftBrief("en", { ...params, member: undefined }).message,
    );
  }
});
