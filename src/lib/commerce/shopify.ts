import "server-only";

import { isIP } from "node:net";
import { CommerceError } from "./errors";
import { CATALOG_QUERY, CHECKOUT_MUTATION, PRODUCT_QUERY } from "./queries";
import { parseCheckoutInput } from "./validation";
import type {
  BuyerContext,
  CatalogOptions,
  CatalogResult,
  CheckoutInput,
  CommerceLocale,
  CommerceStatus,
  ShopifyImage,
  ShopifyProduct,
  ShopifyVariant,
} from "./types";

export const DEFAULT_SHOPIFY_API_VERSION = "2026-10";

export interface CommerceEnvironment {
  [key: string]: string | undefined;
  SHOPIFY_STORE_DOMAIN?: string;
  SHOPIFY_STOREFRONT_ACCESS_TOKEN?: string;
  SHOPIFY_API_VERSION?: string;
  SHOPIFY_MARKET_COUNTRY?: string;
  SHOPIFY_CHECKOUT_DOMAIN?: string;
  COMMERCE_CHECKOUT_ENABLED?: string;
}

interface ShopifyConfiguration {
  domain: string;
  token: string;
  version: string;
  country: string;
  checkoutHost: string | null;
}

interface GraphQLResult<T> {
  data?: T;
  errors?: unknown[];
}
type RawProduct = Omit<
  ShopifyProduct,
  "images" | "variants" | "variantsPageInfo"
> & {
  images: { nodes: ShopifyImage[] };
  variants: {
    nodes: ShopifyVariant[];
    pageInfo: ShopifyProduct["variantsPageInfo"];
  };
};

function configuration(env: CommerceEnvironment): ShopifyConfiguration | null {
  const domain = env.SHOPIFY_STORE_DOMAIN?.trim().toLowerCase();
  const token = env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  const version =
    env.SHOPIFY_API_VERSION?.trim() || DEFAULT_SHOPIFY_API_VERSION;
  const country = env.SHOPIFY_MARKET_COUNTRY?.trim().toUpperCase() || "AE";
  const checkoutHost =
    env.SHOPIFY_CHECKOUT_DOMAIN?.trim().toLowerCase() || null;
  if (
    !domain ||
    !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.myshopify\.com$/.test(domain)
  )
    return null;
  if (!token || token.length < 16 || /\s/.test(token)) return null;
  if (!/^20\d{2}-(01|04|07|10)$/.test(version) || !/^[A-Z]{2}$/.test(country))
    return null;
  if (
    checkoutHost &&
    (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(checkoutHost) ||
      checkoutHost.includes(".."))
  )
    return null;
  return { domain, token, version, country, checkoutHost };
}

function normalizeProduct(product: RawProduct): ShopifyProduct {
  if (
    !product ||
    typeof product.id !== "string" ||
    typeof product.handle !== "string" ||
    typeof product.title !== "string" ||
    !Array.isArray(product.images?.nodes) ||
    !Array.isArray(product.variants?.nodes) ||
    !product.priceRange?.minVariantPrice ||
    !product.priceRange?.maxVariantPrice ||
    !product.variants.pageInfo
  ) {
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  }
  return {
    ...product,
    images: product.images.nodes,
    variants: product.variants.nodes,
    variantsPageInfo: product.variants.pageInfo,
  };
}

function validateCheckoutUrl(
  value: unknown,
  config: ShopifyConfiguration,
): string {
  if (typeof value !== "string")
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  try {
    const url = new URL(value);
    const hosts = new Set(
      [config.domain, "checkout.shopify.com", config.checkoutHost].filter(
        Boolean,
      ),
    );
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      !hosts.has(url.hostname)
    ) {
      throw new Error("Invalid checkout destination");
    }
    return url.toString();
  } catch {
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  }
}

