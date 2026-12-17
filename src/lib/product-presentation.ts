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
