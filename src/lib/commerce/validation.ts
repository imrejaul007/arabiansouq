import { CommerceError } from "./errors";
import { COUNTRY_CODES } from "./settings";
import type { CheckoutInput, QuoteInput, SelectionInput } from "./types";
export const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function record(v: unknown): v is Record<string, unknown> {
  return Boolean(v && typeof v === "object" && !Array.isArray(v));
}
function invalid(): never {
  throw new CommerceError("INVALID_INPUT");
}
function fields(v: Record<string, unknown>, allowed: string[]) {
  if (Object.keys(v).some((k) => !allowed.includes(k))) invalid();
}
function shortText(
  v: unknown,
  max: number,
  optional = false,
  multiline = false,
): string | undefined {
  if (v === undefined && optional) return undefined;
  if (typeof v !== "string") return invalid();
  const normalized = v.normalize("NFC");
  const s = (
    multiline ? normalized.replace(/\r\n?/g, "\n") : normalized
  ).trim();
  if (
    (!s && !optional) ||
    Array.from(s).length > max ||
    (multiline
      ? /[\u0000-\u0009\u000B-\u001F\u007F]/
      : /[\u0000-\u001F\u007F]/
    ).test(s)
  )
    return invalid();
  return s || undefined;
}
/** Gift cards are plain text; line breaks are meaningful, other controls are not. */
export function giftMessage(value: unknown): string | undefined {
  return shortText(value, 500, true, true);
}
export function parseSelectionInput(v: unknown): SelectionInput {
  if (
    !record(v) ||
    !(v.locale === "ar" || v.locale === "en") ||
    !Array.isArray(v.lines) ||
    !v.lines.length ||
    v.lines.length > 25
  )
    return invalid();
  const quantities = new Map<string, number>();
  let total = 0;
  for (const line of v.lines) {
    if (!record(line)) return invalid();
    fields(line, ["variantId", "quantity"]);
    if (
      typeof line.variantId !== "string" ||
      !UUID.test(line.variantId) ||
      !Number.isSafeInteger(line.quantity) ||
      Number(line.quantity) < 1 ||
      Number(line.quantity) > 10
    )
      return invalid();
    const id = line.variantId.toLowerCase(),
      quantity = (quantities.get(id) || 0) + Number(line.quantity);
    if (quantity > 10) return invalid();
    quantities.set(id, quantity);
    total += Number(line.quantity);
  }
  if (total > 50) return invalid();
  return {
    locale: v.locale,
    lines: [...quantities]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([variantId, quantity]) => ({ variantId, quantity })),
  };
}
export function parseQuoteInput(value: unknown): QuoteInput {
  if (!record(value)) return invalid();
  fields(value, ["lines", "locale", "country"]);
  const selection = parseSelectionInput(value);
  if (typeof value.country !== "string" || !COUNTRY_CODES.has(value.country))
    return invalid();
  return { ...selection, country: value.country };
}
export function parseCheckoutInput(value: unknown): CheckoutInput {
  if (!record(value)) return invalid();
  fields(value, [
    "lines",
    "locale",
    "idempotencyKey",
    "customer",
    "shippingAddress",
    "giftNote",
    "quoteToken",
  ]);
  const selection = parseSelectionInput(value);
  if (
    typeof value.idempotencyKey !== "string" ||
    !UUID.test(value.idempotencyKey) ||
    !record(value.customer) ||
    !record(value.shippingAddress) ||
    typeof value.quoteToken !== "string" ||
    value.quoteToken.length > 12000 ||
    !value.quoteToken
  )
    return invalid();
  fields(value.customer, ["name", "email", "phone"]);
  fields(value.shippingAddress, [
    "line1",
    "line2",
    "city",
    "region",
    "postalCode",
    "country",
  ]);
  const customer = {
    name: shortText(value.customer.name, 150)!,
    email: shortText(value.customer.email, 254)!.toLowerCase(),
    phone: shortText(value.customer.phone, 40, true),
  };
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
    (customer.phone && !/^\+?[0-9 ()-]{5,40}$/.test(customer.phone))
  )
    return invalid();
  const address = value.shippingAddress;
  if (
    typeof address.country !== "string" ||
    !COUNTRY_CODES.has(address.country)
  )
    return invalid();
  return {
    ...selection,
    idempotencyKey: value.idempotencyKey.toLowerCase(),
    quoteToken: value.quoteToken,
    customer,
    shippingAddress: {
      line1: shortText(address.line1, 200)!,
      line2: shortText(address.line2, 200, true),
      city: shortText(address.city, 120)!,
      region: shortText(address.region, 120, true),
      postalCode: shortText(address.postalCode, 30, true),
      country: address.country,
    },
    giftNote: giftMessage(value.giftNote),
  };
}
export function assertSameOrigin(
  request: Request,
  allowedOrigins: string[] = [],
): void {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    origin === "null" ||
    request.headers.get("sec-fetch-site") === "cross-site"
  )
    throw new CommerceError("INVALID_ORIGIN");
  try {
    const parsed = new URL(origin);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
    if (
      parsed.origin !== origin ||
      parsed.username ||
      parsed.password ||
      (parsed.protocol !== "https:" &&
        !(parsed.protocol === "http:" && local)) ||
      !new Set([new URL(request.url).origin, ...allowedOrigins]).has(origin)
    )
      throw Error();
  } catch {
    throw new CommerceError("INVALID_ORIGIN");
  }
}
