import type { CheckoutResult } from "./commerce/types";
import type { Locale } from "./catalog";
import { isOrderStatus } from "./checkout-attempt";

const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Only trust this store's explicitly configured return origin and Stripe. */
export function validatedCheckoutResult(
  value: unknown,
  locale: Locale,
  currentOrigin: string,
  configuredOrigin: string,
): CheckoutResult {
  if (!value || typeof value !== "object")
    throw new Error("Invalid checkout response");
  const result = value as CheckoutResult;
  if (
    typeof result.orderId !== "string" ||
    !uuid.test(result.orderId) ||
    typeof result.orderNumber !== "string" ||
    !/^ASQ-[0-9]{1,20}$/.test(result.orderNumber) ||
    !isOrderStatus(result.status) ||
    typeof result.accessToken !== "string" ||
    !/^[A-Za-z0-9_-]{43}$/.test(result.accessToken) ||
    typeof result.orderUrl !== "string" ||
    typeof result.checkoutUrl !== "string"
  )
    throw new Error("Invalid checkout response");
  const orderUrl = new URL(result.orderUrl);
  const checkoutUrl = new URL(result.checkoutUrl);
  const allowedOrigins = new Set([currentOrigin, configuredOrigin]);
  if (
    !allowedOrigins.has(orderUrl.origin) ||
    orderUrl.username ||
    orderUrl.password ||
    orderUrl.pathname !== `/${locale}/orders/${result.orderId}` ||
    orderUrl.search ||
    orderUrl.hash !== `#token=${result.accessToken}` ||
    checkoutUrl.protocol !== "https:" ||
    checkoutUrl.username ||
    checkoutUrl.password ||
    (checkoutUrl.href !== orderUrl.href &&
      checkoutUrl.origin !== "https://checkout.stripe.com")
  )
    throw new Error("Invalid checkout response");
  return result;
}
