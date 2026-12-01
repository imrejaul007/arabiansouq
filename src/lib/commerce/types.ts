export type CommerceLocale = "ar" | "en";

export interface Money {
  /** Decimal string supplied by Shopify. Do not calculate checkout totals in JS. */
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: Array<{ name: string; value: string }>;
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  productType: string;
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  images: ShopifyImage[];
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  variants: ShopifyVariant[];
  /** Do not assume the first page contains every variant. */
  variantsPageInfo: { hasNextPage: boolean; endCursor: string | null };
  seo: { title: string | null; description: string | null };
}

export interface CatalogResult {
  products: ShopifyProduct[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
}

export type CatalogSortKey = "RELEVANCE" | "TITLE" | "PRICE";
export interface CatalogOptions {
  locale?: CommerceLocale;
  first?: number;
  after?: string;
  query?: string;
  sortKey?: CatalogSortKey;
  reverse?: boolean;
}

export interface CheckoutInput {
  lines: Array<{ variantId: string; quantity: number }>;
  locale: CommerceLocale;
  giftNote?: string;
}

export interface CommerceStatus {
  configured: boolean;
  checkoutEnabled: boolean;
  provider: "shopify";
}

export interface BuyerContext {
  buyerIp?: string;
}
