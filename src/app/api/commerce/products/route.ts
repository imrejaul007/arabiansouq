import { CommerceError } from "@/lib/commerce/errors";
import { COMMERCE_HEADERS, commerceErrorResponse } from "@/lib/commerce/http";
import { getCatalogPage } from "@/lib/store-catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const params = new URL(request.url).searchParams;
    if (
      [...params.keys()].some(
        (key) =>
          !["locale", "first", "sortKey", "reverse", "after", "query"].includes(
            key,
          ),
      ) ||
      [...params.keys()].some((key) => params.getAll(key).length > 1)
    )
      throw new CommerceError("INVALID_INPUT");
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
    const result = await getCatalogPage({
      locale,
      includeEnquiries: true,
      first,
      after: params.get("after") || undefined,
      query: params.get("query") || undefined,
      sortKey,
      reverse: reverse === "true",
    });
    return Response.json(result, { headers: COMMERCE_HEADERS });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
