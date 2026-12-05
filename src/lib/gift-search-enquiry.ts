import { browseGiftContext, browseHref, browseOptions } from "./browse";
import type { GiftProductType } from "./gifting";
import type { Locale } from "./catalog";
import type { GiftGuide } from "./content/gift-guide-types";
import { searchFamilyMember } from "./gift-search";
import { giftFamilyMember } from "./gift-family-members";
import {
  giftProductInterests,
  parseProductInterests,
  type GiftProductInterest,
} from "./gift-product-interests";
import { getGiftGuide } from "./gift-guides";
import { briefText, ceilings, customGiftCeiling } from "./shopping";

type SearchPreferences = {
  city?: string;
  limit?: number;
  requestedLimit?: number;
  statedBudget?: number;
  queryText?: string;
  interests?: readonly GiftProductInterest[];
};

/** Build both destinations from the same recognised intent. The raw search stays here. */
export function giftSearchAdvice(
  guides: GiftGuide[],
  {
    city,
    limit,
    requestedLimit,
    statedBudget,
    queryText,
    interests = [],
  }: SearchPreferences = {},
) {
  const recipient = guides.find(
    (g) =>
      g.group === "family" ||
      (g.group === "people" &&
        !(g.slug === "for-oud-lovers" && interests.includes("oud"))),
  );
  const gift = browseGiftContext({
    for: recipient?.slug,
    member:
      recipient && queryText
        ? searchFamilyMember(queryText, recipient.slug)
        : undefined,
    interest: interests.join(","),
    occasion: guides.find((g) => g.group === "occasion")?.slug,
    city,
  });
  const query = new URLSearchParams({ topic: "gift-advice", ...gift });
  const strict = customGiftCeiling(String(requestedLimit));
  const inclusive = customGiftCeiling(String(statedBudget ?? limit));
  const budget = strict
    ? "under" + strict
    : inclusive
      ? "upto" + inclusive
      : undefined;
  if (strict)
    query.set(
      strict === limit && ceilings.some((n) => n === strict)
        ? "limit"
        : "maxAed",
      String(strict),
    );
  else if (inclusive) query.set("budgetAed", String(inclusive));
  const path =
    query.size > 2 || strict || inclusive || gift?.interest
      ? "/contact?" + query.toString() + "#gift-enquiry"
      : undefined;
  return {
    path,
    catalogueHref(pathname: string, type?: GiftProductType) {
      return browseHref(pathname, browseOptions({ ...gift, type, budget }));
    },
  };
}

export function giftSearchEnquiryPath(
  guides: GiftGuide[],
  options: SearchPreferences = {},
) {
  return giftSearchAdvice(guides, options).path;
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
  const subject =
    typeof params.occasion === "string"
      ? getGiftGuide(params.occasion)
      : undefined;
  const occasion = subject?.group === "occasion" ? subject : undefined;
  // Older catalogue links use type for tasbih and gift sets.
  const legacyType =
    params.type === "tasbih" || params.type === "gift-set"
      ? params.type
      : undefined;
  const interests = parseProductInterests(
    params.interest ?? legacyType,
    recipient?.slug,
  );
  const productGuides = [
    ...new Set(interests.map((key) => giftProductInterests[key].guide)),
  ];
  const guide =
    recipient ||
    (productGuides.length === 1 ? getGiftGuide(productGuides[0]) : undefined);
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
  const productLabels = interests.map((i) => giftProductInterests[i][locale]);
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
