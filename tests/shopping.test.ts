import test from "node:test";
import assert from "node:assert/strict";
import {
  briefText,
  briefs,
  cities,
  sets,
  ceilings,
  plannedTotal,
} from "../src/lib/shopping";
import { browseOptions, browseQuery, languageSearch } from "../src/lib/browse";
import { budgets, budgetPath, canListBudget } from "../src/lib/budget-pages";
import { giftEditorialPaths, getGiftGuide } from "../src/lib/gift-guides";
import { readPublicBrowsePage } from "../src/lib/catalogue-page";
test("all supported price limits are strict, distinct and have one destination", () => {
  for (const n of ceilings) {
    assert.equal(
      browseQuery(browseOptions({ budget: "under" + n })),
      "price:<" + n,
    );
    assert.equal(
      Number(giftEditorialPaths.includes(budgetPath(n))) +
        budgets.filter(([v]) => v === n).length,
      1,
    );
  }
  assert.equal(browseOptions({ budget: "under100 OR 1" }).budget, "all");
});
test("budget landing pages require three distinct genuine products", () => {
  const rows = ["a", "b", "c"].map((id) => ({ id, sample: false }));
  assert.ok(canListBudget(rows));
  assert.ok(
    !canListBudget([rows[0], rows[0], rows[1], { ...rows[2], sample: true }]),
  );
});
test("shopping budgets exclude unavailable variants and samples at the database boundary", async () => {
  await readPublicBrowsePage("ar", browseOptions({ budget: "under200" }), {
    indexable: async () => true,
    readPage: async (q) => {
      assert.equal(q.availableOnly, true);
      assert.equal(q.includeSamples, false);
      assert.equal(q.query, "price:<200");
      return {
        products: [],
        pageInfo: { hasNextPage: false, endCursor: null },
      };
    },
  });
});
test("city and proposal links generate bounded bilingual editable messages", () => {
  assert.equal(new Set(cities.map((c) => c[0])).size, 8);
  for (const locale of ["ar", "en"] as const) {
    for (const [city, en, ar] of cities)
      assert.ok(
        briefText(locale, "personal", { city }).includes(
          locale === "ar" ? ar : en,
        ),
      );
    for (const [kind, entries] of [
      ["business", briefs],
      ["box", sets],
    ] as const)
      for (const [idea, , , en, ar] of entries)
        assert.equal(
          briefText(locale, kind, { idea }),
          locale === "ar" ? ar : en,
        );
  }
  assert.equal(
    briefText("en", "box", { idea: "<script>", city: ["dubai"], limit: "10" }),
    "",
  );
  assert.equal(
    languageSearch(
      "?topic=gift-advice&city=dubai&email=private&limit=200",
      "contact",
    ),
    "?topic=gift-advice&city=dubai&limit=200",
  );
});
test("corporate planning uses fils and rejects invalid amounts", () => {
  assert.equal(plannedTotal("3", "0.10"), 0.3);
  assert.equal(plannedTotal("120", "199.95"), 23994);
  for (const [n, p] of [
    ["0", "1"],
    ["1", "0.001"],
    ["", "2"],
    ["1", "-2"],
    ["3.5", "70"],
  ])
    assert.equal(plannedTotal(n, p), null);
});
test("homepage recipient and occasion links resolve", () => {
  for (const slug of [
    "for-mother",
    "for-father",
    "for-sister",
    "for-wife",
    "for-husband",
    "for-family",
    "birthday",
    "graduation",
  ])
    assert.ok(getGiftGuide(slug));
});
import { readCoverage } from "../src/lib/destination-coverage";
test("only current, approved bilingual city terms can be published", () => {
  const entry = {
    approved: true,
    until: "2027-02-28",
    en: "Area details",
    ar: "تفاصيل المنطقة",
  };
  const json = JSON.stringify({
    dubai: entry,
    "abu-dhabi": { ...entry, approved: false },
    sharjah: { ...entry, ar: "" },
    unknown: entry,
  });
  assert.deepEqual([...readCoverage(json, "2027-02-28").keys()], ["dubai"]);
  assert.equal(readCoverage(json, "2027-03-01").size, 0);
  assert.equal(readCoverage("{", "2027-01-01").size, 0);
});
import { shoppingMatches } from "../src/lib/gift-search";
test("search recognises Arabic and English destination and budget phrases", () => {
  const hit = shoppingMatches("هدية لأمي في أبو ظبي بأقل من ٣٠٠ درهم");
  assert.equal(hit.city?.[0], "abu-dhabi");
  assert.equal(hit.limit, 300);
  assert.equal(shoppingMatches("Dubai gifts under AED 1,000").limit, 1000);
  assert.equal(shoppingMatches("gifts under USD 100").limit, undefined);
});
import { uaeDate } from "../src/lib/destination-coverage";
test("a malformed city expiry cannot remove other cities at UAE midnight", () => {
  const approval = {
    approved: true,
    en: "Coverage",
    ar: "تغطية",
    until: "2027-03-01",
  };
  const raw = JSON.stringify({
    "abu-dhabi": { ...approval, until: "2099-99-99" },
    dubai: approval,
    sharjah: { ...approval, until: "2027-02-29" },
  });
  assert.equal(uaeDate(Date.parse("2027-02-28T20:00:00Z")), "2027-03-01");
  assert.deepEqual([...readCoverage(raw, "2027-02-28").keys()], ["dubai"]);
  assert.equal(readCoverage(raw, "2027-03-02").size, 0);
});
import { cityGuidance } from "../src/lib/city-guidance";
test("each UAE destination answers a distinct question in both languages", () => {
  for (const locale of ["ar", "en"] as const) {
    const entries = cities.map(([slug]) => cityGuidance[slug][locale]);
    assert.equal(new Set(entries.map(([q]) => q)).size, cities.length);
    for (const [question, answer] of entries) {
      assert.ok(question.endsWith(locale === "ar" ? "؟" : "?"));
      assert.match(answer, locale === "ar" ? /\p{Script=Arabic}/u : /[a-z]/);
    }
  }
});
