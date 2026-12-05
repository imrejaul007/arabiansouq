import test from "node:test";
import assert from "node:assert/strict";
import { giftProductTypes } from "../src/lib/gifting";
import {
  giftProductInterests,
  type GiftProductInterest,
} from "../src/lib/gift-product-interests";
import {
  searchGiftGuides,
  searchGiftProductInterests,
  searchFamilyMember,
  shoppingMatches,
} from "../src/lib/gift-search";
import {
  giftSearchEnquiryPath,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import { languageSearch } from "../src/lib/browse";

const hits = (q: string) => searchGiftGuides(q, 3).map((g) => g.slug);
test("every native catalogue type has an explicit, registered gift-search interest", () => {
  assert(
    giftProductTypes.every((type) => Object.hasOwn(giftProductInterests, type)),
  );
  for (const [q, type] of [
    ["tasbeeh for my father", "tasbih"],
    ["a misbaha as a gift", "tasbih"],
    ["gift set under AED 100", "gift-set"],
    ["gift set for my brother that does not include perfume", "gift-set"],
    ["prayer beads for a friend", "tasbih"],
    ["هدية مسباح لأبوي", "tasbih"],
    ["سبحة هدية لجدتي", "tasbih"],
    ["مسابيح هدايا لزملائي", "tasbih"],
    ["a filled gift box for my mother", "gift-set"],
    ["gift set for Eid", "gift-set"],
    ["perfume gift set for my mother", "gift-set"],
    ["بوكس هدايا لأختي", "gift-set"],
    ["طقم عطور هدية لأبي", "gift-set"],
    ["a gift set with perfume and attar for my father", "gift-set"],
  ] as const) {
    assert.deepEqual(searchGiftProductInterests(q), [type], q);
    assert(hits(q).includes(giftProductInterests[type].guide), q);
  }
});
test("unselected accessories, packing, catalogue terms and children do not acquire product referrals", () => {
  for (const q of [
    "tasbih",
    "prayer beads",
    "misbah",
    "مسباح",
    "box of prayer beads",
    "gift set",
    "perfume gift set",
    "بوكس هدايا",
    "مسبحة ٣٣ حبة",
    "empty gift box for my father",
    "gift box for the necklace I already bought for my mother",
    "digital tasbih counter for my father",
    "سبحة إلكترونية هدية لأبي",
    "علبة هدية فارغة لأمي",
    "a gift for my mother without a gift set",
    "a present for my mum who loves prayer beads",
    "هدية لأبي بدون مسباح",
    "tasbih for a newborn",
    "a gift set for my four-week-old baby",
  ]) {
    assert.deepEqual(searchGiftProductInterests(q), [], q);
  }
  assert.deepEqual(
    searchGiftProductInterests("prayer beads or a gift set for my brother"),
    ["tasbih", "gift-set"],
  );
  assert.deepEqual(searchGiftProductInterests("هدية مسبحة أو طقم هدايا لأبي"), [
    "tasbih",
    "gift-set",
  ]);
});
test("a named stepparent and accessory survive a localized enquiry and sender details remain separate", () => {
  for (const [q, member, product, amount] of [
    [
      "prayer beads for my stepdad from my mother under AED 85 in Dubai",
      "stepfather",
      "tasbih",
      85,
    ],
    [
      "بوكس هدايا لزوجة أبي من أختي بأقل من ٨٥ درهم في دبي",
      "stepmother",
      "gift-set",
      85,
    ],
  ] as const) {
    const guides = searchGiftGuides(q, 3);
    const shopping = shoppingMatches(q);
    const path = giftSearchEnquiryPath(guides, {
      ...shopping,
      city: shopping.city?.[0],
      queryText: q,
      interests: searchGiftProductInterests(q),
    });
    const params = new URL(path!, "https://example.test").search;
    const fields = Object.fromEntries(
      new URLSearchParams(languageSearch(params, "contact")),
    );
    assert.equal(fields.for, "for-a-stepparent");
    assert.equal(fields.member, member);
    assert.equal(fields.interest, product);
    assert.equal(fields.city, "dubai");
    assert.equal(fields.maxAed, String(amount));
    for (const l of ["en", "ar"] as const) {
      const brief = searchGiftBrief(l, fields);
      assert.equal(brief.guide?.slug, "for-a-stepparent");
      assert(brief.message.includes(giftProductInterests[product][l]));
    }
  }
  for (const [q, to] of [
    ["gift for my mother from my stepdad", "for-mother"],
    ["هدية لأختي من زوج والدتي", "for-sister"],
    ["gift for my mum from her caregiver", "for-mother"],
    ["tasbih for my father’s carer", "for-a-caregiver"],
    ["gift for the caregiver who looks after my mother", "for-a-caregiver"],
  ])
    assert.equal(hits(q)[0], to, q);
  for (const q of [
    "هدية لأم زوجي",
    "هدية لوالدة زوجة أبي",
    "a gift for my stepmother’s husband",
    "gift for my mother from my stepdad",
  ]) {
    assert.equal(searchFamilyMember(q, "for-a-stepparent"), undefined, q);
    assert(!hits(q).includes("for-a-stepparent"), q);
  }
});
test("ceremonies and visits distinguish the gift recipient from the person being visited or baptised", () => {
  for (const [q, topic] of [
    ["a christening gift", "baptism"],
    ["هدية بمناسبة العماد", "baptism"],
    ["تعميد طفل هدية", "baptism"],
    ["get well gift", "hospital-visit"],
    ["هدية لمريضة في المستشفى", "hospital-visit"],
    ["هدية سلامتك", "hospital-visit"],
    ["هدية لمقدمة الرعاية", "for-a-caregiver"],
    ["thank you gift for a care partner", "for-a-caregiver"],
  ])
    assert(hits(q).includes(topic), q);
  for (const q of [
    "caregiver jobs",
    "caregiver certificate application",
    "after discharge from hospital",
    "hospital visit booking",
    "مواعيد زيارة مريض",
    "سلامتك",
    "عماد",
    "هدية للزميل عماد",
  ])
    assert(
      !hits(q).some((s) =>
        ["baptism", "hospital-visit", "for-a-caregiver"].includes(s),
      ),
      q,
    );
  for (const q of [
    "a perfume gift for the baby's christening",
    "جلابية هدية بمناسبة عماد الطفل",
    "قلادة هدية لحفيدتي الصغيرة يوم معموديتها",
  ]) {
    assert(hits(q).includes("baptism"), q);
    assert.deepEqual(searchGiftProductInterests(q), [], q);
  }
  for (const [q, type] of [
    ["perfume for the parents at the baby's christening", "perfume"],
    ["دهن عود لأم الطفل بمناسبة عماده", "dehn-al-oud"],
    ["prayer beads for a caregiver", "tasbih"],
    ["perfume gift for my mother after discharge from hospital", "perfume"],
  ] as const satisfies ReadonlyArray<readonly [string, GiftProductInterest]>)
    assert.deepEqual(searchGiftProductInterests(q), [type], q);
});
