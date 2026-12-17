import type { Locale, Product } from "./catalog";
import manifest from "./supplier-photos.json";
import { isProductImageUrl } from "./media";

// Never override a newly uploaded merchant photo or use an example from another
// size/colour. Only reviewed pairs of public slug and SKU get reference photos.
const matches: Record<
  string,
  { prior: string; options: Record<string, string[]> }
> = manifest;
export function supplierPhotos(
  slug: string,
  sku: string | undefined,
  original: string,
) {
  const record = Object.hasOwn(matches, slug) ? matches[slug] : undefined;
  if (
    !record ||
    record.prior !== original ||
    !sku ||
    !Object.hasOwn(record.options, sku)
  )
    return [];
  return record.options[sku]
    .map((name) =>
      ["zura-yaumi", "seyufi-salla-naqwah"].includes(name)
        ? "/images/products/" + name + ".webp"
        : "/images/supplier/" + name + ".webp",
    )
    .filter(isProductImageUrl);
}

export const referenceFile = (src: string) =>
  /^\/images\/(supplier|products)\/[a-z0-9-]+\.webp$/.test(src);
export function photoLabel(
  src: string,
  p: Pick<Product, "sample" | "category" | "slug">,
  l: Locale,
) {
  const t = (en: string, ar: string) => (l === "ar" ? ar : en);
  if (!p.sample) return "";
  if (referenceFile(src)) {
    if (p.category === "gifts")
      return t("Component example", "مثال لإحدى القطع");
    if (p.category === "fashion") return t("Style reference", "مثال للتصميم");
    if (src.endsWith("/pursat.webp"))
      return t("Antique Oud supplier photo", "صورة المورّد أنتيك عود");
  }
  if (
    src.startsWith("https://") &&
    [
      "demo-al-mutalib-bol-muri-naqwah",
      "demo-al-mutalib-muri-double-super",
    ].includes(p.slug)
  )
    return t("Supplier photo", "صورة المورّد");
  return t("Illustration", "صورة توضيحية");
}

export function photoNotice(src: string, p: Product, l: Locale) {
  const t = (en: string, ar: string) => (l === "ar" ? ar : en);
  if (referenceFile(src) && p.category === "gifts")
    return t(
      "The photos show individual pieces or example styles. Ask for a photo of the assembled box and confirm the contents, packaging and total before ordering.",
      "تُظهر الصور قطعاً منفردة أو أمثلة للتصاميم. اطلب صورة الصندوق بعد التجهيز وأكّد المحتويات والتغليف والمبلغ الإجمالي قبل الطلب.",
    );
  if (referenceFile(src) && p.category === "fashion")
    return t(
      "This supplier photo shows a similar style. Ask for a photo of the exact garment, colour and measurements before ordering.",
      "تعرض صورة المورّد تصميماً مشابهاً. اطلب صورة القطعة المحددة وتأكّد من اللون والقياسات قبل الطلب.",
    );
  if (
    referenceFile(src) ||
    (src.startsWith("https://") &&
      [
        "demo-al-mutalib-bol-muri-naqwah",
        "demo-al-mutalib-muri-double-super",
      ].includes(p.slug))
  )
    return t(
      "The supplier photo shows the product range. Please confirm the current batch, pack and final price.",
      "تُظهر صورة المورّد المنتج من المجموعة. يرجى تأكيد الدفعة الحالية والعبوة والسعر النهائي.",
    );
  return t(
    "This is an illustration. Ask for a current photo, specifications and final quote before ordering.",
    "هذه صورة توضيحية. اطلب صورة حديثة والمواصفات والسعر النهائي قبل الطلب.",
  );
}
