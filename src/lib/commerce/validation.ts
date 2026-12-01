import { CommerceError } from "./errors";
import type { CheckoutInput } from "./types";

const VARIANT_ID = /^gid:\/\/shopify\/ProductVariant\/[1-9][0-9]{0,24}$/;
const ALLOWED_FIELDS = new Set(["lines", "locale", "giftNote"]);
const LINE_FIELDS = new Set(["variantId", "quantity"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function parseCheckoutInput(value: unknown): CheckoutInput {
  const invalid = () => new CommerceError("INVALID_INPUT");
  if (
    !isRecord(value) ||
    Object.keys(value).some((key) => !ALLOWED_FIELDS.has(key))
  )
    throw invalid();
  if (value.locale !== "ar" && value.locale !== "en") throw invalid();
  if (
    !Array.isArray(value.lines) ||
    value.lines.length < 1 ||
    value.lines.length > 25
  )
    throw invalid();

  const quantities = new Map<string, number>();
  let total = 0;
  for (const line of value.lines) {
    if (
      !isRecord(line) ||
      Object.keys(line).some((key) => !LINE_FIELDS.has(key))
    )
      throw invalid();
    if (typeof line.variantId !== "string" || !VARIANT_ID.test(line.variantId))
      throw invalid();
    if (
      typeof line.quantity !== "number" ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > 10
    )
      throw invalid();
    const combined = (quantities.get(line.variantId) ?? 0) + line.quantity;
    if (combined > 10) throw invalid();
    quantities.set(line.variantId, combined);
    total += line.quantity;
  }
  if (total > 50) throw invalid();

  let giftNote: string | undefined;
  if (value.giftNote !== undefined) {
    if (typeof value.giftNote !== "string") throw invalid();
    giftNote = value.giftNote.normalize("NFC").trim();
    if (
      Array.from(giftNote).length > 500 ||
      /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(giftNote)
    )
      throw invalid();
    if (!giftNote) giftNote = undefined;
  }

  return {
    locale: value.locale,
    lines: Array.from(quantities, ([variantId, quantity]) => ({
      variantId,
      quantity,
    })),
    ...(giftNote ? { giftNote } : {}),
  };
}

/** Browser POSTs must carry an exact, trusted Origin. Never trust forwarded-host. */
export function assertSameOrigin(
  request: Request,
  allowedOrigins: string[] = [],
): void {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    origin === "null" ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    throw new CommerceError("INVALID_ORIGIN");
  }
  try {
    const parsed = new URL(origin);
    if (parsed.origin !== origin || parsed.username || parsed.password)
      throw new Error("Invalid origin");
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
    if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && local))
      throw new Error("Insecure origin");
    const requestOrigin = new URL(request.url).origin;
    const trusted = new Set([requestOrigin, ...allowedOrigins]);
    if (!trusted.has(origin)) throw new Error("Untrusted origin");
  } catch {
    throw new CommerceError("INVALID_ORIGIN");
  }
}
