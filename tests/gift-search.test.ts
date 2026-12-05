import assert from "node:assert/strict";
import test from "node:test";
import { giftGuides } from "../src/lib/gift-guides";
import {
  giftSearchDestination,
  searchGiftGuides,
  shoppingMatches,
} from "../src/lib/gift-search";

const slugs = (query: string, limit?: number) =>
  searchGiftGuides(query, limit).map((guide) => guide.slug);

test("each published guide resolves from its exact English or Arabic title, label and canonical slug", () => {
  for (const guide of giftGuides) {
    for (const query of [
      guide.slug,
      guide.title.en,
      guide.title.ar,
      guide.label.en,
      guide.label.ar,
    ]) {
      assert.equal(slugs(query)[0], guide.slug, query);
    }
  }
});

test("recipient, occasion and constraint can all contribute distinct answers", () => {
  assert.deepEqual(
    slugs("What's a birthday gift for my sister under AED 250?"),
    ["for-sister", "under-250-aed", "birthday"],
  );
  assert.deepEqual(slugs("ما أعرف مقاس أختي، شو أهديها للعيد؟"), [
    "for-sister",
    "without-knowing-their-size",
    "eid",
  ]);
  assert.deepEqual(slugs("Eid gift for أختي", 2), ["for-sister", "eid"]);
  assert.deepEqual(
    slugs("I need a graduation gift for my sister who has everything", 1),
    ["for-sister"],
  );
});

test("Gulf Arabic inflections, Arabic numerals, combining marks and English misspellings are supported", () => {
  const cases: [string, string][] = [
    ["هَدِيَّة لِأُخْتِي", "for-sister"],
    ["ابي هديه حق اخواني", "for-siblings"],
    ["هدية لزوجة أخي", "for-sister-in-law"],
    ["وش أهديه لأخوي؟", "for-brother"],
    ["هدايا لإخوتي", "for-siblings"],
    ["هدايا للعائلة", "for-family"],
    ["ماذا نهديهم بمناسبة التقاعد؟", "retirement"],
    ["بأقل من ٢٥٠ درهم أبغى هدية", "under-250-aed"],
    ["هدية أقل من ۲۵۰ درهم", "under-250-aed"],
    ["first-paycheque present", "first-salary"],
    ["gift for my neice", "for-niece"],
    ["gift for a sibiling", "for-siblings"],
    ["a sitser gift", "for-sister"],
    ["brithday present", "birthday"],
  ];
  for (const [query, expected] of cases)
    assert.equal(slugs(query)[0], expected, query);
});

test("long kinship expressions and the giver's name do not leak unrelated recipient pages", () => {
  const cases: [string, string][] = [
    ["gift for my sister-in-law", "for-sister-in-law"],
    ["gift for my husband's sister", "for-sister-in-law"],
    ["هدية لأخت زوجي", "for-sister-in-law"],
    ["هدية لزوج أختي", "for-brother-in-law"],
    ["هديه لبنت اخوي", "for-niece"],
    ["هديه لولد اختي", "for-nephew"],
    ["ماذا أهدي بنت خالتي؟", "for-cousin"],
    ["هدية لأم زوجي", "for-in-laws"],
    ["gifts for my daughter-in-law", "for-in-laws"],
    ["gift for my son in law", "for-in-laws"],
    ["gifts for mum and dad", "for-parents"],
    ["هدية لأمي وأبوي", "for-parents"],
    ["a present for my sister from my brother", "for-sister"],
    ["gift for my brother and my sister", "for-siblings"],
    ["new mum gift", "for-new-mother"],
    ["عيد ميلاد", "birthday"],
    ["أبي هدية لأختي", "for-sister"],
    ["هدية لأبي", "for-father"],
  ];
  for (const [query, expected] of cases)
    assert.deepEqual(slugs(query), [expected], query);
});

