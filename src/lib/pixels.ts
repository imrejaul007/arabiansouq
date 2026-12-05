import "server-only";
import { z } from "zod";
import { query } from "./db";
export const pixels = z
  .object({
    meta: z.string().regex(/^(?:\d{5,24})?$/),
    ga: z.string().regex(/^(?:G-[A-Z0-9]+)?$/),
    gtm: z.string().regex(/^(?:GTM-[A-Z0-9]+)?$/),
  })
  .strict();
export async function destinations() {
  const { rows } = await query(
    "select value from commerce_settings where key='pixels'",
  );
  return pixels.parse(rows[0]?.value ?? { meta: "", ga: "", gtm: "" });
}
