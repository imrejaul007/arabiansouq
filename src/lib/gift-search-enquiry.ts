import type { Locale } from "./catalog";
import type { GiftGuide } from "./content/gift-guide-types";
import { searchFamilyMember } from "./gift-search";
import { giftProductTypeLabels } from "./gifting";
import { giftFamilyMember } from "./gift-family-members";
import {
  giftProductInterests,
  parseProductInterests,
  type GiftProductInterest,
} from "./gift-product-interests";
import { getGiftGuide } from "./gift-guides";
import { briefText, customGiftCeiling } from "./shopping";

/** Carry recognised choices only. The shopper's original search stays on the results page. */
export function giftSearchEnquiryPath(
  guides: GiftGuide[],
  {
    city,
    limit,
    requestedLimit,
    statedBudget,
    queryText,
    interests = [],
  }: {
    city?: string;
    limit?: number;
    requestedLimit?: number;
    statedBudget?: number;
    queryText?: string;
    interests?: readonly GiftProductInterest[];
  } = {},
) {
  const recipient = guides.find(
    (g) =>
      g.group === "family" ||
      (g.group === "people" &&
        !(g.slug === "for-oud-lovers" && interests.includes("oud"))),
  );
  const occasion = guides.find((g) => g.group === "occasion");
  const query = new URLSearchParams({ topic: "gift-advice" });
  if (recipient) {
    query.set("for", recipient.slug);
    const member = queryText && searchFamilyMember(queryText, recipient.slug);
    if (member) query.set("member", member);
  }
  const products = parseProductInterests(interests.join(","), recipient?.slug);
  if (products.length) query.set("interest", products.join(","));
  if (occasion) query.set("occasion", occasion.slug);
  if (city) query.set("city", city);
  if (limit)
    query.set(requestedLimit === limit ? "limit" : "budgetAed", String(limit));
  const custom =
    !limit && requestedLimit
      ? customGiftCeiling(String(requestedLimit))
      : undefined;
  if (custom) query.set("maxAed", String(custom));
  const customBudget =
    !limit && !custom && statedBudget
      ? customGiftCeiling(String(statedBudget))
      : undefined;
  if (customBudget) query.set("budgetAed", String(customBudget));
  return query.size > 2 || custom || customBudget || products.length
    ? "/contact?" + query.toString() + "#gift-enquiry"
    : undefined;
}

export function searchGiftBrief(
  locale: Locale,
  params: Record<string, unknown>,
) {
  const target =
    typeof params.for === "string" ? getGiftGuide(params.for) : undefined;
  const recipient =
    target?.group === "family" || target?.group === "people"
      ? target
      : undefined;
  const interests = parseProductInterests(params.interest, recipient?.slug);
  const productGuides = [
    ...new Set(interests.map((key) => giftProductInterests[key].guide)),
  ];
  const guide =
    recipient ||
    (productGuides.length === 1 ? getGiftGuide(productGuides[0]) : undefined);
  const subject =
    typeof params.occasion === "string"
      ? getGiftGuide(params.occasion)
      : undefined;
  const occasion = subject?.group === "occasion" ? subject : undefined;
  const ar = locale === "ar";
  const cap =
    params.limit === undefined ? customGiftCeiling(params.maxAed) : undefined;
  const budget =
    !cap && params.limit === undefined
      ? customGiftCeiling(params.budgetAed)
      : undefined;
  const member = giftFamilyMember(recipient?.slug, params.member);
  const range =
    !cap && !budget && params.limit === undefined ? params.range : undefined;
  const catalogueType =
    params.type === "tasbih" || params.type === "gift-set"
      ? params.type
      : undefined;
  const productLabels = interests.map((i) => giftProductInterests[i][locale]);
  if (catalogueType && !recipient && !productLabels.length)
    productLabels.push(giftProductTypeLabels[catalogueType][locale]);
  const message = [
    member
      ? member[locale]
      : recipient &&
        (ar
          ? "أفكر في هدية ضمن دليل «" + recipient.label.ar + "»."
          : "I'm choosing a gift from the guide “" + recipient.label.en + "”."),
    productLabels.length
      ? (ar ? "أفكّر في هذه الخيارات: " : "Gift ideas I’m considering: ") +
        productLabels.join(ar ? "، " : ", ")
      : "",
    occasion &&
      (ar
        ? "المناسبة المطلوبة " + occasion.label.ar
        : "Occasion: " + occasion.label.en),
    briefText(locale, "personal", params),
    range === "250to500" &&
      (ar ? "ميزانيتي بين 250 و500 درهم" : "My budget is AED 250–500"),
    range === "over500" &&
      (ar ? "ميزانيتي أكثر من 500 درهم" : "My budget is over AED 500"),
    budget &&
      (ar
        ? "ميزانية الهدية " + budget + " درهم"
        : "My gift budget is AED " + budget),
    cap &&
      (ar
        ? "ميزانيتي أقل من " + cap + " درهم"
        : "My budget is under AED " + cap),
  ]
    .filter(Boolean)
    .join("\n");
  return { guide, message };
}
