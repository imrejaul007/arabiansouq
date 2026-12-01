import type { Product, Locale } from "./catalog";
import { safeProductSlug } from "./bag-state";

const BATCH_SIZE = 8;

/** Resolve saved handles directly, without scanning any catalog pages. */
export async function resolveSavedProducts(
  handles: readonly string[],
  locale: Locale,
  signal?: AbortSignal,
): Promise<Product[]> {
  const unique = [...new Set(handles)];
  if (unique.length > 100 || unique.some((handle) => !safeProductSlug(handle)))
    throw new Error("Invalid saved selection");
  const products: Product[] = [];
  for (let index = 0; index < unique.length; index += BATCH_SIZE) {
    const batch = unique.slice(index, index + BATCH_SIZE);
    const params = new URLSearchParams({ locale });
    for (const handle of batch) params.append("handle", handle);
    const response = await fetch(
      "/api/commerce/resolve-products?" + params.toString(),
      {
        headers: { Accept: "application/json" },
        cache: "no-store",
        credentials: "same-origin",
        signal,
      },
    );
    if (!response.ok) throw new Error("Saved selection could not be refreshed");
    const data: unknown = await response.json();
    if (
      !data ||
      typeof data !== "object" ||
      !Array.isArray((data as { products?: unknown }).products)
    )
      throw new Error("Invalid catalog response");
    const found = (data as { products: Product[] }).products;
    const missing = (data as { missingHandles?: unknown }).missingHandles;
    if (
      !Array.isArray(missing) ||
      missing.some(
        (handle) => typeof handle !== "string" || !batch.includes(handle),
      )
    )
      throw new Error("Invalid catalog response");
    const returned = [...found.map((product) => product?.slug), ...missing];
    if (
      returned.length !== batch.length ||
      new Set(returned).size !== batch.length
    )
      throw new Error("Incomplete catalog response");
    if (
      found.length > batch.length ||
      found.some(
        (product) =>
          !product ||
          !batch.includes(product.slug) ||
          !Array.isArray(product.variants),
      )
    )
      throw new Error("Invalid catalog response");
    products.push(...found);
  }
  return products;
}
