import { after } from "next/server";
import {
  COMMERCE_HEADERS,
  commerceErrorResponse,
  protectCommerceMutation,
  readBoundedJson,
} from "@/lib/commerce/http";
import { parseCheckoutInput } from "@/lib/commerce/validation";
import { createCheckout, reconcilePendingOrders } from "@/lib/commerce/orders";
import { consumeRateLimit } from "@/lib/rate-limit";
import { CommerceError } from "@/lib/commerce/errors";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function POST(request: Request) {
  try {
    await protectCommerceMutation(request, "checkout", 12);
    const input = parseCheckoutInput(await readBoundedJson(request));
    const emailLimit = await consumeRateLimit(
      "commerce:checkout-email:" + input.customer.email,
      20,
      86400,
    );
    if (!emailLimit.allowed) throw new CommerceError("RATE_LIMITED");
    after(async () => {
      await reconcilePendingOrders(2).catch(() => undefined);
    });
    return Response.json(await createCheckout(input), {
      headers: COMMERCE_HEADERS,
    });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
