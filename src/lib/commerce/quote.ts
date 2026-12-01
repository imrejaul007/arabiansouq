import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { query, type DatabaseClient } from "@/lib/db";
import type { Localized } from "../catalog";
import { CommerceError } from "./errors";
import { parseCommerceSettings, type CommerceSettings } from "./settings";
import type { CheckoutQuote, QuoteInput, QuoteLine } from "./types";
import type { GiftComponent, VariantAttributes } from "../product-attributes";
import { inventoryRequirements, variantSellableSql } from "./inventory";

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
  const pricesIncludeTax = settings.pricesIncludeTax === true;
  const denominator = pricesIncludeTax
    ? 10000n + BigInt(settings.taxRateBps)
    : 10000n;
  const tax =
    (taxable * BigInt(settings.taxRateBps) + denominator / 2n) / denominator;
  const total = subtotal + shipping + (pricesIncludeTax ? 0n : tax);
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
    pricesIncludeTax,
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
  const requested = input.lines.map((line) => line.variantId);
  // Lock every physical component and selected parent in one UUID order. A
  // second query below detects a composition changed while waiting for locks.
  const locked = lock
    ? new Set(
        (
          await client.query(
            `SELECT v.id FROM variants v WHERE v.id=ANY($1::uuid[]) OR v.id IN
      (SELECT component_variant_id FROM variant_components WHERE parent_variant_id=ANY($1::uuid[]))
      ORDER BY v.id FOR NO KEY UPDATE OF v`,
            [requested],
          )
        ).rows.map((row) => row.id),
      )
    : null;
  const result = await client.query(
    `SELECT v.id,v.product_id,v.sku,v.label,v.price_minor,v.stock_on_hand,v.stock_reserved,v.attributes,v.inventory_mode,p.name
  FROM variants v JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
  WHERE v.id=ANY($1::uuid[]) AND ${variantSellableSql("v")} AND p.status='ACTIVE' AND p.is_sample=false AND b.active=true
  ORDER BY v.id`,
    [requested],
  );
  const componentRows = await client.query(
    `SELECT vc.parent_variant_id,vc.quantity,v.id,v.product_id,v.sku,v.label,v.attributes,v.inventory_mode,
      v.stock_on_hand,v.stock_reserved,v.active,p.name,p.status,p.is_sample,b.active AS brand_active
      FROM variant_components vc JOIN variants v ON v.id=vc.component_variant_id
      JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
      WHERE vc.parent_variant_id=ANY($1::uuid[]) ORDER BY vc.parent_variant_id,v.id`,
    [requested],
  );
  const rows = new Map(result.rows.map((row) => [row.id, row]));
  const physicalStock = new Map<string, number>();
  const lines: QuoteLine[] = input.lines.map((line) => {
    const row = rows.get(line.variantId);
    if (
      !row ||
      minorAmount(row.price_minor) <= 0 ||
      (locked && !locked.has(row.id))
    )
      throw new CommerceError("CART_CHANGED");
    let components: GiftComponent[] | undefined;
    if (row.inventory_mode === "components") {
      const children = componentRows.rows.filter(
        (c) => c.parent_variant_id === row.id,
      );
      if (
        !children.length ||
        children.length > 25 ||
        children.some(
          (c) =>
            !c.active ||
            c.status !== "ACTIVE" ||
            c.is_sample ||
            !c.brand_active ||
            c.inventory_mode !== "standalone" ||
            (locked && !locked.has(c.id)),
        )
      )
        throw new CommerceError("CART_CHANGED");
      components = children.map((c) => {
        physicalStock.set(
          c.id,
          Number(c.stock_on_hand) - Number(c.stock_reserved),
        );
        return {
          variantId: c.id,
          productId: c.product_id,
          sku: c.sku,
          productName: c.name as Localized,
          variantLabel: c.label as Localized,
          quantity: Number(c.quantity),
          attributes: c.attributes as VariantAttributes,
        };
      });
    } else {
      physicalStock.set(
        row.id,
        Number(row.stock_on_hand) - Number(row.stock_reserved),
      );
    }
    return {
      variantId: row.id,
      productId: row.product_id,
      productName: row.name as Localized,
      variantLabel: row.label as Localized,
      sku: row.sku,
      unitPriceMinor: minorAmount(row.price_minor),
      quantity: line.quantity,
      attributes: row.attributes as VariantAttributes,
      inventoryMode: row.inventory_mode,
      ...(components ? { components } : {}),
    };
  });
  for (const requirement of inventoryRequirements(lines))
    if ((physicalStock.get(requirement.variantId) ?? -1) < requirement.quantity)
      throw new CommerceError("CART_CHANGED");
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
      productName: l.productName,
      variantLabel: l.variantLabel,
      sku: l.sku,
      attributes: l.attributes ?? {},
      inventoryMode: l.inventoryMode ?? "standalone",
      components: (l.components ?? []).map((c) => ({
        variantId: c.variantId,
        quantity: c.quantity,
        productName: c.productName,
        variantLabel: c.variantLabel,
        sku: c.sku,
        attributes: c.attributes ?? {},
      })),
    })),
    shippingMinor: quote.shippingMinor,
    taxMinor: quote.taxMinor,
    totalMinor: quote.totalMinor,
    taxRateBps: quote.taxRateBps,
    pricesIncludeTax: quote.pricesIncludeTax === true,
  };
}
function quoteDigest(quote: CheckoutQuote) {
  return createHash("sha256")
    .update(JSON.stringify(quoteSignaturePayload(quote)))
    .digest("hex");
}
export function signQuote(
  quote: CheckoutQuote,
  secret: string,
  now = Date.now(),
): string {
  if (secret.length < 32) throw new CommerceError("CHECKOUT_DISABLED");
  const body = Buffer.from(
    JSON.stringify({
      quote: quoteDigest(quote),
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
      payload.quote !== quoteDigest(quote)
    )
      throw Error();
  } catch {
    throw new CommerceError("CART_CHANGED");
  }
}
