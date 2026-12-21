import { comparablePacks } from "./pack-comparison";
import {
  categories,
  isLocale,
  localize,
  type Locale,
  type Product,
} from "./catalog";
import { isPublicSiteOrigin } from "./site";
import { productImages } from "./product-seo";
import { productPath, productVariantPath } from "./product-presentation";
import type { CatalogPageOptions, StoreCatalogPage } from "./store-catalog";

const MAX_PAGES = 40;
const MAX_BYTES = 4_000_000;
type ReadPage = (options: CatalogPageOptions) => Promise<StoreCatalogPage>;
type Variant = Product["variants"][number];

export class MerchantFeedUnavailable extends Error {
  constructor() {
    super("The merchant feed is not ready.");
    this.name = "MerchantFeedUnavailable";
  }
}

type FeedSettings = {
  indexable: boolean;
  checkoutEnabled: boolean;
  taxRateBps: number;
  pricesIncludeTax?: boolean;
  shippingFeeMinor?: number;
};
export function merchantFeedBlockers(settings: FeedSettings) {
  const issues: ("catalogue" | "checkout" | "tax" | "shipping")[] = [];
  if (!settings.indexable) issues.push("catalogue");
  if (!settings.checkoutEnabled) issues.push("checkout");
  if (
    !Number.isSafeInteger(settings.taxRateBps) ||
    settings.taxRateBps < 0 ||
    settings.taxRateBps > 10000 ||
    (settings.taxRateBps > 0 && settings.pricesIncludeTax !== true)
  )
    issues.push("tax");
  if (
    !Number.isSafeInteger(settings.shippingFeeMinor) ||
    Number(settings.shippingFeeMinor) < 0
  )
    issues.push("shipping");
  return issues;
}
export function merchantFeedReady(settings: FeedSettings) {
  return merchantFeedBlockers(settings).length === 0;
}

const plain = (value: string, maximum: number): string =>
  Array.from(value.toWellFormed().replace(/\s+/g, " ").trim())
    .slice(0, maximum)
    .join("");
const xml = (value: unknown): string =>
  String(value)
    .toWellFormed()
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
const tag = (name: string, value: unknown): string =>
  `<g:${name}>${xml(value)}</g:${name}>`;

function attributeValues(
  variant: Variant,
  locale: Locale,
): Record<string, string> {
  const attributes = variant.attributes;
  if (!attributes) return {};
  return {
    ...(attributes.size ? { size: attributes.size } : {}),
    ...(attributes.colour
      ? { color: localize(attributes.colour, locale) }
      : {}),
    ...(attributes.material
      ? { material: localize(attributes.material, locale) }
      : {}),
    ...(attributes.finish
      ? { finish: localize(attributes.finish, locale) }
      : {}),
    ...(attributes.lengthCm ? { length: `${attributes.lengthCm} cm` } : {}),
    ...(attributes.volumeMl ? { volume: `${attributes.volumeMl} ml` } : {}),
    ...(attributes.weightG ? { weight: `${attributes.weightG} g` } : {}),
  };
}

function attributeName(name: string, locale: Locale): string {
  if (locale === "en") return name;
  return (
    (
      {
        size: "المقاس",
        color: "اللون",
        material: "الخامة",
        finish: "التشطيب",
        length: "الطول",
        volume: "الحجم",
        weight: "الوزن",
      } as Record<string, string>
    )[name] ?? name
  );
}

function productDetail(name: string, value: string): string {
  return `<g:product_detail>${tag("attribute_name", name)}${tag("attribute_value", value)}</g:product_detail>`;
}

export type FeedIssue =
  | "sample"
  | "copy"
  | "options"
  | "photo"
  | "sku"
  | "identity"
  | "price"
  | "empty";
