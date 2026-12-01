export class AdminError extends Error {
  constructor(
    readonly code:
      | "UNAVAILABLE"
      | "UNAUTHORIZED"
      | "INVALID_INPUT"
      | "INVALID_ORIGIN"
      | "RATE_LIMITED"
      | "DATABASE_ERROR"
      | "NOT_FOUND"
      | "CONFLICT"
      | "RESERVED_STOCK"
      | "BRAND_IN_USE"
      | "LIMIT_EXCEEDED"
      | "INVALID_STATE"
      | "STALE_RECORD"
      | "POLICIES_REQUIRED",
    readonly status: number,
  ) {
    super(
      {
        UNAVAILABLE: "The secure admin connection is not configured.",
        UNAUTHORIZED: "Please sign in to continue.",
        INVALID_INPUT: "Please check the request and try again.",
        INVALID_ORIGIN: "This request is not allowed.",
        RATE_LIMITED: "Too many sign-in attempts. Please try again later.",
        DATABASE_ERROR: "Store data is temporarily unavailable. Please retry.",
        NOT_FOUND: "The requested record was not found.",
        CONFLICT:
          "This identifier is already in use. Refresh and check the record.",
        RESERVED_STOCK:
          "Stock cannot be lower than units reserved for open orders.",
        BRAND_IN_USE:
          "Archive or move this brand’s active products before deactivating it.",
        LIMIT_EXCEEDED:
          "This list exceeds the supported limit. Narrow your request.",
        INVALID_STATE:
          "The order cannot make this transition in its current state.",
        STALE_RECORD:
          "This record changed while you were editing. Reload it before saving.",
        POLICIES_REQUIRED:
          "Publish the approved contact, delivery, returns, privacy and terms pages before enabling checkout.",
      }[code],
    );
    this.name = "AdminError";
  }
}
