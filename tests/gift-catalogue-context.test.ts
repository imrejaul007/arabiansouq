import assert from "node:assert/strict";
import test from "node:test";
import {
  browseCanonicalPath,
  scopedBrowseHref,
  browseGiftContext,
  browseHref,
  browseOptions,
  browseQuery,
  catalogueGiftEnquiryPath,
  editedBrowseOptions,
  isIndexableBrowse,
  languageSearch,
  type BrowseOptions,
} from "../src/lib/browse";
import {
  giftSearchAdvice,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import { giftGuides } from "../src/lib/gift-guides";
import {
  searchGiftGuides,
  searchGiftProductInterests,
  shoppingMatches,
} from "../src/lib/gift-search";
import { localeNavigationHref } from "../src/lib/locale-navigation";
import researchLinks from "../src/lib/content/gift-research-links.json";

const url = (path: string) => new URL(path, "https://example.test");
const fields = (params: URLSearchParams) => Object.fromEntries(params);
const optionsFrom = (href: string) =>
  browseOptions(fields(url(href).searchParams));

test("a bilingual search keeps its real addressee and alternatives through catalogue sort, paging, locale switch and advice", () => {
  for (const [locale, q, budget, key, amount] of [
    [
      "en",
      "birthday gift for my grandmother in Dubai: an abaya or a jalabiya under AED 85",
      "under85",
      "maxAed",
      "85",
    ],
    [
      "ar",
      "هدية عيد ميلاد لجدتي في دبي عباية أو جلابية حتى ١٠٠ درهم",
      "upto100",
      "budgetAed",
      "100",
    ],
  ] as const) {
    const b = shoppingMatches(q);
    const interests = searchGiftProductInterests(q);
    const advice = giftSearchAdvice(searchGiftGuides(q), {
      ...b,
      city: b.city?.[0],
      queryText: q,
      interests,
    });
    const href = advice.catalogueHref("/" + locale + "/shop", "abaya");
    const target = url(href);
    assert.deepEqual(fields(target.searchParams), {
      type: "abaya",
      budget,
      for: "for-grandparents",
      member: "grandmother",
      city: "dubai",
      occasion: "birthday",
      interest: "abaya,jalabiya",
    });
    const opts = optionsFrom(href);
    assert.equal(
      browseQuery(opts),
      budget === "under85" ? "price:<85" : "price:<=100",
    );
    assert.equal(isIndexableBrowse(opts), false);
    assert.deepEqual(
      fields(url(browseCanonicalPath("/shop", opts)).searchParams),
      { type: "abaya", budget },
    );
    const sorted = browseHref(
      target.pathname,
      editedBrowseOptions(opts, { ...opts, sort: "low" }),
      "opaque-cursor",
    );
    const other = locale === "en" ? "ar" : "en";
    const switched = localeNavigationHref(
      target.pathname,
      other,
      url(sorted).search,
    );
    assert.equal(url(switched).pathname, `/${other}/shop`);
    assert.equal(url(switched).searchParams.has("after"), false);
    const after = optionsFrom(switched);
    assert.deepEqual(after.gift, opts.gift);
    const contact = url(catalogueGiftEnquiryPath(after));
    const form = fields(
      new URLSearchParams(languageSearch(contact.search, "contact")),
    );
    assert.deepEqual(form, {
      topic: "gift-advice",
      for: "for-grandparents",
      member: "grandmother",
      occasion: "birthday",
      city: "dubai",
      interest: "abaya,jalabiya",
      [key]: amount,
    });
    assert.equal(contact.hash, "#gift-enquiry");
    for (const language of ["en", "ar"] as const) {
      const { guide, message } = searchGiftBrief(language, form);
      assert.equal(guide?.slug, "for-grandparents");
      for (const term of language === "en"
        ? ["grandmother", "Birthday", "Dubai", "Abayas", "Jalabiyas", amount]
        : ["للجدّة", "عيد الميلاد", "دبي", "عبايات", "جلابيات", amount])
        assert.ok(message.toLowerCase().includes(term.toLowerCase()), message);
      assert.equal(/under AED|أقل من/u.test(message), key === "maxAed");
    }
  }
});

test("edited price and product filters replace old choices without discarding the occasion or addressee", () => {
  const opt = browseOptions({
    type: "abaya",
    budget: "under100",
    for: "for-grandparents",
    member: "grandfather",
    occasion: "birthday",
    city: "dubai",
    interest: "abaya,jalabiya",
  });
  const enq = (o: BrowseOptions) =>
    fields(url(catalogueGiftEnquiryPath(o)).searchParams);
  assert.equal(
    enq(editedBrowseOptions(opt, { ...opt, budget: "upto85" })).budgetAed,
    "85",
  );
  assert.equal(
    enq(editedBrowseOptions(opt, { ...opt, budget: "250to500" })).range,
    "250to500",
  );
  const noCap = enq(editedBrowseOptions(opt, { ...opt, budget: "all" }));
  assert.ok(!noCap.maxAed && !noCap.limit && !noCap.budgetAed && !noCap.range);
  const other = enq(editedBrowseOptions(opt, { ...opt, type: "jalabiya" }));
  assert.equal(other.interest, "jalabiya");
  assert.equal(other.member, "grandfather");
  const cleared = enq(editedBrowseOptions(opt, { ...opt, type: undefined }));
  assert.ok(!cleared.interest);
  assert.equal(cleared.for, "for-grandparents");
  assert.equal(enq({ ...opt, type: "bakhoor" }).interest, "bakhoor");
  assert.equal(
    editedBrowseOptions(opt, { ...opt, q: "new search" }).gift,
    undefined,
  );
});

test("catalogue context admits known, correctly grouped values and keeps evidence questions on contact alone", () => {
  for (const g of giftGuides) {
    const ctx = browseGiftContext({ for: g.slug, occasion: g.slug });
    assert.equal(
      ctx?.for,
      ["family", "people"].includes(g.group) ? g.slug : undefined,
      g.slug,
    );
    assert.equal(
      ctx?.occasion,
      g.group === "occasion" ? g.slug : undefined,
      g.slug,
    );
  }
  assert.equal(
    languageSearch("?type=abaya&budget=under85&budget=upto500", "browse"),
    "?type=abaya",
  );
  assert.equal(
    languageSearch("?type=abaya&budget=ask%20my%20friend", "browse"),
    "?type=abaya",
  );
  const evidence = Object.entries(researchLinks).find(
    ([, entry]) => entry.itemEvidence,
  )![0];
  const dirty = new URLSearchParams({
    for: "for-family",
    member: "grandmother",
    occasion: "for-sister",
    city: "fake",
    interest: "abaya,wrong",
    question: evidence,
    email: "private",
    message: "typed text",
    maxAed: "500",
    range: "over500",
  });
  const query = new URLSearchParams(languageSearch(dirty.toString(), "browse"));
  assert.deepEqual(fields(query), { for: "for-family" });
  assert.deepEqual(
    browseGiftContext(
      new URLSearchParams(
        "for=for-sister&for=for-mother&occasion=retirement&city=dubai&city=sharjah",
      ),
    ),
    { occasion: "retirement" },
  );
  for (const source of [
    "?for=not-a-person&occasion=not-an-occasion",
    "?for=birthday&occasion=for-sister",
  ])
    assert.equal(languageSearch(source, "browse"), "");
  for (const [params, expect] of [
    ["topic=gift-advice&question=" + evidence, evidence],
    ["question=" + evidence, null],
    ["topic=gift-advice&question=unknown", null],
    ["topic=gift-advice&question=" + evidence + "&question=" + evidence, null],
  ] as const)
    assert.equal(
      new URLSearchParams(languageSearch(params, "contact")).get("question"),
      expect,
    );
});

test("native filter submission keeps only the preferences consistent with the new controls", () => {
  const source = {
    apply: "filters",
    initialType: "abaya",
    initialCategory: "all",
    for: "for-grandparents",
    member: "grandmother",
    interest: "abaya,jalabiya",
    city: "dubai",
    after: "obsolete",
    type: "abaya",
    category: "all",
    budget: "upto85",
    sort: "high",
  };
  const unchanged = browseOptions(source);
  assert.equal(unchanged.after, undefined);
  assert.equal(unchanged.gift?.interest, "abaya,jalabiya");
  const edit = { ...source, type: "jalabiya", budget: "under50" };
  assert.deepEqual(
    fields(url(catalogueGiftEnquiryPath(browseOptions(edit))).searchParams),
    {
      topic: "gift-advice",
      for: "for-grandparents",
      member: "grandmother",
      city: "dubai",
      interest: "jalabiya",
      maxAed: "50",
    },
  );
  const nextLanguage = new URLSearchParams(
    languageSearch(new URLSearchParams(edit).toString(), "browse"),
  );
  assert.equal(nextLanguage.get("type"), "jalabiya");
  for (const key of [
    "apply",
    "initialType",
    "initialCategory",
    "after",
    "interest",
  ])
    assert.equal(nextLanguage.has(key), false, key);
  assert.equal(
    browseOptions({ ...source, type: "abaya", category: "oud" }).type,
    undefined,
  );
  assert.equal(
    browseOptions({ ...source, q: "a different search" }).gift,
    undefined,
  );
});

test("native brand and category filter URLs keep the fixed path and preferences without replaying the form", () => {
  for (const [path, fixed] of [
    ["/en/collections/fashion", { category: "fashion" }],
    ["/ar/brands/al-mutalib", { brand: "al-mutalib" }],
  ] as const) {
    const opt = browseOptions(
      {
        apply: "filters",
        initialType: "abaya",
        initialCategory: "category" in fixed ? "fashion" : "all",
        category: "category" in fixed ? "oud" : "fashion",
        brand: "brand" in fixed ? "wrong-house" : "all",
        type: "jalabiya",
        budget: "under50",
        for: "for-sister",
        interest: "abaya,jalabiya",
        sort: "low",
        after: "old",
      },
      fixed,
    );
    const destination = url(scopedBrowseHref(path, opt, fixed));
    assert.equal(destination.pathname, path);
    const q = destination.searchParams;
    assert.equal(q.get("for"), "for-sister");
    assert.equal(q.get("type"), "jalabiya");
    assert.equal(q.get("sort"), "low");
    assert.equal(q.get("budget"), "under50");
    for (const key of [
      "apply",
      "initialType",
      "initialCategory",
      "interest",
      "after",
      Object.keys(fixed)[0],
    ])
      assert.equal(q.has(key), false, key);
    assert.equal(browseOptions(fields(q), fixed).category, opt.category);
    assert.equal(browseOptions(fields(q), fixed).brand, opt.brand);
  }
});
