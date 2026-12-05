import { z } from "zod";
import { query } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rate-limit";
import { cleanPath, events, token } from "@/lib/measurement";
const key = z.string().refine((s) => token(s) === s);
const path = z.string().refine((s) => cleanPath(s) === s);
export const runtime = "nodejs";
const schema = z
  .object({
    id: z.uuid(),
    visit: z.uuid(),
    event: z.enum(events),
    page: path.min(1),
    product: key,
    control: z
      .string()
      .max(90)
      .regex(/^[\p{L}\p{M}\p{N} _+./:()-]*$/u),
    destination: path,
    source: key,
    campaign: key,
    device: z.enum(["mobile", "tablet", "desktop"]),
    variant: key,
    quantity: z.number().int().min(0).max(1000),
    amount_minor: z.number().int().min(0).max(1e11),
  })
  .strict();
const fail = (status: number) => new Response(null, { status });
export async function POST(req: Request) {
  if (
    req.headers.get("origin") !== new URL(req.url).origin ||
    req.headers.get("x-store-consent") !== "yes"
  )
    return fail(403);
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  const reader = req.body?.getReader();
  if (!reader) return fail(400);
  let raw = "";
  try {
    const decoder = new TextDecoder();
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((bytes += value.length) > 4096) {
        void reader.cancel();
        return fail(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    const e = schema.parse(JSON.parse(raw + decoder.decode()));
    try {
      const ip =
        req.headers.get("x-real-ip") ||
        req.headers.get("x-forwarded-for")?.split(",")[0] ||
        "local";
      if (!(await consumeRateLimit("metrics:" + ip, 300, 60)).allowed)
        return fail(429);
      await query(
        `WITH purge AS (DELETE FROM store_events WHERE id IN (SELECT id FROM store_events WHERE recorded<now()-interval '90 days' LIMIT 100))
 INSERT INTO store_events(id,visit,event,page,product,control,destination,source,campaign,device,variant,quantity,amount_minor) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) ON CONFLICT DO NOTHING`,
        [
          e.id,
          e.visit,
          e.event,
          e.page,
          e.product,
          e.control,
          e.destination,
          e.source,
          e.campaign,
          e.device,
          e.variant,
          e.quantity,
          e.amount_minor,
        ],
      );
      return fail(204);
    } catch {
      return fail(503);
    }
  } catch {
    return fail(400);
  }
}
