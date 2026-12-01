import { COMMERCE_HEADERS } from "@/lib/commerce/http";
import { getCommerceStatus } from "@/lib/commerce";
import { query } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Configuration status only. No credentials, hostnames, stack traces or user data. */
export async function GET() {
  const commerce = getCommerceStatus();
  let databaseReachable: boolean | null = null;
  if (commerce.configured) {
    try {
      await query("SELECT 1 AS healthy");
      databaseReachable = true;
    } catch {
      databaseReachable = false;
    }
  }
  return Response.json(
    {
      ok: databaseReachable !== false,
      commerce,
      database: {
        configured: commerce.configured,
        reachable: databaseReachable,
      },
    },
    {
      status: databaseReachable === false ? 503 : 200,
      headers: COMMERCE_HEADERS,
    },
  );
}
