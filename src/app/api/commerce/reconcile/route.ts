import { timingSafeEqual } from "node:crypto";
import { COMMERCE_HEADERS, commerceErrorResponse } from "@/lib/commerce/http";
import { reconcilePendingOrders } from "@/lib/commerce/orders";
import { isDatabaseConfigured } from "@/lib/db";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET || "",
    expected = Buffer.from("Bearer " + secret),
    actual = Buffer.from(request.headers.get("authorization") || "");
  if (
    secret.length < 32 ||
    actual.length !== expected.length ||
    !timingSafeEqual(actual, expected)
  )
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: COMMERCE_HEADERS },
    );
  if (!isDatabaseConfigured())
    return Response.json(
      { configured: false, checked: 0, failed: 0 },
      { headers: COMMERCE_HEADERS },
    );
  try {
    return Response.json(await reconcilePendingOrders(20), {
      headers: COMMERCE_HEADERS,
    });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