type Exclusion = { variant?: string; issue: FeedIssue };
export function inspectFeedProduct(
  product: Product,
  locale: Locale,
  base: string,
) {
  const excluded: Exclusion[] = [];
  // Exercise the exact item renderer without publishing XML or inventing a shipping quote.
  const count = feedItems(product, locale, base, 0, excluded).length;
  return { count, excluded };
}
function feedItems(
  product: Product,
  locale: Locale,
  base: string,
  shippingFeeMinor: number,
  excluded?: Exclusion[],
): string[] {
  const skip = (issue: FeedIssue, variant?: string): string[] => {
    excluded?.push({ issue, variant });
    return [];
  };
  if (product.sample) return skip("sample");
  if (!product.variants.length) return skip("empty");
  const name = plain(localize(product.name, locale), 150);
  const description = plain(localize(product.description, locale), 5000);
  if (!name || !description) return skip("copy");
  const labels = product.variants.map((variant) =>
    plain(localize(variant.label, locale), 250),
  );
  const uniqueLabels =
    labels.every(Boolean) && new Set(labels).size === labels.length;
  const packs = new Map(
    comparablePacks(product).map((row) => [row.variant.id, row]),
  );
  const values = product.variants.map((variant) => {
    const attributes = attributeValues(variant, locale),
      pack = packs.get(variant.id);
    if (pack && !attributes.size)
      attributes.size = pack.amount + " " + pack.unit;
    return attributes;
  });
  const dimensions = Object.keys(values[0] ?? {}).filter(
    (key) =>
      values.every((value) => Boolean(value[key])) &&
      new Set(values.map((value) => value[key])).size > 1,
  );
  const uniqueAttributes =
    dimensions.length > 0 &&
    new Set(
      values.map((value) =>
        JSON.stringify(dimensions.map((key) => value[key])),
      ),
    ).size === product.variants.length;
  // Every multi-SKU product needs truthful, distinct option combinations. An
  // ambiguous catalogue record is withheld until the merchant completes it.
  const grouped = product.variants.length > 1;
  if (
    grouped &&
    (!product.id ||
      product.id.length > 50 ||
      (!uniqueLabels && !uniqueAttributes))
  )
    return skip("options");
  const brand = product.brandName
    ? plain(localize(product.brandName, locale), 70)
    : "";
  const category = categories.find((item) => item.id === product.category);
  return product.variants.flatMap((variant, index) => {
    // An exact option photo replaces the shared gallery; it never inherits
    // unrelated colours or other variants as additional feed images.
    const images = productImages(product, base, variant.id).filter((value) => {
      const image = new URL(value);
      return !(image.origin === base && image.pathname.startsWith("/images/"));
    });
    const ref = variant.sku?.trim() || variant.id;
    const issues: FeedIssue[] = [];
    if (!images.length) issues.push("photo");
    if (!variant.sku?.trim()) issues.push("sku");
    if (!variant.id?.trim() || variant.id.length > 50) issues.push("identity");
    if (
      !Number.isSafeInteger(Math.round(variant.price * 100)) ||
      Math.round(variant.price * 100) <= 0
    )
      issues.push("price");
    if (issues.length) {
      for (const issue of issues) skip(issue, ref);
      return [];
    }
    const selection = uniqueLabels
      ? labels[index]
      : dimensions
          .map((key) => `${attributeName(key, locale)}: ${values[index][key]}`)
          .join(", ");
    const suffix = plain(selection, 90);
    const title = grouped
      ? `${plain(name, 147 - Array.from(suffix).length)} — ${suffix}`
      : name;
    const url = `${base}${productVariantPath(product, variant.id, locale)}`;
    const variantOptions = grouped
      ? [
          ...(uniqueLabels
            ? [
                `<g:variant_option>${tag("name", locale === "ar" ? "الاختيار" : "Selection")}${tag("value", labels[index])}</g:variant_option>`,
              ]
            : []),
          ...dimensions.map(
            (dimension) =>
              `<g:variant_option>${tag("name", attributeName(dimension, locale))}${tag("value", values[index][dimension])}</g:variant_option>`,
          ),
        ].join("")
      : "";
    return [
      `<item>${[
        // Stable native identifiers are the same in both languages. SKU is also
        // supplied explicitly; it is never misrepresented as a GTIN or an MPN.
        tag("id", variant.id),
        tag("title", title),
        tag("description", description),
        tag("link", url),
        tag("canonical_link", `${base}/${locale}${productPath(product)}`),
        tag("image_link", images[0]),
        ...images
          .slice(1, 11)
          .map((image) => tag("additional_image_link", image)),
        tag("availability", variant.available ? "in_stock" : "out_of_stock"),
        tag("price", `${variant.price.toFixed(2)} AED`),
        ...(brand ? [tag("brand", brand)] : []),
        ...(category
          ? [tag("product_type", localize(category.name, locale))]
          : []),
        productDetail("SKU", variant.sku!.trim()),
        ...Object.entries(values[index]).map(([key, value]) =>
          ["size", "color", "material"].includes(key)
            ? tag(key, value)
            : productDetail(attributeName(key, locale), value),
        ),
        ...(grouped
          ? [
              tag("item_group_id", product.id),
              tag("item_group_title", name),
              variantOptions,
            ]
          : []),
        `<g:shipping>${tag("country", "AE")}${tag("price", `${(shippingFeeMinor / 100).toFixed(2)} AED`)}</g:shipping>`,
      ].join("")}</item>`,
    ];
  });
}

