export type CommerceErrorCode =
  | "INVALID_INPUT"
  | "INVALID_ORIGIN"
  | "UNSUPPORTED_CONTENT_TYPE"
  | "BODY_TOO_LARGE"
  | "COMMERCE_UNAVAILABLE"
  | "CHECKOUT_DISABLED"
  | "CART_CHANGED"
  | "PROVIDER_UNAVAILABLE"
  | "PAYMENT_REJECTED"
  | "SHIPPING_UNAVAILABLE"
  | "IDEMPOTENCY_CONFLICT"
  | "ORDER_NOT_FOUND"
  | "INVALID_TRANSITION"
  | "INVALID_SIGNATURE"
  | "RATE_LIMITED";
const errors: Record<CommerceErrorCode, { status: number; message: string }> = {
  PAYMENT_REJECTED: {
    status: 422,
    message:
      "Payment could not be started. Please review your bag and try again.",
  },
  INVALID_INPUT: {
    status: 400,
    message: "Please check the information and try again.",
  },
  INVALID_ORIGIN: { status: 403, message: "This request is not allowed." },
  UNSUPPORTED_CONTENT_TYPE: {
    status: 415,
    message: "A JSON request is required.",
  },
  BODY_TOO_LARGE: { status: 413, message: "The request is too large." },
  COMMERCE_UNAVAILABLE: {
    status: 503,
    message: "Online checkout is not available yet.",
  },
  CHECKOUT_DISABLED: {
    status: 503,
    message: "Online checkout is not available yet.",
  },
  CART_CHANGED: {
    status: 409,
    message: "An item or its availability has changed. Please review your bag.",
  },
  PROVIDER_UNAVAILABLE: {
    status: 502,
    message:
      "The service is temporarily unavailable. Please try again shortly.",
  },
  SHIPPING_UNAVAILABLE: {
    status: 422,
    message: "Delivery is not configured for this destination.",
  },
  IDEMPOTENCY_CONFLICT: {
    status: 409,
    message: "This checkout attempt has changed. Start a new checkout attempt.",
  },
  ORDER_NOT_FOUND: {
    status: 404,
    message: "The order could not be verified with these details.",
  },
  INVALID_TRANSITION: {
    status: 409,
    message: "This order cannot be changed in its current state.",
  },
  INVALID_SIGNATURE: {
    status: 400,
    message: "The payment notification could not be verified.",
  },
  RATE_LIMITED: { status: 429, message: "Please wait before trying again." },
};
export class CommerceError extends Error {
  readonly status: number;
  readonly code: CommerceErrorCode;
  constructor(code: CommerceErrorCode) {
    super(errors[code].message);
    this.name = "CommerceError";
    this.code = code;
    this.status = errors[code].status;
  }
}
export function publicCommerceError(error: unknown): CommerceError {
  return error instanceof CommerceError
    ? error
    : new CommerceError("PROVIDER_UNAVAILABLE");
}