test("fragrance preferences and the AED ceiling match the scope of the actual guides", () => {
  const perfume = "for-someone-who-doesnt-wear-perfume";
  assert.ok(slugs("A fragrance-free birthday gift").includes(perfume));
  assert.ok(slugs("non perfume gift for a sister").includes(perfume));
  assert.ok(slugs("أبغى هدية لزميلتي ما تحب العطور").includes(perfume));
  assert.deepEqual(slugs("a smoke-free gift for an oud lover"), [
    "for-oud-lovers",
  ]);
  assert.deepEqual(slugs("smoke-free gift"), []);
  for (const query of [
    "gifts under AED 100",
    "under 250 USD gift",
    "present under $250",
    "هدايا أقل من 250 ريال",
    "gifts under 2500",
    "هدية بمئة درهم",
  ]) {
    assert.ok(!slugs(query).includes("under-250-aed"), query);
  }
});

test("personal fragrance and jewellery interests resolve without hijacking product or exclusion searches", () => {
  const perfume = "for-perfume-lovers";
  const jewellery = "for-jewellery-lovers";
  const noPerfume = "for-someone-who-doesnt-wear-perfume";
  for (const [query, expected] of [
    [
      "What should I get a perfume lover who already owns many bottles?",
      perfume,
    ],
    ["A gift for someone who likes wearing perfume", perfume],
    ["A scented gift for someone who likes fragrance", perfume],
    ["أبي هدية لشخص يحب العطور وما أعرف عطره المفضل", perfume],
    ["هدية لمحبي العطور", perfume],
    ["Gift for a jewellery lover without knowing her ring size", jewellery],
    ["Birthday gift for a jewelry lover", jewellery],
    ["هدايا لمحبي المجوهرات", jewellery],
    ["شو أهدي وحدة تحب الحلي وما أعرف مقاس خاتمها؟", jewellery],
    ["She's not a perfume lover, any gift ideas?", noPerfume],
    ["هدية لشخص لا يحب العطور", noPerfume],
  ]) {
    assert.equal(slugs(query)[0], expected, query);
  }
  for (const query of [
    "gift for someone who isn't a perfume lover",
    "ابغى هدية لواحدة مو من محبي العطور",
    "gift for a perfume lover but not perfume",
    "a fragrance-free gift for a fragrance lover",
    "I want a gift other than fragrance for a fragrance lover",
    "هدية لواحدة تحب العطور بس أبغى شي غير العطر",
  ]) {
    assert.deepEqual(slugs(query), [noPerfume], query);
  }
  for (const query of [
    "a gift for someone who isn't a jewelry lover",
    "gift for a jewellery lover but not jewellery",
    "anything but jewelry as a gift for a jewelry lover",
    "ابغى هدية لواحدة مو من محبي المجوهرات",
    "هدية لمن تحب المجوهرات بس ابي شي غير المجوهرات",
  ]) {
    assert.deepEqual(slugs(query), [], query);
    assert.equal(giftSearchDestination(query), "/gifts", query);
  }
  assert.deepEqual(slugs("هدية لأختي ما تحب المجوهرات"), ["for-sister"]);
  assert.deepEqual(slugs("أختي ما تحب العطور، شو أهديها؟"), [
    "for-sister",
    noPerfume,
  ]);
  assert.deepEqual(slugs("a gift for an oud collector"), ["for-oud-lovers"]);
  for (const query of [
    "perfume discovery set",
    "silver hoop earrings",
    "أقراط ذهب",
    "عطر ورد",
  ]) {
    assert.deepEqual(slugs(query), [], query);
    assert.equal(giftSearchDestination(query), undefined, query);
  }
});

