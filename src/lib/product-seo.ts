import { brandIdentity, housePath } from "./house-profiles";
import { comparablePacks } from "./pack-comparison";
import type { Locale, Localized, Product } from "./catalog";
import { localize } from "./catalog";
import { isProductImageUrl } from "./media";
import { variantAttributeEntries } from "./product-attributes";
import {
  productImageSources,
  productPath,
  productVariantPath,
  selectedProductVariant,
} from "./product-presentation";

export function productImages(
  product: Product,
  base: string,
  variantId?: string,
): string[] {
  const source = productImageSources(product, variantId).filter(
    (image) => product.sample || !image.startsWith("/images/"),
  );
  return [
    ...new Set(
      source.flatMap((image) => {
        if (!isProductImageUrl(image)) return [];
        try {
          const url = new URL(image, base);
          return url.protocol === "https:" || url.protocol === "http:"
            ? [url.toString()]
            : [];
        } catch {
          return [];
        }
      }),
    ),
  ];
}

type Variant = Product["variants"][number];

function schemaAttributes(variant: Variant, locale: Locale) {
  const attributes = variant.attributes;
  return {
    ...(attributes?.size ? { size: attributes.size } : {}),
    ...(attributes?.colour
      ? { color: localize(attributes.colour, locale) }
      : {}),
    ...(attributes?.material
      ? { material: localize(attributes.material, locale) }
      : {}),
  };
}

function validVariant(variant: Variant): boolean {
  return Boolean(
    variant.id && Number.isFinite(variant.price) && variant.price > 0,
  );
}

/** Never infer size, material, or a product identifier from a free-text label. */
export function productStructuredData(
  product: Product,
  locale: Locale,
  base: string,
  variantId?: string,
  brandName?: Localized,
  shippingZones: readonly { country: string; feeMinor: number }[] = [],
) {
  const variant = selectedProductVariant(product, variantId);
  if (product.sample || !variant || !validVariant(variant)) return null;
  const canonical = `${base}/${locale}${productPath(product)}`;
  const images = productImages(product, base, variant.id);
  const name = localize(product.name, locale);
  const description = localize(product.description, locale);
  const brand = {
    "@type": "Brand" as const,
    "@id": brandIdentity(base, product.brand),
    url: base + "/" + locale + housePath(product.brand),
    name: localize(
      brandName ??
        product.brandName ?? { en: product.brand, ar: product.brand },
      locale,
    ),
  };
  const packs = new Map(
    comparablePacks(product).map((row) => [row.variant.id, row]),
  );
  const attributesFor = (item: Variant) => {
    const attrs = schemaAttributes(item, locale),
      pack = packs.get(item.id);
    return pack && !attrs.size
      ? { ...attrs, size: pack.amount + " " + pack.unit }
      : attrs;
  };
  const selectionName = locale === "ar" ? "الاختيار" : "Selection";
  const describeVariant = (item: Variant) => {
    const url = `${base}${productVariantPath(product, item.id, locale)}`;
    const images = productImages(product, base, item.id);
    const selection = localize(item.label, locale);
    const attributes = variantAttributeEntries(item.attributes, locale);
    const details = [
      selection,
      ...attributes.map((entry) => `${entry.label}: ${entry.value}`),
    ]
      .filter(Boolean)
      .join(" · ");
    return {
      "@type": "Product" as const,
      "@id": `${canonical}#product-${encodeURIComponent(item.id)}`,
      url,
      name: details ? `${name} — ${details}` : name,
      description: details
        ? `${description} ${selectionName}: ${details}.`
        : description,
      ...(item.sku ? { sku: item.sku } : {}),
      ...(images.length ? { image: images } : {}),
      brand,
      ...attributesFor(item),
      additionalProperty: [
        ...(selection
          ? [
              {
                "@type": "PropertyValue" as const,
                name: selectionName,
                value: selection,
              },
            ]
          : []),
        ...attributes.map((entry) => ({
          "@type": "PropertyValue" as const,
          name: entry.label,
          value: entry.value,
        })),
      ],
      offers: {
        "@type": "Offer" as const,
        "@id": `${url}#offer`,
        url,
        price: item.price,
        priceCurrency: "AED",
        seller: { "@id": base + "#organization" },
        ...(shippingZones.length
          ? {
              shippingDetails: shippingZones.map((zone) => ({
                "@type": "OfferShippingDetails",
                shippingDestination: {
                  "@type": "DefinedRegion",
                  addressCountry: zone.country,
                },
                shippingRate: {
                  "@type": "MonetaryAmount",
                  value: zone.feeMinor / 100,
                  currency: "AED",
                },
              })),
            }
          : {}),
        availability: item.available
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      },
    };
  };

  // Google's ProductGroup dimensions are narrower than merchant feed custom
  // options. Only emit a group when complete, supported facts distinguish all
  // variants; size/colour/material are never parsed from a display label.
  const values = product.variants.map(attributesFor);
  const dimensions = (["size", "color", "material"] as const).filter(
    (key) =>
      values.every((value) => Boolean(value[key])) &&
      new Set(values.map((value) => value[key])).size > 1,
  );
  const canGroup =
    product.variants.length > 1 &&
    dimensions.length > 0 &&
    product.variants.every((item) => validVariant(item) && Boolean(item.sku)) &&
    new Set(product.variants.map((item) => item.id)).size ===
      product.variants.length &&
    new Set(product.variants.map((item) => item.sku)).size ===
      product.variants.length &&
    new Set(
      values.map((value) =>
        JSON.stringify(dimensions.map((key) => value[key])),
      ),
    ).size === product.variants.length;

  if (canGroup)
    return {
      "@context": "https://schema.org",
      "@type": "ProductGroup" as const,
      "@id": `${canonical}#product-group`,
      url: canonical,
      name,
      description,
      productGroupID: product.id,
      brand,
      ...(images.length ? { image: images } : {}),
      variesBy: dimensions.map((key) => `https://schema.org/${key}`),
      hasVariant: product.variants.map(describeVariant),
    };
  return { "@context": "https://schema.org", ...describeVariant(variant) };
}
