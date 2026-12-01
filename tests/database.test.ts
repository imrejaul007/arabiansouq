import test from "node:test";
import assert from "node:assert/strict";
import { databaseConfiguration, isDatabaseConfigured } from "../src/lib/db";
import { consumeRateLimit } from "../src/lib/rate-limit";

test("database configuration validates the URL and enforces verified TLS remotely", () => {
  assert.equal(isDatabaseConfigured({}), false);
  for (const DATABASE_URL of [
    "https://example.com/db",
    "postgres://localhost",
    "postgres://db.example/db?sslmode=disable",
    "postgres://db.example/db?sslmode=no-verify",
  ]) {
    assert.equal(isDatabaseConfigured({ DATABASE_URL }), false);
  }
  const config = databaseConfiguration({
    DATABASE_URL: "postgres://store:fictional@db.example/store?sslmode=require",
  });
  assert.ok(config);
  assert.deepEqual(config.ssl, { rejectUnauthorized: true });
  assert.equal(
    new URL(config.connectionString!).searchParams.has("sslmode"),
    false,
  );
  assert.equal(config.max, 5);
  assert.equal(
    databaseConfiguration({ DATABASE_URL: "postgres://localhost/store" })?.ssl,
    false,
  );
});

test("shared limiter hashes identifying keys, binds values, and fails closed", async () => {
  let values: unknown[] = [];
  const fake = {
    query: async (_text: string, params?: unknown[]) => {
      values = params ?? [];
      return { rows: [{ hits: 6, retry_after: 57 }], rowCount: 1 };
    },
  };
  const result = await consumeRateLimit(
    "login:192.0.2.1",
    5,
    60,
    fake as never,
  );
  assert.deepEqual(result, { allowed: false, retryAfterSeconds: 57 });
  assert.match(String(values[0]), /^[0-9a-f]{64}$/);
  assert.equal(values[1], 60);
  await assert.rejects(consumeRateLimit("login:example", 0, 60, fake as never));
  await assert.rejects(
    consumeRateLimit("login:example", 5, 60, {
      query: async () => {
        throw new Error("offline");
      },
    }),
  );
});
