import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { adminDatabaseConnection, type AdminDatabase } from "./database";
import { adminDatabase } from "./native";
import { AdminError } from "./errors";
import { writeAudit } from "./audit";
import { variantAvailableStockSql } from "../commerce/inventory";
import type { Localized } from "../catalog";

export type StockRow = {
  id: string;
  sku: string;
  slug: string;
  title: Localized;
  option: Localized;
  revision: string;
  productRevision: string;
  sample: boolean;
  listed: boolean;
  status: string;
  active: boolean;
  brandActive: boolean;
  derived: boolean;
  individual: boolean;
  photo: boolean;
  price: number;
  counted: number;
  reserved: number;
  free: number;
};
export function inventoryRows(db: AdminDatabase = adminDatabaseConnection) {
  return adminDatabase(async () => {
    const rows =
      await db.query<StockRow>(`SELECT v.id,v.sku,p.slug,p.name title,v.label AS option,
 v.xmin::text AS revision,p.xmin::text AS "productRevision",p.is_sample sample,
 p.enquiry_listing listed,p.status,v.active,b.active AS "brandActive",
 v.inventory_mode='components' derived,v.sold_individually individual,
 coalesce(nullif(v.attributes->>'image',''),p.image) LIKE 'https://%' photo,
 v.price_minor::int AS price,CASE WHEN v.inventory_mode='components' THEN v.boxed_on_hand ELSE v.stock_on_hand END counted,v.stock_reserved reserved,
 CASE WHEN p.is_sample THEN 0 ELSE ${variantAvailableStockSql("v")} END AS free
 FROM variants v JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
 WHERE p.status<>'ARCHIVED'
 ORDER BY p.is_sample,p.enquiry_listing DESC,p.slug,v.price_minor,v.sku LIMIT 5001`);
    if (rows.rows.length > 5000) throw new AdminError("LIMIT_EXCEEDED", 400);
    return rows.rows;
  }, db);
}
const change = z.strictObject({
  id: z.uuid(),
  sku: z.string().min(1).max(100),
  revision: z.string().regex(/^\d{1,20}$/),
  productRevision: z.string().regex(/^\d{1,20}$/),
  enquiry: z.boolean().optional(),
  count: z.number().int().min(0).max(1000000),
});
const batch = z.strictObject({
  reference: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[^\p{C}]+$/u),
  changes: z.array(change).min(1).max(250),
});
export async function applyCount(
  value: unknown,
  db: AdminDatabase = adminDatabaseConnection,
) {
  const parsed = batch.safeParse(value);
  if (!parsed.success) throw new AdminError("INVALID_INPUT", 400);
  const { reference, changes } = parsed.data;
  const byId = new Map(changes.map((c) => [c.id.toLowerCase(), c]));
  if (byId.size !== changes.length) throw new AdminError("INVALID_INPUT", 400);
  return adminDatabase(
    () =>
      db.transaction(async (tx) => {
        await tx.query(
          "SELECT pg_advisory_xact_lock(hashtextextended('arabian:catalogue-composition',0))",
        );
        // Match checkout lock ordering and reject edits from stale browser tabs.
        const selected = await tx.query(
          `SELECT v.id,v.sku,v.xmin::text AS revision,p.xmin::text AS product_revision,v.stock_reserved,p.is_sample,v.inventory_mode,
    CASE WHEN v.inventory_mode='components' THEN v.boxed_on_hand ELSE v.stock_on_hand END AS stock_on_hand
   FROM variants v JOIN products p ON p.id=v.product_id
   WHERE v.id=ANY($1::uuid[]) AND p.status<>'ARCHIVED' AND v.active
   AND ((NOT p.is_sample AND v.inventory_mode='standalone') OR
        (p.is_sample AND p.enquiry_listing AND p.status='ACTIVE' AND v.sold_individually AND v.price_minor>0))
   ORDER BY v.id FOR UPDATE OF v FOR SHARE OF p`,
          [[...byId.keys()]],
        );
        if (selected.rows.length !== changes.length)
          throw new AdminError("STALE_RECORD", 409);
        const verified = selected.rows.map((row) => {
          const next = byId.get(row.id);
          if (
            !next ||
            next.sku !== row.sku ||
            Boolean(next.enquiry) !== row.is_sample ||
            next.revision !== row.revision ||
            next.productRevision !== row.product_revision
          )
            throw new AdminError("STALE_RECORD", 409);
          if (next.count < row.stock_reserved)
            throw new AdminError("RESERVED_STOCK", 409);
          return {
            id: row.id,
            sku: row.sku,
            before: row.stock_on_hand,
            boxed: row.inventory_mode === "components",
            enquiry: row.is_sample,
            after: next.count,
            reserved: row.stock_reserved,
          };
        });
        const updated = await tx.query(
          `UPDATE variants AS v SET stock_on_hand=CASE WHEN v.inventory_mode='standalone' THEN c.units ELSE v.stock_on_hand END,
    boxed_on_hand=CASE WHEN v.inventory_mode='components' THEN c.units ELSE v.boxed_on_hand END,updated_at=now()
    FROM unnest($1::uuid[],$2::int[]) AS c(id,units)
    WHERE v.id=c.id RETURNING v.id`,
          [verified.map((c) => c.id), verified.map((c) => c.after)],
        );
        if (updated.rows.length !== verified.length)
          throw new AdminError("STALE_RECORD", 409);
        const batchId = randomUUID();
        await writeAudit(tx, "inventory.counted", "inventory", batchId, {
          reference,
          changes: verified,
        });
        return { batchId, count: verified.length };
      }),
    db,
  );
}
