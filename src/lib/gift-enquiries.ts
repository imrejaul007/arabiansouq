import "server-only";
import { z } from "zod";
import { query, transaction, type DatabaseClient } from "./db";
import { briefLabels, isGiftService } from "./gift-services";
import { getGiftEnquiryTopic } from "./gift-enquiry-topics";
import { getGiftBoxReading } from "./content/gift-box-reading";
import { createStoreCatalog } from "./store-catalog";
import { consumeRateLimit } from "./rate-limit";

export const giftEnquiryUuid = z.uuidv4();
const enquiry = z
  .strictObject({
    requestId: giftEnquiryUuid.transform((id) => id.toLowerCase()),
    locale: z.enum(["ar", "en"]),
    intent: z.enum(["order", "question"]).optional(),
    pack: z.string().max(115).optional(),
    question: z.string().max(120).optional(),
    guide: z.string().max(120).optional(),
    design: z.string().max(120).optional(),
    service: z.string().refine(isGiftService).optional(),
    quantity: z
      .string()
      .regex(/^(?:[1-9][0-9]{0,6})?$/)
      .optional(),
    unitBudget: z
      .string()
      .regex(/^(?:[0-9]{1,7}(?:\.[0-9]{1,2})?)?$/)
      .refine((v) => !v || Number(v) > 0)
      .optional(),
    city: z
      .string()
      .trim()
      .max(90)
      .regex(/^[^\p{C}\p{Zl}\p{Zp}]*$/u)
      .optional(),
    requestedDate: z.union([z.literal(""), z.iso.date()]).optional(),
    email: z.email().max(254),
    message: z
      .string()
      .default("")
      .transform((text) => text.replace(/\r\n?/g, "\n"))
      .refine(
        (text) =>
          Array.from(text).length <= 1000 &&
          !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\ud800-\udfff]/u.test(
            text,
          ),
      ),
  })
  .refine((input) => Boolean(getGiftEnquiryTopic(input)))
  .refine(
    (input) =>
      input.service === "corporate-gifting" ||
      Boolean(input.pack) ||
      (input.quantity === undefined &&
        input.unitBudget === undefined &&
        input.city === undefined &&
        input.requestedDate === undefined),
  )
  .refine(
    (input) =>
      !input.intent ||
      (Boolean(input.pack) &&
        (input.intent !== "order" || Boolean(input.quantity && input.city))),
  )
  .transform(
    ({ quantity, unitBudget, city, requestedDate, intent, ...input }) => {
      if (input.service !== "corporate-gifting" && !input.pack) return input;
      const brief = { quantity, unitBudget, city, requestedDate };
      const lines = (Object.keys(briefLabels) as (keyof typeof briefLabels)[])
        .filter((key) => brief[key])
        .map(
          (key) =>
            `${input.pack && key === "quantity" ? (input.locale === "ar" ? "الكمية" : "Quantity") : briefLabels[key][input.locale]} — ${brief[key]}`,
        );
      if (intent === "order")
        lines.unshift(
          input.locale === "ar"
            ? "طلب شراء بانتظار التأكيد"
            : "Order request pending confirmation",
        );
      if (input.message) lines.push(input.message);
      return { ...input, message: lines.join("\n") };
    },
  )
  .refine((input) => Array.from(input.message).length <= 1000);

export type GiftEnquiry = z.output<typeof enquiry>;
export function parseGiftEnquiry(input: unknown) {
  const parsed = enquiry.safeParse(input);
  return parsed.success ? parsed.data : null;
}

type SaveResult =
  | { status: "received" | "conflict" | "invalid" }
  | { status: "limited"; retryAfter: number };
