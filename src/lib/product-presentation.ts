import type { Locale, Product } from "./catalog";
import { isProductImageUrl } from "./media";

type ProductLink = Pick<Product, "slug" | "enquiryListing">;
export function publicProductSlug(product: ProductLink) {
  if (!product.enquiryListing) return product.slug;
  return product.slug
    .replace(/^demo-/, "design-")
    .replace(/^demo2-/, "selection-");
}
export function enquirySourceSlug(slug: string) {
  return slug.replace(/^design-/, "demo-").replace(/^selection-/, "demo2-");
}
export function productPath(product: ProductLink): string {
  return `/products/${encodeURIComponent(publicProductSlug(product))}`;
}

export function productVariantPath(
  product: ProductLink,
  variantId: string,
  locale?: Locale,
): string {
  const query = new URLSearchParams({ variant: variantId });
  return `${locale ? `/${locale}` : ""}${productPath(product)}?${query}`;
}

export function selectedProductVariant(product: Product, value?: string) {
  const explicit = product.variants.find((v) => v.id === value);
  if (explicit) return explicit;
  // Match the card's lowest available price, including when every pack is sold out.
  const available = product.variants.filter((v) => v.available);
  const choices = available.length ? available : product.variants;
  if (product.sample && !product.enquiryListing) return choices[0];
  return choices.reduce(
    (best, v) => (v.price < best.price ? v : best),
    choices[0],
  );
}

/** A variant override represents only that SKU; shared photos are the fallback. */
export function productImageSources(
  product: Product,
  variantId?: string,
): string[] {
  const override = selectedProductVariant(product, variantId)?.attributes
    ?.image;
  if (override && isProductImageUrl(override)) {
    // A concept assigned to a specific pack cannot silently acquire an unrelated shared image.
    return product.sample || !override.startsWith("/images/") ? [override] : [];
  }
  const references = selectedProductVariant(
    product,
    variantId,
  )?.referencePhotos?.filter(isProductImageUrl);
  if (product.sample && product.enquiryListing && references?.length)
    return references;
  const sources = [
    ...new Set([product.image, ...product.gallery].filter(isProductImageUrl)),
  ];
  // Prefer actual uploaded photographs to the repository's concept artwork.
  const photographs = sources.filter((image) => !image.startsWith("/images/"));
  return product.sample ? sources : photographs;
}

export function productCardPrice(product: Product) {
  if (product.priceRange)
    return {
      price: product.priceRange.min,
      from: product.priceRange.max > product.priceRange.min,
    };
  const available = product.variants.filter((variant) => variant.available);
  const prices = (available.length ? available : product.variants).map(
    (variant) => variant.price,
  );
  return {
    price: prices.length ? Math.min(...prices) : product.price,
    from: new Set(prices).size > 1,
  };
}

type PreviewIdentity = Pick<Product, "sample" | "enquiryListing"> & {
  variants?: { sku?: string }[];
};

export function hasGiftBoxPlanningPrices(product: PreviewIdentity) {
  return (
    product.sample &&
    !product.enquiryListing &&
    product.variants?.some((variant) =>
      variant.sku?.startsWith("CONCEPT-RAM27-"),
    ) === true
  );
}

/** Illustrated campaign SKUs carry internal planning prices. Other previews can have an indicative public price. */
export function previewPricePending(product: PreviewIdentity, price: number) {
  return (
    (product.sample && Number.isFinite(price) && price <= 0) ||
    hasGiftBoxPlanningPrices(product)
  );
}

// The original catalogue import contains internal setup instructions alongside
// real product cautions. Translate only known legacy notes for public designs.
// Keep merchant-authored notes and the stored source records unchanged.
const designNotes = new Map<string, { en: string; ar: string } | null>([
  [
    "Illustrative fragrance image; the exact product and packaging are not shown.",
    null,
  ],
  ["Draft sample — not an offer to buy.", null],
  ["Catalogue sample. Not available to order.", null],
  [
    "Sample product. Images, prices and options are illustrative. Not available to order.",
    null,
  ],
  ["Demo catalogue item, zero inventory and unavailable for purchase.", null],
  [
    "Any imagery or cost illustration is not a photograph or firm quotation.",
    null,
  ],
  [
    "Original concept, not a stocked item; no physical product has been verified.",
    {
      en: "Confirm the exact design before ordering.",
      ar: "تأكد من التصميم المحدد قبل الطلب.",
    },
  ],
  ["Illustrative category photograph, not an image of an actual SKU.", null],
  [
    "Do not activate for sale until product, contents, materials, pricing, and inventory are approved.",
    {
      en: "Ask us to confirm materials and contents before you decide.",
      ar: "اطلب تأكيد الخامات والمحتويات قبل الاختيار.",
    },
  ],
  [
    "Generic oud-category illustration; not a photograph of this exact SKU.",
    {
      en: "Ask for a photograph of the current batch.",
      ar: "اطلب صورة للدفعة الحالية.",
    },
  ],
  [
    "The source listing may include other vendors. Brand grouping is for shop layout only.",
    {
      en: "Supplier and brand attribution need confirmation.",
      ar: "يلزم تأكيد المورّد والعلامة التجارية.",
    },
  ],
  [
    "Component names and sizes are planning references, not confirmed goods.",
    {
      en: "Confirm the contents and sizes of each piece before ordering.",
      ar: "تأكّد من محتويات الطقم ومقاس كل قطعة قبل الطلب.",
    },
  ],
]);
export function customerProductNotes(
  product: Pick<Product, "notes" | "enquiryListing" | "sample">,
) {
  const notes = product.notes ?? [];
  if (!product.sample || !product.enquiryListing) return notes;
  return notes.flatMap((note) =>
    designNotes.has(note.en) ? (designNotes.get(note.en) ?? []) : note,
  );
}
