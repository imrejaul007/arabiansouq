import type { EditorialDocument } from "../editorial-model";
import {
  giftRecipients,
  giftRecipientLabels,
  type GiftRecipient,
} from "../gifting";
import type { Localized } from "../catalog";

const introductions: Record<GiftRecipient, Localized> = {
  "for-her": {
    en: "Choose a Ramadan gift around her own style: a familiar fragrance, carefully selected jewellery or clothing with a confirmed fit. Compare the exact contents and presentation before you decide.",
    ar: "اختر هدية رمضان وفق ذوقها: عطر مألوف أو مجوهرات منتقاة أو ملابس بمقاس مؤكّد. قارن المحتويات الدقيقة وطريقة التقديم قبل أن تحسم اختيارك.",
  },
  "for-him": {
    en: "Start with the scents and objects he already enjoys. A Ramadan gift feels more personal when the choice reflects his preferences, with clear product details and a message in your own words.",
    ar: "ابدأ بالروائح والأشياء التي يحبّها بالفعل. تحمل هدية رمضان معنى شخصياً حين تعبّر عن ذوقه، مع تفاصيل منتج واضحة ورسالة بكلماتك أنت.",
  },
  parents: {
    en: "A Ramadan gift for a parent can celebrate a familiar pleasure. Consider the fragrance they return to, the clothing they feel comfortable in and the small details that make daily life enjoyable.",
    ar: "قد تحتفي هدية رمضان لأحد الوالدين بمتعة مألوفة. فكّر في العطر الذي يحبّانه والملابس التي يرتاحان فيها والتفاصيل الصغيرة التي تسعد يومهما.",
  },
  hosts: {
    en: "Thank an iftar host with a gift they can enjoy in their own time. Think about their home and preferences, and choose a presentation that is easy to hand over without adding work to the evening.",
    ar: "اشكر مضيف الإفطار بهدية يستمتع بها في وقته. فكّر في منزله وذوقه، واختر طريقة تقديم سهلة لا تضيف عملاً إلى الأمسية.",
  },
  corporate: {
    en: "Plan Ramadan gifts for colleagues and clients with a clear brief: recipients, quantities, product budget, presentation and delivery dates. Product availability and any business service must be confirmed for the actual order.",
    ar: "خطّط لهدايا رمضان للزملاء والعملاء وفق طلب واضح: المستلمون والكميات وميزانية المنتجات والتغليف والتواريخ. يجب تأكيد التوافر وأي خدمة للشركات للطلب الفعلي.",
  },
};
/** Drafts stay out of search until the merchant selects real qualifying inventory. */
export const ramadanLandingDrafts: EditorialDocument[] = giftRecipients.map(
  (recipient) => ({
    slug: `ramadan-gifts-${recipient}`,
    kind: "landing",
    status: "draft",
    category: "gifts",
    path: `/ramadan-gifts/${recipient}`,
    productQuery: "",
    title: {
      en: `Ramadan gifts ${giftRecipientLabels[recipient].en.toLowerCase()}`,
      ar: `هدايا رمضان ${giftRecipientLabels[recipient].ar}`,
    },
    excerpt: introductions[recipient],
    image: "/images/gifting.webp",
    readingMinutes: 3,
    sections: [
      {
        heading: {
          en: "Choose the details that matter",
          ar: "اختر التفاصيل المهمة",
        },
        paragraphs: [
          introductions[recipient],
          {
            en: "Check every included item, its size or volume, and whether the stated offer includes a box or gift note. For a garment or sized piece of jewellery, confirm the measurements before ordering. A gift set should make its contents clear.",
            ar: "راجع كل قطعة مشمولة ومقاسها أو حجمها، وما إذا كان العرض يشمل الصندوق أو بطاقة الإهداء. وللملابس أو الحلي ذات المقاس، تأكّد من القياسات قبل الطلب. يجب أن يوضّح طقم الهدية محتوياته.",
          },
        ],
      },
      {
        heading: { en: "Plan the handover", ar: "خطّط لتقديم الهدية" },
        paragraphs: [
          {
            en: "Use the published delivery information for the destination and leave time to check the recipient’s name and your message. Confirm any packing request before ordering; the product description is the reference for what is included.",
            ar: "اعتمد معلومات التوصيل المنشورة للوجهة، واترك وقتاً لمراجعة اسم المتلقي ورسالتك. أكّد أي طلب للتغليف قبل الشراء؛ فوصف المنتج هو المرجع لما يشمله العرض.",
          },
        ],
      },
    ],
    relatedProducts: [],
    relatedGuides: [
      recipient === "corporate"
        ? "corporate-ramadan-gift-planning"
        : "ramadan-gifts-abu-dhabi-guide",
      "arabic-ramadan-gift-messages",
    ],
    relatedLinks: [
      {
        href: "/delivery",
        label: { en: "Delivery information", ar: "معلومات التوصيل" },
      },
      {
        href: "/returns",
        label: { en: "Return information", ar: "معلومات الإرجاع" },
      },
    ],
    sources: [],
  }),
);
