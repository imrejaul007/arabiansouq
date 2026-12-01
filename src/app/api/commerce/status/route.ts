import { COMMERCE_HEADERS, commerceErrorResponse } from "@/lib/commerce/http";
import { checkoutConfiguration } from "@/lib/commerce/settings";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    return Response.json(await checkoutConfiguration(), {
      headers: COMMERCE_HEADERS,
    });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
