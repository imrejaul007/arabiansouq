import { COMMERCE_HEADERS } from "@/lib/commerce/http";
import { getCommerceStatus } from "@/lib/commerce/shopify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Configuration status only. No credentials, hostnames, stack traces or user data. */
export function GET() {
  return Response.json(
    { ok: true, commerce: getCommerceStatus() },
    { headers: COMMERCE_HEADERS },
  );
}
