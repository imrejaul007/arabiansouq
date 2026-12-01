import "server-only";
import type { Product, Locale } from "./catalog";
import { getStoreProduct } from "./store-catalog";
import { safeProductSlug } from "./bag-state";
import { CommerceError } from "./commerce/errors";
import { COMMERCE_HEADERS, commerceErrorResponse } from "./commerce/http";

export const MAX_PRODUCT_RESOLUTION_HANDLES = 8;
type Lookup = (handle: string, locale: Locale) => Promise<Product | null>;

/** Public catalog only: fixed provider, no arbitrary URLs or admin credentials. */
export async function handleProductResolutionRequest(
  request: Request,
  lookup: Lookup = getStoreProduct,
): Promise<Response> {
  try {
    const url = new URL(request.url);
    const params = url.searchParams;
    if (
      url.search.length > 4000 ||
      [...params.keys()].some((key) => key !== "locale" && key !== "handle") ||
      params.getAll("locale").length > 1
    ) {
      throw new CommerceError("INVALID_INPUT");
    }
    const locale = params.get("locale") || "ar";
    const values = params.getAll("handle");
    if (
      (locale !== "ar" && locale !== "en") ||
      values.length < 1 ||
      values.length > MAX_PRODUCT_RESOLUTION_HANDLES ||
      values.some((value) => !safeProductSlug(value))
    ) {
      throw new CommerceError("INVALID_INPUT");
    }
    const handles = [...new Set(values)];
    const resolved = await Promise.all(
      handles.map((handle) => lookup(handle, locale)),
    );
    return Response.json(
      {
        products: resolved.filter(
          (product): product is Product => product !== null,
        ),
        missingHandles: handles.filter(
          (_handle, index) => resolved[index] === null,
        ),
      },
      { headers: COMMERCE_HEADERS },
    );
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