/** Complete, bounded native catalogue export; transient failures never emit a partial feed. */
export async function buildGoogleFeed({
  locale,
  base,
  shippingFeeMinor,
  readPage,
}: {
  locale: Locale;
  base: string;
  shippingFeeMinor: number;
  readPage: ReadPage;
}): Promise<string> {
  if (
    !isLocale(locale) ||
    !isPublicSiteOrigin(base) ||
    !Number.isSafeInteger(shippingFeeMinor) ||
    shippingFeeMinor < 0
  )
    throw new MerchantFeedUnavailable();
  const seenProducts = new Set<string>();
  const seenVariants = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenSkus = new Set<string>();
  const seenCursors = new Set<string>();
  const items: string[] = [];
  let after: string | undefined;
  let bytes = 0;
  let complete = false;
  for (let page = 0; page < MAX_PAGES; page++) {
    const result = await readPage({
      locale,
      first: 50,
      after,
      includeVariants: true,
    });
    for (const product of result.products) {
      if (!product.id || seenProducts.has(product.id))
        throw new MerchantFeedUnavailable();
      seenProducts.add(product.id);
      if (product.sample) continue;
      // A feed must resolve to exactly one native product and SKU identity.
      // The database has unique constraints; reject inconsistent read projections
      // too, including across pages, rather than exporting ambiguous records.
      if (!product.slug || seenSlugs.has(product.slug))
        throw new MerchantFeedUnavailable();
      seenSlugs.add(product.slug);
      for (const variant of product.variants) {
        if (seenVariants.has(variant.id)) throw new MerchantFeedUnavailable();
        seenVariants.add(variant.id);
        const sku = variant.sku?.trim();
        if (sku) {
          if (seenSkus.has(sku)) throw new MerchantFeedUnavailable();
          seenSkus.add(sku);
        }
      }
      const next = feedItems(product, locale, base, shippingFeeMinor);
      for (const item of next) {
        bytes += new TextEncoder().encode(item).byteLength;
        if (bytes > MAX_BYTES) throw new MerchantFeedUnavailable();
        items.push(item);
      }
    }
    if (!result.pageInfo.hasNextPage) {
      complete = true;
      break;
    }
    const cursor = result.pageInfo.endCursor;
    if (!cursor || seenCursors.has(cursor)) throw new MerchantFeedUnavailable();
    seenCursors.add(cursor);
    after = cursor;
  }
  if (!complete || !items.length) throw new MerchantFeedUnavailable();
  const title =
    locale === "ar" ? "منتجات السوق العربي" : "Arabian SouQ products";
  const description =
    locale === "ar"
      ? "بيانات المنتجات والأسعار والتوفر الحالية"
      : "Current product details, prices and availability";
  const document = `<?xml version="1.0" encoding="UTF-8"?><rss xmlns:g="http://base.google.com/ns/1.0" version="2.0"><channel><title>${xml(title)}</title><link>${xml(`${base}/${locale}`)}</link><description>${xml(description)}</description>${items.join("")}</channel></rss>`;
  if (new TextEncoder().encode(document).byteLength > MAX_BYTES)
    throw new MerchantFeedUnavailable();
  return document;
}

export async function googleFeedResponse(
  locale: string,
  read: (locale: Locale) => Promise<string>,
): Promise<Response> {
  const headers = {
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };
  if (!isLocale(locale))
    return new Response("Feed not found.", { status: 404, headers });
  try {
    return new Response(await read(locale), {
      headers: {
        ...headers,
        "Content-Type": "application/xml; charset=utf-8",
        "Content-Disposition": `inline; filename="arabian-souq-${locale}.xml"`,
      },
    });
  } catch {
    return new Response("The product feed is not ready. Please retry later.", {
      status: 503,
      headers: {
        ...headers,
        "Content-Type": "text/plain; charset=utf-8",
        "Retry-After": "300",
      },
    });
  }
}
