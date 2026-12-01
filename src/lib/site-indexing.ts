import "server-only";
import { cache } from "react";
import { isDatabaseConfigured, query, type DatabaseClient } from "./db";
import { hasPublishedSalesPolicies } from "./content-store";
import { launchReady } from "./site";

/** Sold-out real products may stay indexed; drafts and samples cannot launch a store. */
export async function hasIndexableProducts(
  database: DatabaseClient = { query },
): Promise<boolean> {
  const result = await database.query<{ ready: boolean }>(`SELECT EXISTS (
    SELECT 1 FROM products p JOIN brands b ON b.id=p.brand_id
    WHERE p.status='ACTIVE' AND p.is_sample=false AND b.active=true
      AND NULLIF(trim(p.name->>'en'),'') IS NOT NULL
      AND NULLIF(trim(p.name->>'ar'),'') IS NOT NULL
      AND EXISTS (SELECT 1 FROM variants v WHERE v.product_id=p.id AND v.active=true AND v.price_minor>0)
  ) AS ready`);
  return result.rows[0]?.ready === true;
}

/** Per-render deduplication only: publishing, unpublishing or archiving takes effect immediately. */
export const isStoreIndexable = cache(async (): Promise<boolean> => {
  if (!launchReady() || !isDatabaseConfigured()) return false;
  if (!(await hasPublishedSalesPolicies())) return false;
  try {
    return await hasIndexableProducts();
  } catch {
    console.error(
      "Arabian SouQ indexing paused: the live catalogue could not be verified.",
    );
    return false;
  }
});
