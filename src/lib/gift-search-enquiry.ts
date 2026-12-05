import type { Locale } from "./catalog";
import type { GiftGuide } from "./content/gift-guide-types";
import { getGiftGuide } from "./gift-guides";
import { briefText, customGiftCeiling } from "./shopping";

/** Carry recognised choices only. The shopper's original search stays on the results page. */
export function giftSearchEnquiryPath(
  guides: GiftGuide[],
  city?: string,
  limit?: number,
  requestedLimit?: number,
  statedBudget?: number,
) {
  const recipient = guides.find(
    (g) => g.group === "family" || g.group === "people",
  );
  const occasion = guides.find((g) => g.group === "occasion");
  const query = new URLSearchParams({ topic: "gift-advice" });
  if (recipient) query.set("for", recipient.slug);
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
  return query.size > 2 || custom || customBudget
    ? "/contact?" + query.toString() + "#gift-enquiry"
    : undefined;
}

export function searchGiftBrief(
  locale: Locale,
  params: Record<string, unknown>,
) {
  const target =
    typeof params.for === "string" ? getGiftGuide(params.for) : undefined;
  const guide =
    target?.group === "family" || target?.group === "people"
      ? target
      : undefined;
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
  const message = [
    guide &&
      (ar
        ? "أفكر في هدية ضمن دليل «" + guide.label.ar + "»."
        : "I'm choosing a gift from the guide “" + guide.label.en + "”."),
    occasion &&
      (ar
        ? "المناسبة المطلوبة " + occasion.label.ar
        : "Occasion: " + occasion.label.en),
    briefText(locale, "personal", params),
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
