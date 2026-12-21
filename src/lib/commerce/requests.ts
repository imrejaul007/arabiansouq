import "server-only";
import { z } from "zod";
import { query, type DatabaseClient } from "../db";
import { parseSelectionInput } from "./validation";
import { CommerceError } from "./errors";
import { variantSellableSql, variantAvailableStockSql } from "./inventory";
import { parseGiftEnquiry, saveGiftEnquiry } from "../gift-enquiries";
import { categories } from "../catalog";
const field = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[^\p{C}\p{Zl}\p{Zp}]+$/u);
const schema = z.strictObject({
  requestId: z.uuidv4(),
  email: z.email().max(254),
  city: field,
  name: field,
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{7,15}$/),
  locale: z.enum(["ar", "en"]),
  lines: z
    .array(
      z.strictObject({
        variantId: z.uuid(),
        quantity: z.number().int(),
        priceMinor: z.number().int().positive(),
      }),
    )
    .min(1)
    .max(25),
});
// Requests are reviewed in the merchant inbox. They never reserve inventory or mark payments paid.
export async function submitSelection(
  raw: unknown,
  ip: string,
  db: DatabaseClient = { query },
  save = saveGiftEnquiry,
) {
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new CommerceError("INVALID_INPUT");
  const data = parsed.data;
  const { lines, locale } = parseSelectionInput({
    locale: data.locale,
    lines: data.lines.map(({ variantId, quantity }) => ({
      variantId,
      quantity,
    })),
  });
  if (lines.length !== data.lines.length)
    throw new CommerceError("INVALID_INPUT");
  const { rows } = await db.query<{
    id: string;
    sku: string;
    price_minor: number;
    units: number;
  }>(
    `SELECT v.id,v.sku,v.price_minor, CASE WHEN p.is_sample AND v.inventory_mode='components' THEN v.boxed_on_hand ELSE ${variantAvailableStockSql("v")} END AS units
FROM variants v JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
WHERE v.id=ANY($1::uuid[]) AND ${variantSellableSql("v")} AND p.status='ACTIVE' AND b.active AND (NOT p.is_sample OR p.enquiry_listing) AND p.category=ANY($2::text[])`,
    [lines.map((x) => x.variantId), categories.map((c) => c.id)],
  );
  let total = 0;
  const details = lines.map(({ variantId, quantity }) => {
    const row = rows.find((r) => r.id === variantId);
    const expected = data.lines.find(
      (x) => x.variantId.toLowerCase() === variantId,
    )!;
    if (
      !row ||
      Number(row.units) < quantity ||
      Number(row.price_minor) !== expected.priceMinor
    )
      throw new CommerceError("CART_CHANGED");
    total += expected.priceMinor * quantity;
    return quantity + " × " + row.sku;
  });
  const message = [
    locale === "ar"
      ? "طلب شراء بانتظار التأكيد"
      : "Order request pending confirmation",
    data.name,
    data.phone,
    data.city,
    ...details,
    "AED " + (total / 100).toFixed(2),
  ].join("\n");
  const input = parseGiftEnquiry({
    requestId: data.requestId,
    locale,
    email: data.email,
    service: "gift-advice",
    message,
  });
  if (!input) throw new CommerceError("BODY_TOO_LARGE");
  const result = await save(input, ip);
  if (result.status === "limited") throw new CommerceError("RATE_LIMITED");
  if (result.status === "conflict")
    throw new CommerceError("IDEMPOTENCY_CONFLICT");
  if (result.status !== "received") throw new CommerceError("INVALID_INPUT");
  return {
    reference: data.requestId,
    status: "pending_confirmation",
    subtotalMinor: total,
  };
}
