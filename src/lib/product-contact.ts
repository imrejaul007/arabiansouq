import type { Locale, Product } from "./catalog";
import {
  previewPricePending,
  productVariantPath,
} from "./product-presentation";

export function productChat(
  phone: string | undefined,
  base: string,
  locale: Locale,
  product: Product,
  variantId: string,
  quantity = 1,
) {
  if (
    !phone ||
    !/^[1-9]\d{7,14}$/.test(phone) ||
    (product.sample && !product.enquiryListing)
  )
    return;
  const variant = product.variants.find((item) => item.id === variantId);
  if (
    !variant ||
    !Number.isSafeInteger(quantity) ||
    quantity < 1 ||
    quantity > 9999999
  )
    return;
  const ar = locale === "ar";
  const priceLabel = product.sample
    ? ar
      ? "السعر الاسترشادي للوحدة"
      : "Indicative unit price"
    : ar
      ? "سعر الوحدة"
      : "Unit price";
  const message = [
    ar
      ? "مرحباً، أود طلب هذا المنتج. يرجى تأكيد التوفر ورسوم التوصيل والإجمالي."
      : "Hello, I’d like to order this item. Please confirm availability, delivery fees and the total.",
    product.name[locale] + " · " + variant.label[locale],
    !product.sample && variant.sku ? "SKU " + variant.sku : "",
    variant.price > 0 && !previewPricePending(product, variant.price)
      ? priceLabel + " · AED " + variant.price.toFixed(2)
      : "",
    (ar ? "الكمية" : "Quantity") + " · " + quantity,
    quantity > 1 &&
    variant.price > 0 &&
    !previewPricePending(product, variant.price)
      ? (ar
          ? "المجموع التقديري قبل التوصيل"
          : "Estimated subtotal before delivery") +
        " · AED " +
        ((Math.round(variant.price * 100) * quantity) / 100).toFixed(2)
      : "",
    (ar ? "مدينة التوصيل" : "Delivery city") + " …",
    base + productVariantPath(product, variant.id, locale),
  ]
    .filter(Boolean)
    .join("\n");
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
}
