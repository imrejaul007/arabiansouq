import type { CheckoutResult, OrderStatus } from "./commerce/types";
import type { Locale } from "./catalog";

export const CHECKOUT_ATTEMPT_STORAGE = "arabiansouq-checkout-attempt";
export type CheckoutAttempt = {
  fingerprint: string;
  key: string;
  orderId?: string;
};
type AttemptStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function readCheckoutAttempt(
  storage: AttemptStorage,
): CheckoutAttempt | null {
  try {
    const value = JSON.parse(
      storage.getItem(CHECKOUT_ATTEMPT_STORAGE) || "null",
    );
    if (
      value &&
      typeof value.fingerprint === "string" &&
      /^[0-9a-f]{64}$/.test(value.fingerprint) &&
      typeof value.key === "string" &&
      uuid.test(value.key) &&
      (value.orderId === undefined ||
        (typeof value.orderId === "string" && uuid.test(value.orderId)))
    )
      return value;
  } catch {
    // Persistence is optional; an in-memory attempt still prevents duplicates.
  }
  return null;
}

export function saveCheckoutAttempt(
  storage: AttemptStorage,
  attempt: CheckoutAttempt,
) {
  try {
    storage.setItem(CHECKOUT_ATTEMPT_STORAGE, JSON.stringify(attempt));
  } catch {
    // Private browsing and a full quota must not disable checkout.
  }
}

export function isTerminalOrder(status: OrderStatus): boolean {
  return ["paid", "expired", "cancelled", "refunded"].includes(status);
}

/** Never erase a newer attempt when a different order finishes in this tab. */
export function releaseCheckoutAttempt(
  storage: AttemptStorage,
  match: { key: string } | { orderId: string; status: OrderStatus },
): boolean {
  if ("status" in match && !isTerminalOrder(match.status)) return false;
  const attempt = readCheckoutAttempt(storage);
  if (
    !attempt ||
    ("key" in match
      ? attempt.key !== match.key
      : attempt.orderId !== match.orderId)
  )
    return false;
  try {
    storage.removeItem(CHECKOUT_ATTEMPT_STORAGE);
    return true;
  } catch {
    return false;
  }
}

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
    ![
      "pending_payment",
      "paid",
      "cancelled",
      "expired",
      "refunded",
      "payment_review",
    ].includes(result.status) ||
    typeof result.accessToken !== "string" ||
    !/^[A-Za-z0-9_-]{43}$/.test(result.accessToken)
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