test("unmatched buying intents use the right directory and precise product queries retain catalogue search", () => {
  const destinations: [string, string][] = [
    ["gifts", "/gifts"],
    ["هدايا", "/gifts"],
    ["هدايا للأطفال", "/gifts"],
    ["هدية بمئة درهم", "/gifts"],
    ["gift for my neighbour", "/gifts"],
    ["هدايا نجاح", "/gifts"],
    ["Christmas gifts", "/gifts"],
    ["corporate gifts for Ramadan", "/corporate-gifting"],
    ["هدايا للشركات في رمضان", "/corporate-gifting"],
    ["gifts for employees", "/corporate-gifting"],
    ["iftar gifts", "/ramadan-gifts"],
    ["رمضان", "/ramadan-gifts"],
    ["افكار هدايا رمضانية", "/ramadan-gifts"],
    ["Ramadan gift for mum", "/ramadan-gifts"],
  ];
  for (const [query, expected] of destinations) {
    assert.equal(giftSearchDestination(query), expected, query);
    assert.equal(
      giftSearchDestination(query, slugs(query).length > 0),
      expected,
      query,
    );
  }
  const products = [
    "",
    "    ",
    "oud oil",
    "Indian oud wood 12g",
    "عطر عود هندي",
    "دهن العود",
    "عباية سوداء",
    "10 Stone jewellery",
    "mother of pearl necklace",
    "attar gift set",
    "gift card balance",
    "gift wrapping paper",
    "تغليف الهدايا",
    "عطر رجالي",
    "perfume for her",
    "wedding ring",
    "AS-FAMILY-205",
    "ramadan-family-deluxe-gift-set",
    "ابحث عن عطر",
  ];
  for (const query of products) {
    assert.deepEqual(slugs(query), [], query);
    assert.equal(giftSearchDestination(query), undefined, query);
  }
});

test("limit and input bounds are consistent for search and destinations", () => {
  for (const n of [0, -1, NaN, Infinity])
    assert.deepEqual(slugs("birthday gift", n), []);
  assert.deepEqual(slugs("gift for my sister for Eid", 1.9), ["for-sister"]);
  const query = "x".repeat(200) + " gift for my sister";
  assert.deepEqual(slugs(query), []);
  assert.equal(giftSearchDestination(query), undefined);
  const chatty =
    "I would like to buy something a little more personal this year and I have already settled the occasion: what is a nice gift for my sister?";
  assert.deepEqual(slugs(chatty), ["for-sister"]);
});

test("named calendar occasions resolve in both languages and preserve other product and holiday meanings", () => {
  const cases = [
    ["Mother’s Day gift for my mum in the UAE", "mothers-day"],
    ["متى عيد الأم في الإمارات؟", "mothers-day"],
    ["Father's Day gift for Dad", "fathers-day"],
    ["أفكار هدايا لعيد الأب", "fathers-day"],
    ["Valentine’s gift for my wife", "valentines-day"],
    ["شو أهدي زوجي في عيد الحب؟", "valentines-day"],
    ["gifts for my colleague on Emirati Women’s Day", "emirati-womens-day"],
    ["هدية ليوم المرأة الإماراتية", "emirati-womens-day"],
    ["Eid Al Etihad gift for a host", "uae-national-day"],
    ["هدايا اليوم الوطني الإماراتي", "uae-national-day"],
    ["Diwali gifts for neighbours", "diwali"],
    ["هدايا ديوالي", "diwali"],
    ["Xmas present for the whole family", "christmas"],
    ["هدية للعائلة لعيد الميلاد المجيد", "christmas"],
    ["office Secret Santa gift for my colleague", "secret-santa"],
    ["هدية سيكرت سانتا لزميلتي", "secret-santa"],
    ["هديه عيد ميلاد أمي", "for-mother"],
    ["عيد الفطر", "eid"],
    ["gift for my father", "for-father"],
  ];
  for (const [query, expected] of cases)
    assert.equal(slugs(query)[0], expected, query);
  for (const query of [
    "Christmas candle",
    "Mother’s Day perfume refill",
    "مبخرة ديوالي",
    "Saudi National Day gifts",
    "International Women's Day present",
  ]) {
    assert.equal(slugs(query).length, 0, query);
  }
});

