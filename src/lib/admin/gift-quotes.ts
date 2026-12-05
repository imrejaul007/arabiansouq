import "server-only";
import { z } from "zod";
import { query, type DatabaseClient } from "../db";
import { AdminError } from "./errors";
import { plannedTotal } from "../shopping";
const note = z
  .string()
  .trim()
  .min(1)
  .max(1800)
  .refine((v) => !v.includes("\0") && v.isWellFormed());
const details = z
  .strictObject({
    description: note,
    terms: note,
    qty: z.string(),
    price: z.string(),
    extra: z.string(),
    stage: z.enum(["draft", "quoted", "accepted", "closed"]),
  })
  .refine(
    (v) =>
      plannedTotal(v.qty, v.price) !== null &&
      (["0", "0.00"].includes(v.extra) || plannedTotal("1", v.extra) !== null),
  );
const input = z.strictObject({
  requestId: z.uuidv4(),
  revision: z.number().int().min(0).max(2147483646),
  details,
});
export type SavedQuote = {
  requestId: string;
  revision: number;
  details: z.infer<typeof details>;
};
export async function saveQuote(raw: unknown, db: DatabaseClient = { query }) {
  const parsed = input.safeParse(raw);
  if (!parsed.success) throw new AdminError("INVALID_INPUT", 400);
  const v = parsed.data;
  const result = await db.query<{ revision: number }>(
    `INSERT INTO gift_quote_revisions(request_id,revision,details)
 SELECT request_id,$2::integer+1,$3::jsonb FROM gift_enquiries e WHERE e.request_id=$1 AND
 COALESCE((SELECT max(revision) FROM gift_quote_revisions r WHERE r.request_id=e.request_id),0)=$2
 ON CONFLICT DO NOTHING RETURNING revision`,
    [v.requestId, v.revision, JSON.stringify(v.details)],
  );
  if (!result.rows.length) throw new AdminError("STALE_RECORD", 409);
  return result.rows[0];
}
export async function currentQuotes(
  ids: string[],
  db: DatabaseClient = { query },
) {
  if (!ids.length) return [];
  return (
    await db.query<SavedQuote>(
      `SELECT DISTINCT ON (request_id) request_id AS "requestId",revision,details FROM gift_quote_revisions WHERE request_id=ANY($1::uuid[]) ORDER BY request_id,revision DESC`,
      [ids],
    )
  ).rows;
}