/** Factory supports deterministic transport tests. The exported instance stays server-only. */
export function createShopifyCommerceAdapter(
  env: CommerceEnvironment,
  fetcher: typeof fetch = fetch,
) {
  const config = configuration(env);

  function getCommerceStatus(): CommerceStatus {
    return {
      configured: Boolean(config),
      checkoutEnabled: Boolean(
        config && env.COMMERCE_CHECKOUT_ENABLED === "true",
      ),
      provider: "shopify",
    };
  }

  async function request<T>(
    query: string,
    variables: Record<string, unknown>,
    context: BuyerContext = {},
  ): Promise<T> {
    if (!config) throw new CommerceError("COMMERCE_UNAVAILABLE");
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "Shopify-Storefront-Private-Token": config.token,
    };
    if (context.buyerIp && isIP(context.buyerIp))
      headers["Shopify-Storefront-Buyer-IP"] = context.buyerIp;

    try {
      const response = await fetcher(
        `https://${config.domain}/api/${config.version}/graphql.json`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({ query, variables }),
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(10_000),
        },
      );
      if (!response.ok) throw new CommerceError("PROVIDER_UNAVAILABLE");
      const actualVersion = response.headers.get("x-shopify-api-version");
      if (actualVersion && actualVersion !== config.version)
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      const result = (await response.json()) as GraphQLResult<T>;
      if (!result || result.errors?.length || !result.data)
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      return result.data;
    } catch (error) {
      if (error instanceof CommerceError) throw error;
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
  }

  async function getProducts(
    options: CatalogOptions = {},
    context: BuyerContext = {},
  ): Promise<CatalogResult> {
    if (!config) throw new CommerceError("COMMERCE_UNAVAILABLE");
    const {
      locale = "ar",
      first = 24,
      after,
      query,
      sortKey = "TITLE",
      reverse = false,
    } = options;
    if (
      (locale !== "ar" && locale !== "en") ||
      !Number.isInteger(first) ||
      first < 1 ||
      first > 50 ||
      (after !== undefined &&
        (typeof after !== "string" || after.length > 1024)) ||
      (query !== undefined &&
        (typeof query !== "string" || query.length > 200)) ||
      !["RELEVANCE", "TITLE", "PRICE"].includes(sortKey) ||
      typeof reverse !== "boolean"
    ) {
      throw new CommerceError("INVALID_INPUT");
    }
    const data = await request<{
      products: { nodes: RawProduct[]; pageInfo: CatalogResult["pageInfo"] };
    }>(
      CATALOG_QUERY,
      {
        first,
        after: after || null,
        query: query || null,
        language: locale.toUpperCase(),
        country: config.country,
        sortKey: sortKey === "RELEVANCE" && !query?.trim() ? "TITLE" : sortKey,
        reverse,
      },
      context,
    );
    if (!Array.isArray(data.products?.nodes) || !data.products.pageInfo)
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    return {
      products: data.products.nodes.map(normalizeProduct),
      pageInfo: data.products.pageInfo,
    };
  }

  async function getProductByHandle(
    handle: string,
    locale: CommerceLocale = "ar",
    context: BuyerContext = {},
  ): Promise<ShopifyProduct | null> {
    if (!config) throw new CommerceError("COMMERCE_UNAVAILABLE");
    if (
      typeof handle !== "string" ||
      !handle ||
      handle.length > 200 ||
      /[\u0000-\u001F\/\\]/.test(handle) ||
      (locale !== "ar" && locale !== "en")
    )
      throw new CommerceError("INVALID_INPUT");
    const data = await request<{ product: RawProduct | null }>(
      PRODUCT_QUERY,
      {
        handle,
        language: locale.toUpperCase(),
        country: config.country,
      },
      context,
    );
    if (data.product === undefined)
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    return data.product ? normalizeProduct(data.product) : null;
  }

  async function createHostedCheckout(
    value: CheckoutInput,
    context: BuyerContext = {},
  ): Promise<{ checkoutUrl: string }> {
    if (!config) throw new CommerceError("COMMERCE_UNAVAILABLE");
    if (!getCommerceStatus().checkoutEnabled)
      throw new CommerceError("CHECKOUT_DISABLED");
    const input = parseCheckoutInput(value);
    const result = await request<{
      cartCreate: {
        cart: null | {
          checkoutUrl: string;
          totalQuantity: number;
          lines: {
            nodes: Array<{
              quantity: number;
              merchandise: { id: string; availableForSale: boolean };
            }>;
          };
        };
        userErrors: Array<{ code: string | null }>;
        warnings: Array<{ code: string }>;
      };
    }>(
      CHECKOUT_MUTATION,
      {
        language: input.locale.toUpperCase(),
        input: {
          lines: input.lines.map(({ variantId, quantity }) => ({
            merchandiseId: variantId,
            quantity,
          })),
          buyerIdentity: { countryCode: config.country },
          attributes: [
            { key: "storefront", value: "arabian-souq" },
            { key: "language", value: input.locale },
            ...(input.giftNote
              ? [{ key: "gift_note", value: input.giftNote }]
              : []),
          ],
        },
      },
      context,
    );

    const created = result.cartCreate;
    if (
      !created ||
      !Array.isArray(created.userErrors) ||
      !Array.isArray(created.warnings)
    ) {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
    if (created.userErrors.length || created.warnings.length)
      throw new CommerceError("CART_CHANGED");
    const cart = created.cart;
    if (!cart || !Array.isArray(cart.lines?.nodes))
      throw new CommerceError("PROVIDER_UNAVAILABLE");

    // Shopify can reject/remove/change a requested line. Never silently redirect to a partial cart.
    const expected = new Map(
      input.lines.map((line) => [line.variantId, line.quantity]),
    );
    const actual = new Map<string, number>();
    for (const line of cart.lines.nodes) {
      if (
        !line.merchandise?.availableForSale ||
        !Number.isSafeInteger(line.quantity) ||
        line.quantity < 1
      ) {
        throw new CommerceError("CART_CHANGED");
      }
      actual.set(
        line.merchandise.id,
        (actual.get(line.merchandise.id) ?? 0) + line.quantity,
      );
    }
    const expectedTotal = input.lines.reduce(
      (sum, line) => sum + line.quantity,
      0,
    );
    if (
      cart.totalQuantity !== expectedTotal ||
      actual.size !== expected.size ||
      [...expected].some(([id, quantity]) => actual.get(id) !== quantity)
    ) {
      throw new CommerceError("CART_CHANGED");
    }
    return { checkoutUrl: validateCheckoutUrl(cart.checkoutUrl, config) };
  }

  return {
    getCommerceStatus,
    getProducts,
    getProductByHandle,
    createHostedCheckout,
  };
}

function adapter() {
  return createShopifyCommerceAdapter(process.env);
}

export function getCommerceStatus(): CommerceStatus {
  return adapter().getCommerceStatus();
}
export const getProducts = (
  options?: Parameters<
    ReturnType<typeof createShopifyCommerceAdapter>["getProducts"]
  >[0],
  context?: BuyerContext,
) => adapter().getProducts(options, context);
export const getProductByHandle = (
  handle: string,
  locale?: CommerceLocale,
  context?: BuyerContext,
) => adapter().getProductByHandle(handle, locale, context);
export const createHostedCheckout = (
  input: CheckoutInput,
  context?: BuyerContext,
) => adapter().createHostedCheckout(input, context);
