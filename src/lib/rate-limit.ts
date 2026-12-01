import "server-only";
import { createHash } from "node:crypto";
import { query, type DatabaseClient } from "./db";

/** Shared, atomic counters protect every application instance; failures deny access. */
export async function consumeRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
  database: DatabaseClient = { query },
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  if (
    !key ||
    key.length > 1024 ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 10000 ||
    !Number.isSafeInteger(windowSeconds) ||
    windowSeconds < 1 ||
    windowSeconds > 86400
  ) {
    throw new Error("Invalid rate limit configuration.");
  }
  const bucket = createHash("sha256").update(key).digest("hex");
  const result = await database.query<{ hits: number; retry_after: number }>(
    `
    WITH cleanup AS (
      DELETE FROM rate_limits WHERE bucket IN (
        SELECT bucket FROM rate_limits WHERE expires_at < now() - interval '1 day' LIMIT 100
      )
    )
    INSERT INTO rate_limits (bucket, hits, expires_at)
    VALUES ($1, 1, now() + $2::integer * interval '1 second')
    ON CONFLICT (bucket) DO UPDATE SET
      hits = CASE WHEN rate_limits.expires_at <= now() THEN 1 ELSE LEAST(rate_limits.hits + 1, 10000000) END,
      expires_at = CASE WHEN rate_limits.expires_at <= now() THEN now() + $2::integer * interval '1 second' ELSE rate_limits.expires_at END
    RETURNING hits, GREATEST(1, CEIL(EXTRACT(EPOCH FROM (expires_at - now()))))::integer AS retry_after
  `,
    [bucket, windowSeconds],
  );
  const value = result.rows[0];
  if (
    !value ||
    !Number.isSafeInteger(value.hits) ||
    !Number.isSafeInteger(value.retry_after)
  )
    throw new Error("Rate limit verification failed.");
  return { allowed: value.hits <= limit, retryAfterSeconds: value.retry_after };
}
