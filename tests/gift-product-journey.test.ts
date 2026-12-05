import test from "node:test";
import assert from "node:assert/strict";
import {
  browseHref,
  browseOptions,
  browsePriceCeiling,
  browseQuery,
  catalogueGiftEnquiryPath,
  isIndexableBrowse,
  languageSearch,
} from "../src/lib/browse";
import { guideProductTypes } from "../src/lib/content/gift-guide-types";
import {
  giftEditorialPaths,
  getGiftGuide,
  giftGuidePath,
} from "../src/lib/gift-guides";
import {
  giftProductInterests,
  parseProductInterests,
} from "../src/lib/gift-product-interests";
import {
  giftSearchEnquiryPath,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import {
  searchGiftGuides,
  searchGiftProductInterests,
  shoppingMatches,
} from "../src/lib/gift-search";

const url = (path: string) => new URL(path, "https://example.test");
function enquiry(query: string) {
  const { city, limit, requestedLimit, statedBudget } = shoppingMatches(query);
  return url(
    giftSearchEnquiryPath(searchGiftGuides(query, 3), {
      city: city?.[0],
      limit,
      requestedLimit,
      statedBudget,
      queryText: query,
      interests: searchGiftProductInterests(query),
    })!,
  );
}
function switched(search: string, context: "contact" | "browse" = "contact") {
  return Object.fromEntries(
    new URLSearchParams(languageSearch(search, context)),
  );
}

test("a gift enquiry in either language carries the chosen item, addressee, occasion, city and exact budget", () => {
  for (const [query, key] of [
    ["birthday abaya gift for my sister in Dubai under AED 85", "maxAed"],
    ["هدية عيد ميلاد لأختي عباية في دبي حتى ٨٥ درهم", "budgetAed"],
  ] as const) {
    const link = enquiry(query);
    const fields = switched(link.search);
    assert.deepEqual(fields, {
      topic: "gift-advice",
      for: "for-sister",
      occasion: "birthday",
      city: "dubai",
      interest: "abaya",
      [key]: "85",
    });
    assert.equal(link.hash, "#gift-enquiry");
    for (const locale of ["en", "ar"] as const) {
      const { guide, message } = searchGiftBrief(locale, fields);
      assert.equal(guide?.slug, "for-sister");
      for (const label of [
        giftProductInterests.abaya[locale],
        getGiftGuide("birthday")!.label[locale],
        getGiftGuide("for-sister")!.label[locale],
        locale === "en" ? "Dubai" : "دبي",
        "85",
      ])
        assert.ok(message.includes(label), message);
      assert.equal(/under AED|أقل من/u.test(message), key === "maxAed");
    }
  }
});

test("product-only enquiries use the most precise available topic and keep multiple candidates", () => {
  for (const [query, interests, slug] of [
    ["a jalabiya as a gift", "jalabiya", "choosing-a-jalabiya-as-a-gift"],
    ["oud wood as a gift", "oud", "for-oud-lovers"],
    ["an abaya or a jalabiya as a gift", "abaya,jalabiya", undefined],
    ["attar or perfume as a gift", "attar,perfume", "for-perfume-lovers"],
  ] as const) {
    const fields = switched(enquiry(query).search);
    assert.deepEqual(fields, { topic: "gift-advice", interest: interests });
    for (const locale of ["en", "ar"] as const) {
      const brief = searchGiftBrief(locale, fields);
      assert.equal(brief.guide?.slug, slug);
      for (const key of parseProductInterests(interests))
        assert.ok(brief.message.includes(giftProductInterests[key][locale]));
    }
  }
  assert.deepEqual(parseProductInterests("abaya,bakhoor,abaya"), [
    "abaya",
    "bakhoor",
  ]);
  for (const value of [
    "toString",
    ["abaya"],
    "abaya,flower",
    "abaya,,bakhoor",
    "a".repeat(101),
  ])
    assert.deepEqual(parseProductInterests(value), []);
  for (const recipient of [
    "for-a-newborn",
    "for-a-child",
    "becoming-an-older-sibling",
  ])
    assert.deepEqual(parseProductInterests("bakhoor", recipient), []);
  assert.deepEqual(
    switched("?topic=gift-advice&interest=abaya&interest=bakhoor&q=private"),
    { topic: "gift-advice" },
  );
});

test("typed browse pagination, language switches and merchant handoff retain the same product and price boundaries", () => {
  for (const [budget, predicate, parameter, value] of [
    ["under85", "price:<85", "maxAed", "85"],
    ["upto85", "price:<=85", "budgetAed", "85"],
    ["250to500", "price:>=250 AND price:<=500", "range", "250to500"],
    ["over500", "price:>500", "range", "over500"],
  ]) {
    const opt = browseOptions({
      type: "bakhoor",
      budget,
      sort: "low",
      after: "old",
    });
    assert.equal(isIndexableBrowse(opt), false);
    assert.equal(browseQuery(opt), predicate);
    assert.equal(
      url(browseHref("/en/shop", opt)).searchParams.has("after"),
      false,
    );
    const next = url(browseHref("/en/shop", opt, "new"));
    assert.equal(next.searchParams.get("after"), "new");
    assert.deepEqual(switched(next.search, "browse"), {
      type: "bakhoor",
      budget,
      sort: "low",
    });
    const fields = switched(url(catalogueGiftEnquiryPath(opt)).search);
    assert.deepEqual(fields, {
      topic: "gift-advice",
      interest: "bakhoor",
      [parameter]: value,
    });
    for (const locale of ["ar", "en"] as const)
      assert.ok(
        searchGiftBrief(locale, fields).message.includes(
          value === "over500" ? "500" : value === "250to500" ? "250" : value,
        ),
      );
  }
  for (const type of ["tasbih", "gift-set"] as const) {
    const fields = switched(
      url(catalogueGiftEnquiryPath(browseOptions({ type }))).search,
    );
    const brief = searchGiftBrief("en", fields);
    assert.equal(brief.guide?.slug, giftProductInterests[type].guide);
    assert.match(brief.message, /Tasbih|Gift sets/);
    assert.deepEqual(searchGiftBrief("en", { type }), brief);
  }
  assert.deepEqual(browsePriceCeiling("under1"), {
    amount: 1,
    inclusive: false,
  });
  assert.deepEqual(browsePriceCeiling("upto999999"), {
    amount: 999999,
    inclusive: true,
  });
  for (const budget of [
    "upto0",
    "under085",
    "under85.00",
    "over100",
    "under1000000",
    "under1e2",
  ])
    assert.equal(browseOptions({ budget, type: "unknown" }).budget, "all");
  assert.equal(browseOptions({ type: "perfume" }).type, undefined);
});

test("all four editorial decisions link to one matching inventory type, live related guides and primary sources", () => {
  for (const type of ["abaya", "jalabiya", "bakhoor", "dehn-al-oud"] as const) {
    const guide = getGiftGuide(giftProductInterests[type].guide)!;
    assert.ok(giftEditorialPaths.includes(giftGuidePath(guide.slug)));
    assert.deepEqual(guideProductTypes(guide), [type]);
    assert.ok(
      guide.choices.length >= 2 &&
        guide.scenarios.length >= 2 &&
        guide.questions.length >= 3,
    );
    assert.ok(
      guide.related.length > 1 &&
        guide.related.every((related) => getGiftGuide(related)),
    );
    assert.ok(
      guide.sources &&
        guide.sources.length >= 2 &&
        guide.sources.every((s) => url(s.url.en).protocol === "https:"),
    );
  }
});
