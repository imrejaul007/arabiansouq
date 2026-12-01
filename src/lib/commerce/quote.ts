import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { query, type DatabaseClient } from "@/lib/db";
import type { Localized } from "../catalog";
import { CommerceError } from "./errors";
import { parseCommerceSettings, type CommerceSettings } from "./settings";
import type { CheckoutQuote, QuoteInput, QuoteLine } from "./types";

export const MAX_ORDER_MINOR = 99_999_999;
export const MIN_ORDER_MINOR = 200;
export function minorAmount(value: unknown): number {
  const number =
    typeof value === "string" && /^\d+$/.test(value) ? Number(value) : value;
  if (
    typeof number !== "number" ||
    !Number.isSafeInteger(number) ||
    number < 0 ||
    number > MAX_ORDER_MINOR
  )
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  return number;
}
export function calculateQuote(
  lines: QuoteLine[],
  settings: CommerceSettings,
  country: string,
): CheckoutQuote {
  if (!settings.enabled || !settings.policiesApproved)
    throw new CommerceError("CHECKOUT_DISABLED");
  const zone = settings.shippingZones.find((zone) => zone.country === country);
  if (!zone) throw new CommerceError("SHIPPING_UNAVAILABLE");
  const subtotal = lines.reduce(
    (sum, line) =>
      sum + BigInt(minorAmount(line.unitPriceMinor)) * BigInt(line.quantity),
    0n,
  );
  const shipping = BigInt(zone.feeMinor);
  const taxable = subtotal + (settings.taxShipping ? shipping : 0n);
  const tax = (taxable * BigInt(settings.taxRateBps) + 5000n) / 10000n;
  const total = subtotal + shipping + tax;
  if (total < BigInt(MIN_ORDER_MINOR) || total > BigInt(MAX_ORDER_MINOR))
    throw new CommerceError("INVALID_INPUT");
  return {
    currency: "AED",
    lines,
    subtotalMinor: Number(subtotal),
    shippingMinor: Number(shipping),
    taxMinor: Number(tax),
    totalMinor: Number(total),
    taxRateBps: settings.taxRateBps,
    country,
  };
}
export async function readQuote(
  input: QuoteInput,
  client: DatabaseClient = { query },
  lock = false,
): Promise<CheckoutQuote> {
  const stored = await client.query(
    "SELECT value FROM commerce_settings WHERE key='checkout'",
  );
  if (!stored.rows[0]) throw new CommerceError("CHECKOUT_DISABLED");
  let settings: CommerceSettings;
  try {
    settings = parseCommerceSettings(stored.rows[0].value);
  } catch {
    throw new CommerceError("CHECKOUT_DISABLED");
  }
  const result = await client.query(
    `SELECT v.id,v.product_id,v.sku,v.label,v.price_minor,v.stock_on_hand,v.stock_reserved,p.name
  FROM variants v JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
  WHERE v.id=ANY($1::uuid[]) AND v.active=true AND p.status='ACTIVE' AND p.is_sample=false AND b.active=true
  ORDER BY v.id ${lock ? "FOR UPDATE OF v" : ""}`,
    [input.lines.map((line) => line.variantId)],
  );
  const rows = new Map(result.rows.map((row) => [row.id, row]));
  const lines = input.lines.map((line) => {
    const row = rows.get(line.variantId);
    if (
      !row ||
      Number(row.stock_on_hand) - Number(row.stock_reserved) < line.quantity
    )
      throw new CommerceError("CART_CHANGED");
    return {
      variantId: row.id,
      productId: row.product_id,
      productName: row.name as Localized,
      variantLabel: row.label as Localized,
      sku: row.sku,
      unitPriceMinor: minorAmount(row.price_minor),
      quantity: line.quantity,
    };
  });
  return calculateQuote(lines, settings, input.country);
}
function quoteSignaturePayload(quote: CheckoutQuote) {
  return {
    currency: quote.currency,
    country: quote.country,
    lines: quote.lines.map((l) => ({
      variantId: l.variantId,
      quantity: l.quantity,
      unitPriceMinor: l.unitPriceMinor,
    })),
    shippingMinor: quote.shippingMinor,
    taxMinor: quote.taxMinor,
    totalMinor: quote.totalMinor,
  };
}
export function signQuote(
  quote: CheckoutQuote,
  secret: string,
  now = Date.now(),
): string {
  if (secret.length < 32) throw new CommerceError("CHECKOUT_DISABLED");
  const body = Buffer.from(
    JSON.stringify({
      quote: quoteSignaturePayload(quote),
      expires: Math.floor(now / 1000) + 900,
    }),
  ).toString("base64url");
  return (
    body +
    "." +
    createHmac("sha256", secret)
      .update("quote:" + body)
      .digest("base64url")
  );
}
export function verifyQuote(
  token: string,
  quote: CheckoutQuote,
  secret: string,
  now = Date.now(),
): void {
  try {
    const [body, signature, ...extra] = token.split(".");
    if (extra.length || !body || !signature || secret.length < 32)
      throw Error();
    const actual = Buffer.from(signature, "base64url"),
      expected = createHmac("sha256", secret)
        .update("quote:" + body)
        .digest();
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected))
      throw Error();
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (
      !Number.isSafeInteger(payload.expires) ||
      payload.expires < Math.floor(now / 1000) ||
      payload.expires > Math.floor(now / 1000) + 900 ||
      JSON.stringify(payload.quote) !==
        JSON.stringify(quoteSignaturePayload(quote))
    )
      throw Error();
  } catch {
    throw new CommerceError("CART_CHANGED");
  }
}
