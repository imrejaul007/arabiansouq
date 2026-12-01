import "server-only";
import { AdminError } from "./errors";
import { ADMIN_OVERVIEW_QUERY, ADMIN_PRODUCT_STATUS_MUTATION } from "./queries";

export interface AdminCommerceEnvironment {
  [key: string]: string | undefined;
  SHOPIFY_STORE_DOMAIN?: string;
  SHOPIFY_ADMIN_ACCESS_TOKEN?: string;
  SHOPIFY_API_VERSION?: string;
}
export type ProductStatus = "ACTIVE" | "DRAFT" | "ARCHIVED";
export interface AdminProduct {
  id: string;
  title: string;
  status: ProductStatus;
  totalInventory: number;
}
export interface AdminOrder {
  id: string;
  name: string;
  createdAt: string;
  financialStatus: string | null;
  total: { amount: string; currencyCode: string };
}
export interface AdminCount {
  count: number;
  precision: "EXACT" | "AT_LEAST";
}
export interface AdminOverview {
  products: AdminProduct[];
  orders: AdminOrder[];
  counts: { products: AdminCount; orders: AdminCount };
  ordersWindowDays: 60;
  nativeAdminUrl: string;
}

function storeDomain(env: AdminCommerceEnvironment) {
  const domain = env.SHOPIFY_STORE_DOMAIN?.trim().toLowerCase();
  return domain &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.myshopify\.com$/.test(domain)
    ? domain
    : null;
}

function configuration(env: AdminCommerceEnvironment) {
  const domain = storeDomain(env);
  const token = env.SHOPIFY_ADMIN_ACCESS_TOKEN?.trim();
  const version = env.SHOPIFY_API_VERSION?.trim() || "2026-10";
  return domain &&
    token &&
    token.length >= 16 &&
    !/\s/.test(token) &&
    /^20\d{2}-(01|04|07|10)$/.test(version)
    ? { domain, token, version }
    : null;
}

export function isAdminCommerceConfigured(
  env: AdminCommerceEnvironment = process.env,
): boolean {
  return Boolean(configuration(env));
}

export function nativeAdminLinks(env: AdminCommerceEnvironment = process.env) {
  const domain = storeDomain(env);
  if (!domain) return null;
  const home = `https://admin.shopify.com/store/${domain.slice(0, -".myshopify.com".length)}`;
  return {
    home,
    products: `${home}/products`,
    orders: `${home}/orders`,
    customers: `${home}/customers`,
    discounts: `${home}/discounts`,
    settings: `${home}/settings`,
  };
}

export function parseProductStatusUpdate(value: unknown): {
  productId: string;
  status: ProductStatus;
} {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new AdminError("INVALID_INPUT", 400);
  const data = value as Record<string, unknown>;
  if (
    Object.keys(data).some((key) => key !== "productId" && key !== "status") ||
    typeof data.productId !== "string" ||
    !/^gid:\/\/shopify\/Product\/[1-9][0-9]{0,24}$/.test(data.productId) ||
    typeof data.status !== "string" ||
    !["ACTIVE", "DRAFT", "ARCHIVED"].includes(data.status)
  )
    throw new AdminError("INVALID_INPUT", 400);
  return { productId: data.productId, status: data.status as ProductStatus };
}

export function createAdminCommerceAdapter(
  env: AdminCommerceEnvironment,
  fetcher: typeof fetch = fetch,
) {
  const config = configuration(env);

  async function request<T>(
    query: string,
    variables: Record<string, unknown>,
  ): Promise<T> {
    if (!config) throw new AdminError("UNAVAILABLE", 503);
    try {
      const response = await fetcher(
        `https://${config.domain}/admin/api/${config.version}/graphql.json`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Shopify-Access-Token": config.token,
          },
          body: JSON.stringify({ query, variables }),
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(10_000),
        },
      );
      if (!response.ok) throw new AdminError("PROVIDER_ERROR", 502);
      const version = response.headers.get("x-shopify-api-version");
      if (version && version !== config.version)
        throw new AdminError("PROVIDER_ERROR", 502);
      const body = (await response.json()) as { data?: T; errors?: unknown[] };
      if (!body?.data || body.errors?.length)
        throw new AdminError("PROVIDER_ERROR", 502);
      return body.data;
    } catch (error) {
      throw error instanceof AdminError
        ? error
        : new AdminError("PROVIDER_ERROR", 502);
    }
  }

  async function getOverview(): Promise<AdminOverview> {
    if (!config) throw new AdminError("UNAVAILABLE", 503);
    const since = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
    const data = await request<{
      products: { nodes: AdminProduct[] };
      orders: {
        nodes: Array<
          Omit<AdminOrder, "financialStatus" | "total"> & {
            displayFinancialStatus: string | null;
            currentTotalPriceSet: { shopMoney: AdminOrder["total"] };
          }
        >;
      };
      productsCount: AdminCount;
      ordersCount: AdminCount;
    }>(ADMIN_OVERVIEW_QUERY, { ordersQuery: `created_at:>='${since}'` });
    if (
      !Array.isArray(data.products?.nodes) ||
      !Array.isArray(data.orders?.nodes) ||
      typeof data.productsCount?.count !== "number" ||
      typeof data.ordersCount?.count !== "number"
    )
      throw new AdminError("PROVIDER_ERROR", 502);
    return {
      products: data.products.nodes.map(
        ({ id, title, status, totalInventory }) => ({
          id,
          title,
          status,
          totalInventory,
        }),
      ),
      orders: data.orders.nodes.map((order) => ({
        id: order.id,
        name: order.name,
        createdAt: order.createdAt,
        financialStatus: order.displayFinancialStatus,
        total: order.currentTotalPriceSet.shopMoney,
      })),
      counts: { products: data.productsCount, orders: data.ordersCount },
      ordersWindowDays: 60,
      nativeAdminUrl: nativeAdminLinks(env)!.home,
    };
  }

  async function updateProductStatus(
    value: unknown,
  ): Promise<Pick<AdminProduct, "id" | "title" | "status">> {
    const { productId, status } = parseProductStatusUpdate(value);
    const data = await request<{
      productUpdate: {
        product: Pick<AdminProduct, "id" | "title" | "status"> | null;
        userErrors: unknown[];
      };
    }>(ADMIN_PRODUCT_STATUS_MUTATION, { product: { id: productId, status } });
    if (
      !data.productUpdate ||
      !Array.isArray(data.productUpdate.userErrors) ||
      data.productUpdate.userErrors.length ||
      !data.productUpdate.product ||
      data.productUpdate.product.id !== productId ||
      data.productUpdate.product.status !== status
    )
      throw new AdminError("PROVIDER_ERROR", 502);
    return data.productUpdate.product;
  }

  return { getOverview, updateProductStatus };
}

export function getAdminOverview() {
  return createAdminCommerceAdapter(process.env).getOverview();
}
export function updateAdminProductStatus(value: unknown) {
  return createAdminCommerceAdapter(process.env).updateProductStatus(value);
}
