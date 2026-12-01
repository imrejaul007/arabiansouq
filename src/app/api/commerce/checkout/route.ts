import { configuredOrigins, handleCheckoutRequest } from "@/lib/commerce/http";
import {
  createHostedCheckout,
  getCommerceStatus,
} from "@/lib/commerce/shopify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return handleCheckoutRequest(request, {
    getStatus: getCommerceStatus,
    createCheckout: createHostedCheckout,
    allowedOrigins: configuredOrigins(process.env),
  });
}
