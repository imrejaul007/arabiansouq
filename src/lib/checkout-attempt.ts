import type { OrderStatus } from "./commerce/types";

export const CHECKOUT_ATTEMPT_STORAGE = "arabiansouq-checkout-attempt";
const UUID =
  /^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
export type CheckoutAttempt = {
  fingerprint: string;
  key: string;
  orderId?: string;
  status?: OrderStatus;
};
export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === "string" &&
    [
      "pending_payment",
      "paid",
      "cancelled",
      "expired",
      "refunded",
      "payment_review",
    ].includes(value)
  );
}
export function isTerminalOrder(status: unknown): boolean {
  return ["paid", "cancelled", "expired", "refunded"].includes(String(status));
}
export function parseCheckoutAttempt(value: unknown): CheckoutAttempt | null {
  if (!value || typeof value !== "object") return null;
  const attempt = value as CheckoutAttempt;
  if (
    typeof attempt.fingerprint !== "string" ||
    !/^[a-f0-9]{64}$/.test(attempt.fingerprint) ||
    typeof attempt.key !== "string" ||
    !UUID.test(attempt.key) ||
    (attempt.orderId !== undefined &&
      (typeof attempt.orderId !== "string" || !UUID.test(attempt.orderId))) ||
    (attempt.status !== undefined && !isOrderStatus(attempt.status)) ||
    (attempt.status !== undefined && !attempt.orderId)
  )
    return null;
  return {
    fingerprint: attempt.fingerprint,
    key: attempt.key,
    ...(attempt.orderId ? { orderId: attempt.orderId } : {}),
    ...(attempt.status ? { status: attempt.status } : {}),
  };
}
/** Call only when the buyer submits a new purchase intent. Unknown outcomes
 * and pending/review orders retain their key; time alone never resets it. */
export function beginCheckoutAttempt(
  fingerprint: string,
  previous: CheckoutAttempt | null,
  newKey: () => string,
): CheckoutAttempt {
  if (
    previous?.fingerprint === fingerprint &&
    !isTerminalOrder(previous.status)
  )
    return previous;
  return { fingerprint, key: newKey() };
}
export function recordCheckoutOrder(
  attempt: CheckoutAttempt,
  orderId: string,
  status: OrderStatus,
): CheckoutAttempt {
  if (!UUID.test(orderId) || !isOrderStatus(status))
    throw new Error("Invalid order response");
  if (attempt.orderId && attempt.orderId !== orderId)
    throw new Error("Order attempt mismatch");
  return { ...attempt, orderId, status };
}
export function readCheckoutAttempt(
  storage: Pick<Storage, "getItem">,
): CheckoutAttempt | null {
  try {
    return parseCheckoutAttempt(
      JSON.parse(storage.getItem(CHECKOUT_ATTEMPT_STORAGE) || "null"),
    );
  } catch {
    return null;
  }
}
export function saveCheckoutAttempt(
  storage: Pick<Storage, "setItem">,
  attempt: CheckoutAttempt,
): void {
  try {
    storage.setItem(CHECKOUT_ATTEMPT_STORAGE, JSON.stringify(attempt));
  } catch {
    /* The current component keeps its in-memory attempt. */
  }
}
/** Use only after a definitive PAYMENT_REJECTED response. Network failures,
 * provider uncertainty and malformed responses must retain the attempt key. */
export function releaseRejectedCheckoutAttempt(
  storage: Pick<Storage, "getItem" | "removeItem">,
  key: string,
): boolean {
  const attempt = readCheckoutAttempt(storage);
  if (attempt?.key !== key) return false;
  try {
    storage.removeItem(CHECKOUT_ATTEMPT_STORAGE);
    return true;
  } catch {
    return false;
  }
}
/** Tracking may observe a terminal result after the checkout page was closed. */
export function observeCheckoutOrder(
  storage: Pick<Storage, "getItem" | "setItem">,
  orderId: string,
  status: OrderStatus,
): void {
  const attempt = readCheckoutAttempt(storage);
  if (attempt?.orderId === orderId)
    saveCheckoutAttempt(storage, recordCheckoutOrder(attempt, orderId, status));
}
