import { CommerceError } from "@/lib/commerce/errors";
import {
  COMMERCE_HEADERS,
  commerceErrorResponse,
  getBuyerContext,
} from "@/lib/commerce/http";
import { getProducts } from "@/lib/commerce/shopify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;
    const locale = params.get("locale") || "ar";
    if (locale !== "ar" && locale !== "en")
      throw new CommerceError("INVALID_INPUT");
    const first = params.has("first") ? Number(params.get("first")) : 24;
    const sortKey = params.get("sortKey") || "TITLE";
    if (sortKey !== "RELEVANCE" && sortKey !== "TITLE" && sortKey !== "PRICE")
      throw new CommerceError("INVALID_INPUT");
    const reverse = params.get("reverse") || "false";
    if (reverse !== "true" && reverse !== "false")
      throw new CommerceError("INVALID_INPUT");
    const result = await getProducts(
      {
        locale,
        first,
        after: params.get("after") || undefined,
        query: params.get("query") || undefined,
        sortKey,
        reverse: reverse === "true",
      },
      getBuyerContext(request),
    );
    return Response.json(result, { headers: COMMERCE_HEADERS });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
