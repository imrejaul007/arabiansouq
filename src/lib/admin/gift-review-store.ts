import "server-only";
import { query, type DatabaseClient } from "../db";
import { adminDatabase } from "./native";
import { adminDatabaseConnection, type AdminDatabase } from "./database";
import { AdminError } from "./errors";
import { writeAudit } from "./audit";
import {
  parseGiftReviewInput,
  type GiftReviewInput,
  type GiftReviewStage,
  type LocalizedReview,
} from "./gift-review-input";

export type GiftReview = {
  slug: string;
  revision: number;
  stage: GiftReviewStage;
  packagingPlan: LocalizedReview;
  ownerNotes: LocalizedReview;
  componentCostMinor: string | number | null;
  packagingCostMinor: string | number | null;
  laborCostMinor: string | number | null;
  proposedPriceMinor: string | number | null;
  leadTimeDays: number | null;
  sourceChanged: boolean;
};

export async function listGiftMerchandisingReviews(
  database: DatabaseClient = { query },
): Promise<GiftReview[]> {
  const result = await database.query<GiftReview>(`SELECT p.slug,
    COALESCE(r.revision,0)::int AS revision,
    COALESCE(r.stage,'planning') AS stage,
    COALESCE(r.packaging_plan,'{"en":"","ar":""}'::jsonb) AS "packagingPlan",
    COALESCE(r.owner_notes,'{"en":"","ar":""}'::jsonb) AS "ownerNotes",
    r.component_cost_minor::text AS "componentCostMinor",
    r.packaging_cost_minor::text AS "packagingCostMinor",
    r.labor_cost_minor::text AS "laborCostMinor",
    r.proposed_price_minor::text AS "proposedPriceMinor",
    r.lead_time_days::int AS "leadTimeDays",
    CASE WHEN r.product_id IS NULL THEN false ELSE
      (p.updated_at > r.updated_at OR EXISTS(
         SELECT 1 FROM variants v WHERE v.product_id=p.id
           AND v.updated_at > r.updated_at)) END AS "sourceChanged"
    FROM products p LEFT JOIN gift_merchandising_reviews r ON r.product_id=p.id
    WHERE p.category='gifts' AND p.is_sample=true AND
      (p.slug LIKE 'concept-ramadan-%' OR
        (p.slug LIKE 'ramadan-%' AND EXISTS (
          SELECT 1 FROM variants sv
          WHERE sv.product_id=p.id AND sv.sku LIKE 'CONCEPT-RAM27-%'
        )))
    ORDER BY p.slug LIMIT 100`);
  return result.rows;
}

/** Owner notes never mutate merchandise price, stock, images or publication flags. */
export async function saveGiftMerchandisingReview(
  value: unknown,
  database: AdminDatabase = adminDatabaseConnection,
): Promise<GiftReview> {
  const input: GiftReviewInput = parseGiftReviewInput(value);
  return adminDatabase(
    () =>
      database.transaction(async (client) => {
        await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
          "arabian:gift-review:" + input.slug,
        ]);
        const product = await client.query<{ id: string }>(
          `SELECT id FROM products p WHERE p.slug=$1 AND p.category='gifts' AND p.is_sample=true AND
      (p.slug LIKE 'concept-ramadan-%' OR
        (p.slug LIKE 'ramadan-%' AND EXISTS (
          SELECT 1 FROM variants sv
          WHERE sv.product_id=p.id AND sv.sku LIKE 'CONCEPT-RAM27-%'
        ))) AND p.status IN ('DRAFT','ACTIVE') FOR SHARE`,
          [input.slug],
        );
        const id = product.rows[0]?.id;
        if (!id) throw new AdminError("NOT_FOUND", 404);
        const existing = await client.query<{ revision: number }>(
          "SELECT revision FROM gift_merchandising_reviews WHERE product_id=$1 FOR UPDATE",
          [id],
        );
        const revision = Number(existing.rows[0]?.revision ?? 0);
        if (revision !== input.expectedRevision)
          throw new AdminError("STALE_RECORD", 409);
        if (revision >= 1_000_000_000)
          throw new AdminError("INVALID_INPUT", 400);
        const values = [
          id,
          input.stage,
          JSON.stringify(input.packagingPlan),
          JSON.stringify(input.ownerNotes),
          input.componentCostMinor,
          input.packagingCostMinor,
          input.laborCostMinor,
          input.proposedPriceMinor,
          input.leadTimeDays,
        ];
        if (revision) {
          await client.query(
            `UPDATE gift_merchandising_reviews
        SET stage=$2,packaging_plan=$3::jsonb,owner_notes=$4::jsonb,
          component_cost_minor=$5,packaging_cost_minor=$6,
          labor_cost_minor=$7,proposed_price_minor=$8,lead_time_days=$9,
          revision=revision+1,updated_at=now()
        WHERE product_id=$1`,
            values,
          );
        } else {
          await client.query(
            `INSERT INTO gift_merchandising_reviews(
        product_id,stage,packaging_plan,owner_notes,
        component_cost_minor,packaging_cost_minor,labor_cost_minor,
        proposed_price_minor,lead_time_days
      ) VALUES($1,$2,$3::jsonb,$4::jsonb,$5,$6,$7,$8,$9)`,
            values,
          );
        }
        await writeAudit(client, "gift.review_saved", "product", id, {
          slug: input.slug,
          stage: input.stage,
          revision: revision + 1,
          merchantApproval: false,
          publicStockOrPriceChanged: false,
        });
        return {
          slug: input.slug,
          revision: revision + 1,
          stage: input.stage,
          packagingPlan: input.packagingPlan,
          ownerNotes: input.ownerNotes,
          componentCostMinor: input.componentCostMinor,
          packagingCostMinor: input.packagingCostMinor,
          laborCostMinor: input.laborCostMinor,
          proposedPriceMinor: input.proposedPriceMinor,
          leadTimeDays: input.leadTimeDays,
          sourceChanged: false,
        };
      }),
    database,
  );
}
