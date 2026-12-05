import assert from "node:assert/strict";
import test from "node:test";
import {
  giftProductInterests,
  type GiftProductInterest,
} from "../src/lib/gift-product-interests";
import {
  giftSearchDestination,
  searchGiftGuides,
  searchGiftProductInterests,
  shoppingMatches,
} from "../src/lib/gift-search";
const slugs = (query: string) => searchGiftGuides(query, 3).map((g) => g.slug);

test("a named piece and recipient or gifting cue resolve to the corresponding guide in both languages", () => {
  const cases: [string, GiftProductInterest][] = [
    ["an abaya for my sister", "abaya"],
    ["عباية لأختي", "abaya"],
    ["a jalabiya as a gift", "jalabiya"],
    ["هديه جلابيه لأمي", "jalabiya"],
    ["bakhoor for a family visit", "bakhoor"],
    ["دخون لزيارة الأهل", "bakhoor"],
    ["دهن عود هدية لأبي", "dehn-al-oud"],
    ["دهنالعود هدية لأبوي", "dehn-al-oud"],
    ["Dehnal Oudh as a present", "dehn-al-oud"],
    ["oud wood for my brother", "oud"],
    ["هدية من رقائق العود", "oud"],
    ["attar as a gift", "attar"],
    ["هدية عطر زيتي", "attar"],
    ["عطر هدية لوالدتي", "perfume"],
    ["a fragrance for my sister", "perfume"],
    ["a jewellery gift", "jewellery"],
    ["هدية مجوهرات لأختي", "jewellery"],
  ];
  for (const [q, product] of cases) {
    assert.deepEqual(searchGiftProductInterests(q), [product], q);
    assert.ok(slugs(q).includes(giftProductInterests[product].guide), q);
  }
});

test("gift search preserves the recipient, occasion, precise item, city and budget", () => {
  for (const q of [
    "birthday abaya gift for my sister in Dubai under AED 100",
    "هدية عيد ميلاد لأختي عباية في دبي بأقل من ١٠٠ درهم",
  ]) {
    assert.deepEqual(
      slugs(q),
      ["for-sister", "birthday", giftProductInterests.abaya.guide],
      q,
    );
    assert.equal(shoppingMatches(q).city?.[0], "dubai");
    assert.equal(shoppingMatches(q).requestedLimit, 100);
  }
  assert.deepEqual(slugs("oud wood gift from my sister for my mother"), [
    "for-mother",
    "for-oud-lovers",
  ]);
  assert.deepEqual(slugs("دهن عود هدية لأبي"), [
    "for-father",
    giftProductInterests["dehn-al-oud"].guide,
  ]);
});

test("alternative products are retained in order and excluded, speculative or unknown choices are not inferred", () => {
  const cases: [string, GiftProductInterest[]][] = [
    ["attar or perfume as a gift", ["attar", "perfume"]],
    ["دخون أو دهن العود أو عباية هدية", ["bakhoor", "dehn-al-oud", "abaya"]],
    ["a perfume gift or perfume for my sister", ["perfume"]],
    ["an abaya gift, not a jalabiya or perfume", ["abaya"]],
    ["جلابية هدية لأمي بدون عطر ولا بخور", ["jalabiya"]],
    ["أهديها مجوهرات بدل العباية", ["jewellery"]],
    ["perfume for my sister who loves abayas", ["perfume"]],
    ["gift of dehn al oud perfume oil", ["dehn-al-oud"]],
    ["هدية عطر دهن العود", ["dehn-al-oud"]],
    ["bakhoor-scented perfume for my sister", ["perfume"]],
    ["a perfume gift with notes of oud wood", ["perfume"]],
    ["gifts for someone who likes perfume or jewellery", []],
    ["هدية لمحبي العطور", []],
    ["a gift for a jewellery lover", []],
    ["a gift of an abaya or flowers", []],
    ["flowers or an abaya as a gift", []],
    ["هدية بخور أو زهور", []],
    ["smoke-free bakhoor gift for my hosts", []],
    ["oud chips gift for someone who avoids smoke", []],
    ["بخور هدية بدون دخان", []],
    ["gift for my mum, attar or oud wood, no smoke", ["attar"]],
    ["a fragrance-free gift of an abaya", ["abaya"]],
  ];
  for (const q of [
    "My sister loves floral perfume, but the birthday abaya gift is for my mother",
    "An abaya birthday gift for my mother from my sister who loves perfume",
    "أختي تحب العطور لكن أريد عباية هدية عيد ميلاد لأمي",
  ]) {
    assert.deepEqual(searchGiftProductInterests(q), ["abaya"], q);
    assert.deepEqual(
      slugs(q),
      ["for-mother", "birthday", giftProductInterests.abaya.guide],
      q,
    );
  }
  for (const [q, result] of cases)
    assert.deepEqual(searchGiftProductInterests(q), result, q);
});

test("catalogue and product-service terms stay separate from gift editorial", () => {
  for (const q of [
    "black abaya size 56",
    "Bakhoor for the home",
    "Dehn al oud perfume oil",
    "دهن العود للتطيب",
    "bakhoor",
    "jalabiya",
    "oud wood 12g",
    "Dehn al Oud",
    "جلابية سوداء",
    "دخون",
    "دهن عود",
    "عطر زيتي",
    "10 Stone jewellery",
    "attar gift set",
    "ASQ-ABAYA-205",
    "ramadan-bakhoor-gift-set",
    "gift wrapping paper",
    "perfume for her",
    "jewellery renewal",
    "بخور للبيت",
  ]) {
    assert.deepEqual(searchGiftProductInterests(q), [], q);
    assert.deepEqual(slugs(q), [], q);
    assert.equal(giftSearchDestination(q), undefined, q);
  }
});

test("adult product queries do not become child recommendations and the baby's parent remains an adult recipient", () => {
  for (const q of [
    "bakhoor gift for a newborn",
    "perfume gift for my toddler",
    "jewellery for my 7-year-old niece",
    "عطر هدية لطفلة",
    "gift for a child who loves perfume",
    "a fragrance for a 2-month-old",
    "a perfume gift for the new baby's big sister",
  ]) {
    assert.deepEqual(searchGiftProductInterests(q), [], q);
    assert.ok(
      slugs(q).every((s) =>
        Object.values(giftProductInterests).every((p) => p.guide !== s),
      ),
      q,
    );
  }
  assert.deepEqual(
    searchGiftProductInterests("attar for a new mother from the baby"),
    ["attar"],
  );
});
