import {
  COMMERCE_HEADERS,
  commerceErrorResponse,
  readBoundedText,
} from "@/lib/commerce/http";
import { verifyPaymentWebhook } from "@/lib/commerce/payments";
import { processPaymentEvent } from "@/lib/commerce/orders";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export async function POST(request: Request) {
  try {
    const raw = await readBoundedText(request, 262144);
    const event = verifyPaymentWebhook(
      raw,
      request.headers.get("stripe-signature"),
      process.env.STRIPE_WEBHOOK_SECRET || "",
    );
    await processPaymentEvent(
      event,
      Boolean(process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_")),
    );
    return Response.json({ received: true }, { headers: COMMERCE_HEADERS });
  } catch (error) {
    return commerceErrorResponse(error);
  }
}
