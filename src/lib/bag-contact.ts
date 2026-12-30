import type { BagItem } from "./bag-state";
import type { Locale } from "./catalog";

// Only the reviewed item descriptions and destination country leave the site.
// Never include customer fields, gift notes, payment or tracking tokens.
export function bagContact(
  items: readonly BagItem[],
  locale: Locale,
  country = "",
) {
  if (
    !items.length ||
    items.some(
      (item) =>
        item.sample ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1,
    )
  )
    return;
  const ar = locale === "ar";
  const message = [
    ar
      ? "يرجى تأكيد توفر المنتجات التالية وإجمالي السعر مع التوصيل قبل الطلب."
      : "Please confirm stock and total including delivery before I order.",
    ...items.map(
      (item) =>
        item.quantity +
        " × " +
        item.name[locale] +
        " · " +
        item.variantLabel[locale],
    ),
    /^[A-Z]{2}$/.test(country)
      ? (ar ? "البلد" : "Country") + " · " + country
      : "",
    ar ? "مدينة التوصيل …" : "Delivery city …",
  ]
    .filter(Boolean)
    .join("\n");
  const url = "https://wa.me/971503764345?text=" + encodeURIComponent(message);
  if (url.length <= 2000) return { url, message };
  return { url: "https://wa.me/971503764345", message, copy: true };
}
