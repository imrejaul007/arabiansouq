import type { Locale, Localized } from "./catalog";
import {
  giftProductTypeLabels,
  giftRecipientLabels,
  type GiftPreferences,
} from "./gifting";

export const giftServices = {
  "gift-advice": {
    title: { en: "Ask for gift advice", ar: "اطلب مساعدة في اختيار هدية" },
    description: {
      en: "Who are you choosing a gift for? Share anything you know about their interests or the occasion, and any budget or question you would like the team to consider.",
      ar: "لمن تختار الهدية؟ أخبرنا بما تعرفه عن ذوقه أو المناسبة، واذكر ميزانيتك أو أي سؤال تريد من الفريق أن يأخذه في الحسبان.",
    },
  },
  "corporate-gifting": {
    title: { en: "Corporate gift enquiry", ar: "استفسار عن هدايا الشركات" },
    description: {
      en: "Tell us whether you are thanking clients, welcoming new colleagues or planning a team event. Include any request for a card, individual wrapping or delivery to several locations. We can then check what is possible for your brief.",
      ar: "هل تشكر عملاءك، أم ترحّب بزملاء جدد، أم تُحضّر لمناسبة لفريقك؟ اذكر إن كنت ترغب في بطاقة أو تغليف كل هدية على حدة أو إرسال الهدايا إلى أكثر من موقع. بعدها يمكننا مراجعة ما يتاح وفق تفاصيل طلبك.",
    },
  },
  "ramadan-gifts": {
    title: { en: "Ask about a Ramadan gift", ar: "استفسر عن هدية لرمضان" },
    description: {
      en: "Tell us what you have in mind for the person or household you are visiting. If you used the gift finder, you can edit its choices in your message before sending.",
      ar: "أخبرنا بما تفكّر فيه للشخص أو العائلة التي ستزورها. إذا استعملت أداة اختيار الهدية، يمكنك تعديل ما اخترته في الرسالة قبل إرسالها.",
    },
  },
  "gift-builder": {
    title: { en: "Ask about a gift combination", ar: "استفسر عن تنسيق هدية" },
    description: {
      en: "Which pieces would you like to bring together? Tell us who the gift is for, the pieces you would like and what you would like us to check about sizes, scents or presentation.",
      ar: "ما القطع التي ترغب في جمعها؟ اذكر لمن تختار الهدية والقطع التي تفكّر فيها وما تريد الاستفسار عنه من مقاسات أو روائح أو تغليف.",
    },
  },
} satisfies Record<string, { title: Localized; description: Localized }>;
export type GiftService = keyof typeof giftServices;
export function isGiftService(value: unknown): value is GiftService {
  return typeof value === "string" && Object.hasOwn(giftServices, value);
}

export const briefLabels = {
  quantity: { en: "Number of gifts", ar: "عدد الهدايا" },
  unitBudget: {
    en: "Budget per gift (AED)",
    ar: "ميزانية الهدية الواحدة (درهم)",
  },
  city: { en: "Delivery city", ar: "مدينة التوصيل" },
  requestedDate: { en: "Requested arrival date", ar: "تاريخ الوصول المطلوب" },
} satisfies Record<string, Localized>;

export function finderEnquiryMessage(
  locale: Locale,
  preferences: GiftPreferences,
) {
  const ar = locale === "ar";
  const lines: string[] = [];
  if (preferences.recipient)
    lines.push(giftRecipientLabels[preferences.recipient][locale]);
  if (preferences.productType)
    lines.push(giftProductTypeLabels[preferences.productType][locale]);
  if (preferences.budget !== undefined)
    lines.push(
      ar
        ? `ميزانية المنتجات حتى ${preferences.budget} درهم`
        : `Product budget up to AED ${preferences.budget}`,
    );
  if (preferences.sizeKnown === false)
    lines.push(
      ar ? "هدية لا تتطلّب معرفة المقاس" : "A gift that doesn't require a size",
    );
  return lines.join("\n");
}
