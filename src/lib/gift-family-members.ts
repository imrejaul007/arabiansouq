// These individual recipients share an editorial guide but need distinct enquiry wording.
export const giftFamilyMembers = [
  {
    key: "stepmother",
    guide: "for-a-stepparent",
    en: "The gift is for a stepmother.",
    ar: "الهدية لزوجة الأب.",
  },
  {
    key: "stepfather",
    guide: "for-a-stepparent",
    en: "The gift is for a stepfather.",
    ar: "الهدية لزوج الأم.",
  },
  {
    key: "grandmother",
    guide: "for-grandparents",
    en: "The gift is for a grandmother.",
    ar: "الهدية للجدّة.",
  },
  {
    key: "grandfather",
    guide: "for-grandparents",
    en: "The gift is for a grandfather.",
    ar: "الهدية للجدّ.",
  },
  {
    key: "mother-in-law",
    guide: "for-in-laws",
    en: "The gift is for a mother-in-law.",
    ar: "الهدية لوالدة الزوج أو الزوجة.",
  },
  {
    key: "father-in-law",
    guide: "for-in-laws",
    en: "The gift is for a father-in-law.",
    ar: "الهدية لوالد الزوج أو الزوجة.",
  },
] as const;

export type GiftFamilyMemberKey = (typeof giftFamilyMembers)[number]["key"];

export function giftFamilyMember(guide: unknown, key: unknown) {
  return giftFamilyMembers.find(
    (member) => member.guide === guide && member.key === key,
  );
}
