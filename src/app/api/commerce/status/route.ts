import { COMMERCE_HEADERS } from "@/lib/commerce/http";
import { getCommerceStatus } from "@/lib/commerce/shopify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json(getCommerceStatus(), { headers: COMMERCE_HEADERS });
}
