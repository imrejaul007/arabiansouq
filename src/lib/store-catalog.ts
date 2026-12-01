import "server-only";
import {
  products as sampleProducts,
  isLocale,
  type Product,
  type Locale,
} from "./catalog";
import {
  getCommerceStatus,
  getProducts,
  getProductByHandle,
} from "./commerce/shopify";
import { CommerceError } from "./commerce/errors";
import type {
  CatalogResult,
  CommerceStatus,
  ShopifyProduct,
} from "./commerce/types";

/**
 * Admin contract: prefer the canonical Shopify product types fragrance, oud,
 * fashion, jewellery and gifts, and vendors Al Mutalib, 10 Stone, Al Rida or
 * Arabian Souq. The explicit aliases below support existing catalog imports.
 * Classification never infers a type or vendor from product names or substrings.
 * Unknown types/vendors are excluded until their admin data is corrected.
 */
const CATEGORY_ALIASES: Record<Product["category"], readonly string[]> = {
  fragrance: [
    "fragrance",
    "fragrances",
    "arabian fragrance",
    "perfume",
    "perfumes",
    "attar",
    "attars",
    "mukhallat",
    "perfume oil",
    "perfume oils",
    "عطور",
    "العطور",
    "العطور العربية",
    "عطر",
    "العطور الزيتية",
  ],
  oud: [
    "oud",
    "agarwood",
    "bakhoor",
    "bukhoor",
    "oud & bakhoor",
    "oud and bakhoor",
    "dehn al oud",
    "dehnal oud",
    "عود",
    "العود",
    "بخور",
    "البخور",
    "العود والبخور",
    "دهن العود",
  ],
  fashion: [
    "fashion",
    "apparel",
    "clothing",
    "dress",
    "dresses",
    "arabian dress",
    "abaya",
    "abayas",
    "jalabiya",
    "jalabiyas",
    "thobe",
    "kandura",
    "أزياء",
    "الأزياء",
    "الأزياء العربية",
    "ملابس",
    "الملابس",
    "عباية",
    "عبايات",
    "جلابية",
    "جلابيات",
    "ثوب",
    "ثياب",
    "كندورة",
  ],
  jewellery: [
    "jewellery",
    "jewelry",
    "ring",
    "rings",
    "necklace",
    "necklaces",
    "bracelet",
    "bracelets",
    "earrings",
    "مجوهرات",
    "المجوهرات",
    "حلي",
    "الحلي",
  ],
  gifts: [
    "gifts",
    "gift",
    "gift set",
    "gift sets",
    "gifting",
    "هدايا",
    "الهدايا",
    "هدية",
    "أطقم الهدايا",
  ],
};
const BRAND_ALIASES: Record<Product["brand"], readonly string[]> = {
  "al-mutalib": ["Al Mutalib", "Al-Mutalib", "Al Mutalib Oils", "المطالب"],
  "10-stone": ["10 Stone", "10-Stone", "10 ستون", "١٠ ستون"],
  "al-rida": ["Al Rida", "Al-Rida", "الرضا"],
  "arabian-souq": ["Arabian Souq", "Arabian-Souq", "السوق العربي"],
};

const normalizeKey = (value: string) =>
  value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
function aliasMap<T extends string>(
  values: Record<T, readonly string[]>,
): Map<string, T> {
  return new Map(
    (Object.entries(values) as Array<[T, readonly string[]]>).flatMap(
      ([id, aliases]) =>
        aliases.map((alias) => [normalizeKey(alias), id] as const),
    ),
  );
}
const categoryMap = aliasMap(CATEGORY_ALIASES);
const brandMap = aliasMap(BRAND_ALIASES);

function amountInAED(money: { amount: string; currencyCode: string }): number {
  const amount = Number(money?.amount);
  if (
    money?.currencyCode !== "AED" ||
    typeof money.amount !== "string" ||
    !money.amount.trim() ||
    !Number.isFinite(amount) ||
    amount < 0
  ) {
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  }
  return amount;
}

