import type { Locale, Product } from "./catalog";
import { isProductImageUrl } from "./media";

export function productPath(product: Pick<Product, "slug">): string {
  return `/products/${encodeURIComponent(product.slug)}`;
}

export function productVariantPath(
  product: Pick<Product, "slug">,
  variantId: string,
  locale?: Locale,
): string {
  const query = new URLSearchParams({ variant: variantId });
  return `${locale ? `/${locale}` : ""}${productPath(product)}?${query}`;
}

export function selectedProductVariant(product: Product, value?: string) {
  return (
    product.variants.find((variant) => variant.id === value) ||
    product.variants.find((variant) => variant.available) ||
    product.variants[0]
  );
}

/** A variant override represents only that SKU; shared photos are the fallback. */
export function productImageSources(
  product: Product,
  variantId?: string,
): string[] {
  const override = selectedProductVariant(product, variantId)?.attributes
    ?.image;
  if (override && isProductImageUrl(override)) return [override];
  const sources = [
    ...new Set([product.image, ...product.gallery].filter(isProductImageUrl)),
  ];
  // Prefer actual uploaded photographs to the repository's concept artwork.
  const photographs = sources.filter((image) => !image.startsWith("/images/"));
  return !product.sample && photographs.length ? photographs : sources;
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

/** A planning sample with no approved price must never appear as an AED 0 offer. */
export function previewPricePending(
  product: Pick<Product, "sample">,
  price: number,
) {
  return product.sample && Number.isFinite(price) && price <= 0;
}
