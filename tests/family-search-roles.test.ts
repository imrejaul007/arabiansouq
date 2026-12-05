import assert from "node:assert/strict";
import test from "node:test";
import {
  searchFamilyMember,
  searchGiftGuides,
  shoppingMatches,
} from "../src/lib/gift-search";

const slugs = (query: string) =>
  searchGiftGuides(query).map((guide) => guide.slug);

test("kinship search identifies the recipient on either side of the giver in English and Arabic", () => {
  for (const [query, slug] of [
    ["gift from my sister for my mother", "for-mother"],
    ["gift for sister from brother", "for-sister"],
    ["هدية من أختي لأمي", "for-mother"],
    ["هدية لأختي من أخوي", "for-sister"],
    ["gift from our older sister to Grandma", "for-grandparents"],
    ["هدية من بنت أختي عمرها ٧ سنوات لأمي", "for-mother"],
    ["gift from my niece aged 7 for my mother", "for-mother"],
    ["gift for my sister, not for my mum", "for-sister"],
    ["هدية من جدي وجدتي إلى حماتي", "for-in-laws"],
    ["a gift from Grandma and Grandpa to our son", "for-son"],
    ["a gift for my husband's mum", "for-in-laws"],
  ])
    assert.equal(slugs(query)[0], slug, query);
});

test("a named grandparent or parent-in-law is retained only on their own guide and when they are the recipient", () => {
  for (const [query, slug, member] of [
    ["a gift for my grandma from Grandpa", "for-grandparents", "grandmother"],
    [
      "gift from my mother-in-law to my granddad",
      "for-grandparents",
      "grandfather",
    ],
    ["a gift for my husband's mother", "for-in-laws", "mother-in-law"],
    ["هدية لوالدة زوجي", "for-in-laws", "mother-in-law"],
    ["هدية من جدتي لأبو زوجتي", "for-in-laws", "father-in-law"],
    ["هدية ليدتي من أمي", "for-grandparents", "grandmother"],
    ["هدية لجدي من جدتي", "for-grandparents", "grandfather"],
    ["a gift for my dad-in-law", "for-in-laws", "father-in-law"],
  ]) {
    assert.equal(slugs(query)[0], slug, query);
    assert.equal(searchFamilyMember(query, slug), member, query);
    assert.equal(searchFamilyMember(query, "for-mother"), undefined, query);
  }
  for (const [query, slug] of [
    ["a gift for my grandparents", "for-grandparents"],
    ["gift for Grandpa and Grandma", "for-grandparents"],
    ["هدية لجدي وجدتي", "for-grandparents"],
    ["gift from granny for my mum", "for-grandparents"],
    ["gift for my parents-in-law", "for-in-laws"],
    ["هدية من حماتي لأبي", "for-in-laws"],
    ["birthday gift for my father-in-law and mother-in-law", "for-in-laws"],
    ["gift for the whole family", "for-in-laws"],
  ])
    assert.equal(searchFamilyMember(query, slug), undefined, query);
});

test("a baby's arrival can lead to four different recipients and one established sibling", () => {
  const cases: [string, string][] = [
    ["gift for my friend's newborn", "for-a-newborn"],
    ["gift for my newborn niece", "for-a-newborn"],
    ["هدية لمولودة أختي", "for-a-newborn"],
    ["a gift for both new parents after the birth", "for-new-parents"],
    ["not for the baby but a gift for the new parents", "for-new-parents"],
    ["هدية لوالدي المولود", "for-new-parents"],
    ["a gift for the new mum from her sister", "for-new-mother"],
    ["gift for sister who gave birth", "for-new-mother"],
    ["gifts for a sister who became a mother", "for-new-mother"],
    ["gifts for a brother who became a father", "for-new-father"],
    [
      "gift for an older sibling when a newborn arrives",
      "becoming-an-older-sibling",
    ],
    ["a gift for my sister who just had a baby", "for-new-mother"],
    ["هدية لأختي بعد الولادة", "for-new-mother"],
    ["هدية لأم المولودة", "for-new-mother"],
    ["a gift for the first-time dad from our baby", "for-new-father"],
    ["هدية لأب جديد", "for-new-father"],
    ["هدية لأبو المولود", "for-new-father"],
    ["a gift for the new baby's big sister", "becoming-an-older-sibling"],
    ["gift for a big brother from the new baby", "becoming-an-older-sibling"],
    [
      "gift for my daughter who is becoming a big sister",
      "becoming-an-older-sibling",
    ],
    ["هدية لأخت المولود", "becoming-an-older-sibling"],
    ["هدية للأخ الأكبر عند قدوم المولود", "becoming-an-older-sibling"],
    ["gift for my big sister", "for-sister"],
    ["gift for my older sibling", "for-siblings"],
    ["هدية لأختي الكبيرة", "for-sister"],
  ];
  for (const [query, slug] of cases)
    assert.deepEqual(slugs(query), [slug], query);
  assert.deepEqual(slugs("gift for a newborn baby and his parents"), [
    "for-a-newborn",
    "for-new-parents",
  ]);
});

test("the arrival guides coexist with genuine calendar, age, location and price intent", () => {
  for (const q of [
    "a gift for his first Father's Day",
    "هدية لأول عيد الأب",
    "first father's day",
  ]) {
    const result = slugs(q);
    assert.ok(
      result.includes("for-new-father") && result.includes("fathers-day"),
      q,
    );
  }
  assert.equal(
    slugs("a Father's Day gift for my dad").includes("for-new-father"),
    false,
  );
  const query = "birthday gift for the new dad in Dubai under AED 50";
  assert.deepEqual(slugs(query), [
    "for-new-father",
    "under-50-aed",
    "birthday",
  ]);
  assert.equal(shoppingMatches(query).city?.[0], "dubai");
  assert.equal(shoppingMatches(query).requestedLimit, 50);
  assert.deepEqual(slugs("gift for my 7-year-old niece"), ["for-a-child"]);
  assert.deepEqual(slugs("هدية لبنت أختي عمرها ١٦ سنة"), ["for-a-teenager"]);
  for (const q of [
    "baby shower gifts",
    "gifts from my sister who just had a baby",
    "هدية بمناسبة الولادة",
    "gift for a new baby visit",
    "newborn blanket",
    "ASQ-BABY-123",
  ]) {
    assert.deepEqual(slugs(q), [], q);
  }
});
