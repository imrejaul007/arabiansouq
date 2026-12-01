export type CommerceErrorCode =
  | "INVALID_INPUT"
  | "INVALID_ORIGIN"
  | "UNSUPPORTED_CONTENT_TYPE"
  | "BODY_TOO_LARGE"
  | "COMMERCE_UNAVAILABLE"
  | "CHECKOUT_DISABLED"
  | "CART_CHANGED"
  | "PROVIDER_UNAVAILABLE";

/** Public messages are fixed here; provider bodies and secrets never leave the server. */
const errors: Record<CommerceErrorCode, { status: number; message: string }> = {
  INVALID_INPUT: {
    status: 400,
    message: "Please check the items and try again.",
  },
  INVALID_ORIGIN: {
    status: 403,
    message: "This checkout request is not allowed.",
  },
  UNSUPPORTED_CONTENT_TYPE: {
    status: 415,
    message: "A JSON request is required.",
  },
  BODY_TOO_LARGE: {
    status: 413,
    message: "The checkout request is too large.",
  },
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
    message: "We could not connect to checkout. Please try again shortly.",
  },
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