/** Shopify has already localized this response using @inContext(language). */
export function normalizeStoreProduct(
  p: ShopifyProduct,
  locale: Locale,
): Product | null {
  if (!isLocale(locale)) throw new CommerceError("INVALID_INPUT");
  const category =
    typeof p.productType === "string"
      ? categoryMap.get(normalizeKey(p.productType))
      : undefined;
  const brand =
    typeof p.vendor === "string"
      ? brandMap.get(normalizeKey(p.vendor))
      : undefined;
  if (!category || !brand) return null;
  const price = amountInAED(p.priceRange.minVariantPrice);
  amountInAED(p.priceRange.maxVariantPrice);
  const localized = (value: string) => ({ en: value, ar: value });
  return {
    id: p.id,
    slug: p.handle,
    name: localized(p.title),
    brand,
    category,
    description: localized(p.description),
    story: localized(p.description),
    price,
    image: p.featuredImage?.url || "/images/architecture.webp",
    gallery: p.images.map((image) => image.url),
    specs: [
      { label: { en: "Brand", ar: "العلامة" }, value: localized(p.vendor) },
    ],
    variants: p.variants.map((variant) => ({
      id: variant.id,
      label: localized(variant.title),
      price: amountInAED(variant.price),
      available: p.availableForSale && variant.availableForSale,
      shopifyVariantId: variant.id,
    })),
    sample: false,
    featured: true,
  };
}

export interface CatalogPageOptions {
  locale: Locale;
  first?: number;
  after?: string;
  /** Provider search query, e.g. product_type:fragrance or vendor:"Al Mutalib". */
  query?: string;
  sortKey?: "RELEVANCE" | "TITLE" | "PRICE";
  reverse?: boolean;
}
export interface StoreCatalogPage {
  products: Product[];
  pageInfo: CatalogResult["pageInfo"];
}
export interface StoreCatalogProvider {
  getCommerceStatus: () => CommerceStatus;
  getProducts: (options: CatalogPageOptions) => Promise<CatalogResult>;
  getProductByHandle: (
    slug: string,
    locale: Locale,
  ) => Promise<ShopifyProduct | null>;
}

function pageOptions(
  options: CatalogPageOptions,
): Required<Pick<CatalogPageOptions, "locale" | "first">> &
  Pick<CatalogPageOptions, "after" | "query" | "sortKey" | "reverse"> {
  const { locale, first = 24, after, query, sortKey, reverse } = options;
  if (
    !isLocale(locale) ||
    !Number.isSafeInteger(first) ||
    first < 1 ||
    first > 50 ||
    (after !== undefined &&
      (typeof after !== "string" || after.length > 1024)) ||
    (query !== undefined &&
      (typeof query !== "string" || query.length > 200)) ||
    (sortKey !== undefined &&
      !["RELEVANCE", "TITLE", "PRICE"].includes(sortKey)) ||
    (reverse !== undefined && typeof reverse !== "boolean")
  ) {
    throw new CommerceError("INVALID_INPUT");
  }
  return {
    locale,
    first,
    after: after || undefined,
    query: query?.trim() || undefined,
    ...(sortKey ? { sortKey } : {}),
    ...(reverse !== undefined ? { reverse } : {}),
  };
}

/**
 * Preview supports natural-language terms and exact vendor/product_type filters
 * joined with AND. It does not claim to implement Shopify's full query language.
 */