export async function saveGiftEnquiry(
  input: GiftEnquiry,
  clientAddress: string,
  transact: typeof transaction = transaction,
): Promise<SaveResult> {
  const topic = getGiftEnquiryTopic(input);
  if (!topic) return { status: "invalid" };
  return transact(async (db) => {
    // Serialise retries for this UUID before spending a rate-limit token. A
    // second transaction sees the committed row and never records a duplicate.
    await db.query(
      "SELECT pg_advisory_xact_lock(hashtextextended($1::text, 0))",
      [input.requestId],
    );
    const values = [
      input.requestId,
      input.locale,
      topic.key,
      input.email,
      input.message,
    ];
    const existing = await db.query<{ matches: boolean }>(
      `SELECT locale = $2 AND guide = $3 AND email = $4 AND message = $5 AS matches
       FROM gift_enquiries WHERE request_id = $1`,
      values,
    );
    if (existing.rows.length)
      return { status: existing.rows[0].matches ? "received" : "conflict" };
    if (topic.pack) {
      const piece = await createStoreCatalog(db, () => true).getStoreProduct(
        topic.pack.slug,
        input.locale,
      );
      if (
        !piece ||
        (piece.sample && !piece.enquiryListing) ||
        !piece.variants.some((v) => v.id === topic.pack?.id && v.price > 0)
      )
        return { status: "invalid" };
    }
    if (topic.design) {
      // Recheck the actual storefront at submission. A bookmarked illustration
      // may have been withdrawn or replaced since the shopper opened the form.
      const product = await createStoreCatalog(db, () => true).getStoreProduct(
        topic.design.slug,
        input.locale,
      );
      if (!product || !getGiftBoxReading(product)) return { status: "invalid" };
    }
    const limit = await consumeRateLimit(
      "gift-enquiries:" + clientAddress,
      5,
      600,
      db,
    );
    if (!limit.allowed)
      return { status: "limited", retryAfter: limit.retryAfterSeconds };
    await db.query(
      "INSERT INTO gift_enquiries (request_id, locale, guide, email, message) VALUES ($1,$2,$3,$4,$5)",
      values,
    );
    return { status: "received" };
  });
}

export type InboxCursor = { direction: "older" | "newer"; id: string };
type InboxRow = Omit<GiftEnquiry, "guide" | "design" | "service"> & {
  createdAt: Date;
  topicKey: string;
};
const pageSize = 25;
export async function listGiftEnquiries(
  cursor?: InboxCursor,
  db: DatabaseClient = { query },
) {
  const newer = cursor?.direction === "newer";
  const direction = newer ? "ASC" : "DESC";
  const filter = cursor
    ? `WHERE (created_at, request_id) ${newer ? ">" : "<"} (SELECT created_at, request_id FROM gift_enquiries WHERE request_id = $1)`
    : "";
  const result = await db.query<InboxRow>(
    `SELECT request_id AS "requestId", created_at AS "createdAt", locale, guide AS "topicKey", email, message
     FROM gift_enquiries ${filter} ORDER BY created_at ${direction}, request_id ${direction} LIMIT ${pageSize + 1}`,
    cursor ? [cursor.id] : [],
  );
  const more = result.rows.length > pageSize;
  const rows = result.rows.slice(0, pageSize);
  if (newer) rows.reverse();
  return {
    rows,
    newer: (newer ? more : Boolean(cursor)) ? rows[0]?.requestId : undefined,
    older: newer || more ? rows.at(-1)?.requestId : undefined,
  };
}

/** Completed calendar days in the UAE. The inbox report only reads topic and locale totals. */
export async function giftEnquiryPeriods(
  now = new Date(),
  db: DatabaseClient = { query },
) {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Dubai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const end = new Date(today + "T00:00:00+04:00");
  const days28 = 28 * 86_400_000;
  const start = new Date(end.getTime() - days28);
  const previous = new Date(start.getTime() - days28);
  const result = await db.query<{
    topicKey: string;
    locale: "ar" | "en";
    recent: number;
    prior: number;
  }>(
    `SELECT guide AS "topicKey",locale,
     (count(*) FILTER(WHERE created_at >= $2))::integer AS recent,
     (count(*) FILTER(WHERE created_at < $2))::integer AS prior
     FROM gift_enquiries WHERE created_at >= $1 AND created_at < $3
     GROUP BY guide,locale ORDER BY recent DESC,prior DESC, guide,locale`,
    [previous, start, end],
  );
  return { end, start, previous, rows: result.rows };
}