test("supported AED ceilings match a single precise price guide in both languages", () => {
  const tests: [string, number][] = [
    ["gifts under AED50", 50],
    ["هدايا بأقل من ٥٠ د.إ.", 50],
    ["a gift for my sister with a budget of AED one hundred", 100],
    ["هدية بمئة درهم", 100],
    ["١٠٠ درهم أو أقل", 100],
    ["هدايا في حدود خمسمائة درهم", 500],
    ["Gifts under 500Dhs", 500],
    ["أقل من ۵۰۰ د.إ", 500],
    ["gifts under AED 250.00", 250],
  ];
  for (const [q, n] of tests) {
    assert.deepEqual(
      slugs(q).filter((slug) => slug.startsWith("under-")),
      [`under-${n}-aed`],
      q,
    );
    assert.equal(shoppingMatches(q).limit, n, q);
  }
  for (const n of [200, 300, 1000]) {
    assert.equal(shoppingMatches("gifts under AED " + n).limit, n);
  }
  assert.deepEqual(slugs("birthday gift for my sister under AED 100"), [
    "for-sister",
    "under-100-aed",
    "birthday",
  ]);
  assert.deepEqual(slugs("هدية لأختي بأقل من خمسين درهماً"), [
    "for-sister",
    "under-50-aed",
  ]);
});

test("custom advice preserves one affirmative strict AED cap without widening unsupported limits", () => {
  for (const [q, amount] of [
    ["a gift below AED 75", 75],
    ["أقل من ١٢٥ درهماً", 125],
    ["gifts under AED 999,999", 999999],
  ] as const) {
    const { requestedLimit, limit } = shoppingMatches(q);
    assert.equal(requestedLimit, amount, q);
    assert.equal(limit, undefined, q);
    assert.deepEqual(
      slugs(q).filter((s) => s.startsWith("under-")),
      [],
      q,
    );
  }
  for (const q of ["AED 100 or less", "budget of AED 100", "up to AED 100"]) {
    assert.equal(shoppingMatches(q).requestedLimit, undefined, q);
    assert.equal(shoppingMatches(q).limit, 100, q);
  }
  for (const q of [
    "gifts under 50",
    "under 100",
    "under 500 USD",
    "هدية بأقل من ١٠٠ ريال",
    "gifts under 50 Moroccan dirhams",
    "a gift for an adult under 50 years old",
    "under $50",
    "gift under AED100.50",
    "gifts under AED100k",
    "gifts under 100 to 250 AED",
    "under AED 50–100",
    "gifts below AED 100 or AED 500",
    "gifts under AED 100 & 500",
    "not under AED 75",
    "I do not want gifts under AED 75",
    "gifts under AED five hundred and one",
    "هدية ليست أقل من ١٠٠ درهم",
    "over AED 50",
    "less than AED -50",
    "gifts under AED 1,000,000",
  ]) {
    assert.equal(shoppingMatches(q).requestedLimit, undefined, q);
    assert.equal(shoppingMatches(q).limit, undefined, q);
    assert.deepEqual(
      slugs(q).filter((s) => s.startsWith("under-")),
      [],
      q,
    );
  }
});

test("new recipient aliases distinguish workplace roles, age and romantic partners", () => {
  for (const [q, slug] of [
    ["a farewell gift for my boss", "for-a-manager"],
    ["هدية لمديرتي", "for-a-manager"],
    ["what should I get my mentor?", "for-a-mentor"],
    ["ماذا أهدي مرشدتي المهنية؟", "for-a-mentor"],
    ["gift for my fiancé", "for-a-partner"],
    ["هدية لخطيبي", "for-a-partner"],
    ["هدية لشريكة حياتي", "for-a-partner"],
    ["gift for my girlfriend", "for-a-partner"],
    ["a gift for my 7-year-old niece", "for-a-child"],
    ["هدية لبنت أختي عمرها ٧ سنوات", "for-a-child"],
    ["هدية للأطفال", "for-a-child"],
    ["gift for my 16 year old son", "for-a-teenager"],
    ["birthday gift for my niece", "for-niece"],
  ])
    assert.equal(slugs(q)[0], slug, q);
  for (const q of ["gift for my business partner", "هدية لشريكتي في العمل"]) {
    assert.ok(!slugs(q).includes("for-a-partner"), q);
    assert.equal(giftSearchDestination(q), "/corporate-gifting", q);
  }
  assert.ok(!slugs("a gift for my tennis partner").includes("for-a-partner"));
  assert.ok(!slugs("gifts for an adult child").includes("for-a-child"));
  assert.deepEqual(slugs("ASQ-MANAGER-KIT-750"), []);
});