function previewMatches(product: Product, query?: string): boolean {
  if (!query) return true;
  let fieldsMatch = true;
  let remainder = query.replace(
    /\b(vendor|product_type):(?:"((?:\\.|[^"\\])*)"|([^\s]+))/gi,
    (
      _match,
      field: string,
      quoted: string | undefined,
      bare: string | undefined,
    ) => {
      const value = normalizeKey(
        (quoted ?? bare ?? "").replace(/\\(["\\])/g, "$1"),
      );
      if (field.toLowerCase() === "vendor")
        fieldsMatch = fieldsMatch && brandMap.get(value) === product.brand;
      else
        fieldsMatch =
          fieldsMatch && categoryMap.get(value) === product.category;
      return "";
    },
  );
  const priceChecks: Array<(price: number) => boolean> = [];
  remainder = remainder.replace(
    /variants\.price:(>=|<=|>|<)(\d+(?:\.\d+)?)/g,
    (_match, operator: string, raw: string) => {
      const limit = Number(raw);
      priceChecks.push((price) =>
        operator === ">="
          ? price >= limit
          : operator === "<="
            ? price <= limit
            : operator === ">"
              ? price > limit
              : price < limit,
      );
      return "";
    },
  );
  if (
    priceChecks.length &&
    !product.variants.some((variant) =>
      priceChecks.every((check) => check(variant.price)),
    )
  )
    return false;
  if (!fieldsMatch) return false;
  const terms = normalizeKey(
    remainder.replace(/\bAND\b/g, " ").replace(/"/g, ""),
  )
    .split(" ")
    .filter(Boolean);
  const haystack = normalizeKey(
    [
      product.name.en,
      product.name.ar,
      product.description.en,
      product.description.ar,
      product.category,
      ...CATEGORY_ALIASES[product.category],
      ...BRAND_ALIASES[product.brand],
    ].join(" "),
  );
  return terms.every((term) => haystack.includes(term));
}

function previewPage(
  products: readonly Product[],
  options: ReturnType<typeof pageOptions>,
): StoreCatalogPage {
  let offset = 0;
  if (options.after) {
    const match = /^preview:(0|[1-9]\d*)$/.exec(options.after);
    if (!match || !Number.isSafeInteger(Number(match[1])))
      throw new CommerceError("INVALID_INPUT");
    offset = Number(match[1]);
  }
  const matching = products.filter((product) =>
    previewMatches(product, options.query),
  );
  if (options.sortKey === "PRICE") matching.sort((a, b) => a.price - b.price);
  if (options.sortKey === "TITLE")
    matching.sort((a, b) =>
      a.name[options.locale].localeCompare(
        b.name[options.locale],
        options.locale,
      ),
    );
  if (options.reverse) matching.reverse();
  const page = matching.slice(offset, offset + options.first);
  const nextOffset = offset + page.length;
  return {
    products: page,
    pageInfo: {
      hasNextPage: nextOffset < matching.length,
      endCursor: page.length ? "preview:" + nextOffset : null,
    },
  };
}

/** Injectable transport for tests; production uses only the server-only adapter. */
export function createStoreCatalog(
  provider: StoreCatalogProvider,
  previewProducts: readonly Product[] = sampleProducts,
) {
  async function getCatalogPage(
    options: CatalogPageOptions,
  ): Promise<StoreCatalogPage> {
    const validated = pageOptions(options);
    if (!provider.getCommerceStatus().configured)
      return previewPage(previewProducts, validated);
    // Exactly one bounded provider page; never scan ahead to fill rejected items.
    const result = await provider.getProducts(validated);
    return {
      products: result.products
        .map((product) => normalizeStoreProduct(product, validated.locale))
        .filter((product): product is Product => product !== null),
      pageInfo: result.pageInfo,
    };
  }

  async function getCatalog(
    locale: Locale,
    limit = 24,
    query?: string,
  ): Promise<Product[]> {
    return (await getCatalogPage({ locale, first: limit, query })).products;
  }

  async function getStoreProduct(
    slug: string,
    locale: Locale,
  ): Promise<Product | null> {
    if (
      !isLocale(locale) ||
      !slug ||
      slug.length > 200 ||
      /[\u0000-\u001F/\\]/.test(slug)
    )
      throw new CommerceError("INVALID_INPUT");
    if (!provider.getCommerceStatus().configured)
      return previewProducts.find((product) => product.slug === slug) || null;
    const result = await provider.getProductByHandle(slug, locale);
    if (!result) return null;
    const product = normalizeStoreProduct(result, locale);
    if (!product) return null;
    // The current provider query returns at most 100 variants. A product page
    // must fail closed rather than hide purchasable sizes/colours after that page.
    if (
      !result.variantsPageInfo ||
      result.variantsPageInfo.hasNextPage ||
      result.variants.length === 0
    ) {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
    return product;
  }

  return { getCatalogPage, getCatalog, getStoreProduct };
}

const catalog = createStoreCatalog({
  getCommerceStatus,
  getProducts,
  getProductByHandle,
});
export const getCatalogPage = catalog.getCatalogPage;
export const getCatalog = catalog.getCatalog;
export const getStoreProduct = catalog.getStoreProduct;
