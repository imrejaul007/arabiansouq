export class AdminError extends Error {
  constructor(
    readonly code:
      | "UNAVAILABLE"
      | "UNAUTHORIZED"
      | "INVALID_INPUT"
      | "INVALID_ORIGIN"
      | "RATE_LIMITED"
      | "PROVIDER_ERROR",
    readonly status: number,
  ) {
    super(
      {
        UNAVAILABLE: "The admin connection is not configured.",
        UNAUTHORIZED: "Please sign in to continue.",
        INVALID_INPUT: "Please check the request and try again.",
        INVALID_ORIGIN: "This request is not allowed.",
        RATE_LIMITED: "Too many sign-in attempts. Please try again later.",
        PROVIDER_ERROR: "The store could not complete this request.",
      }[code],
    );
    this.name = "AdminError";
  }
}
