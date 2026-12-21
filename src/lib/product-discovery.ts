import { formatPrice, type Product, type Locale } from "./catalog";
import { getSiteUrl } from "./site";
import { productImages } from "./product-seo";
import {
  productVariantPath,
  previewPricePending,
} from "./product-presentation";

export function hasPublicProductDetails(p: Product) {
  return (
    (!p.sample || p.enquiryListing === true) &&
    Boolean(
      p.name.en?.trim() &&
      p.name.ar?.trim() &&
      p.description.en?.trim() &&
      p.description.ar?.trim(),
    ) &&
    p.variants.length > 0 &&
    p.variants.every(
      (v) =>
        v.price > 0 &&
        !previewPricePending(p, v.price) &&
        v.label.en &&
        v.label.ar,
    ) &&
    productImages(p, getSiteUrl()).length > 0
  );
}

export function productSummary(p: Product, l: Locale, variantId?: string) {
  const selected = p.variants.find((v) => v.id === variantId);
  const available = p.variants.filter((v) => v.available);
  const choices = selected
    ? [selected]
    : available.length
      ? available
      : p.variants;
  const ar = l === "ar";
  const name = p.name[l];
  const brand = p.brandName?.[l];
  const title = [
    name,
    selected?.label[l],
    p.sample
      ? ar
        ? "تصميم مقترح"
        : "Design preview"
      : brand && !name.toLowerCase().includes(brand.toLowerCase())
        ? brand
        : null,
  ]
    .filter(Boolean)
    .join(" · ");
  const prices = choices
    .filter((v) => v.price > 0 && !previewPricePending(p, v.price))
    .map((v) => v.price);
  const price = prices.length ? formatPrice(Math.min(...prices), l) : "";
  const range = prices.some((v) => v !== prices[0]);
  const amount = price
    ? [
        p.sample ? (ar ? "سعر استرشادي" : "Guide price") : "",
        range ? (ar ? "من" : "from") : "",
        price,
      ]
        .filter(Boolean)
        .join(" ")
    : "";
  const options = Array.from(new Set(choices.map((v) => v.label[l]))).join(
    ar ? "، " : ", ",
  );
  const description = [
    name,
    brand && brand !== name ? brand : "",
    options.length <= 46 ? options : "",
    amount,
    ar ? "استفسر عن التوفر والتوصيل." : "Check availability and delivery.",
  ]
    .filter(Boolean)
    .join(" · ");
  return { title, description };
}

export function productAnswers(
  p: Product,
  l: Locale,
  canBuy: boolean,
  hasChat: boolean,
) {
  const ar = l === "ar",
    name = p.name[l];
  const t = (en: string, arabic: string) => (ar ? arabic : en);
  const choices = p.variants
    .map((v) => v.label[l] + " — " + formatPrice(v.price, l))
    .join(ar ? "، " : ", ");
  const price = p.sample
    ? t(
        "Indicative prices only. Confirm the final selection and quote before ordering.",
        "الأسعار استرشادية. تأكد من الخيارات والسعر النهائي قبل الطلب.",
      )
    : t("Listed prices exclude delivery.", "الأسعار المعروضة لا تشمل التوصيل.");
  const checks = {
    oud: t(
      "Ask for the batch, origin and exact weight or volume.",
      "اسأل عن الدفعة والمنشأ والوزن أو الحجم الدقيق.",
    ),
    fragrance: t(
      "Confirm the fragrance, format and fill volume.",
      "تأكد من العطر ونوعه وحجم العبوة.",
    ),
    fashion: t(
      "Confirm the garment measurements, fabric and colour.",
      "تأكد من قياسات القطعة والقماش واللون.",
    ),
    jewellery: t(
      "Confirm the dimensions, metal and finish.",
      "تأكد من الأبعاد والمعدن والتشطيب.",
    ),
    gifts: t(
      "Confirm each item, the packaging and any size choices.",
      "تأكد من كل قطعة والتغليف والمقاسات المطلوبة.",
    ),
  };
  return [
    {
      question: t(`What does ${name} cost?`, `كم يبلغ سعر ${name}؟`),
      answer: choices + ". " + price,
    },
    {
      question: t(`How can I order ${name}?`, `كيف أطلب ${name}؟`),
      answer: canBuy
        ? t(
            "Select an available option and add it to your bag. Review the total at checkout.",
            "اختر خياراً متوفراً وأضفه إلى الحقيبة ثم راجع الإجمالي عند الدفع.",
          )
        : [
            p.sample
              ? t(
                  "Confirm the final selection before ordering.",
                  "أكّد الاختيار النهائي قبل الطلب.",
                )
              : t(
                  "This option is unavailable for immediate checkout.",
                  "هذا الخيار غير متاح للشراء الفوري.",
                ),
            hasChat
              ? t(
                  "Send an order request here or on WhatsApp.",
                  "أرسل طلب شراء من هذه الصفحة أو عبر واتساب.",
                )
              : t(
                  "Send a request to check availability.",
                  "أرسل طلباً للتحقق من التوفر.",
                ),
            t(
              "A request does not reserve stock or take payment.",
              "لا يترتب على الطلب حجز أو دفع.",
            ),
          ].join(" "),
    },
    {
      question: t(
        "What should I check before delivery?",
        "ممّ أتأكد قبل التوصيل؟",
      ),
      answer:
        checks[p.category] +
        " " +
        t(
          "Share your city, quantity and preferred date to confirm delivery options, timing and fees.",
          "اذكر مدينتك والكمية والموعد المطلوب لتأكيد خيارات التوصيل وموعده ورسومه.",
        ),
    },
  ];
}

export function itemPage(
  p: Product,
  l: Locale,
  base: string,
  url: string,
  answers: ReturnType<typeof productAnswers>,
  entityId?: string,
  variantId?: string,
) {
  const images = productImages(p, base, variantId);
  return {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": url + "#page",
    url,
    inLanguage: l,
    name: productSummary(p, l, variantId).title,
    description: p.description[l],
    breadcrumb: { "@id": url + "#breadcrumb" },
    publisher: { "@id": base + "#organization" },
    ...(images.length
      ? {
          primaryImageOfPage: { "@type": "ImageObject", contentUrl: images[0] },
        }
      : {}),
    mainEntity: entityId
      ? { "@id": entityId }
      : {
          "@type": "ItemList",
          name: p.name[l],
          numberOfItems: p.variants.length,
          itemListElement: p.variants.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: v.label[l],
            url: base + productVariantPath(p, v.id, l),
          })),
        },
    hasPart: answers.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
