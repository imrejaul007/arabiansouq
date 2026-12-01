import test from "node:test";
import assert from "node:assert/strict";
import { databaseConfiguration, isDatabaseConfigured } from "../src/lib/db";
import { consumeRateLimit } from "../src/lib/rate-limit";
import { Client } from "pg";

test("database configuration validates the URL and enforces verified TLS remotely", () => {
  assert.equal(isDatabaseConfigured({}), false);
  for (const DATABASE_URL of [
    "https://example.com/db",
    "postgres://localhost",
    "postgres://db.example/db?sslmode=disable",
    "postgres://db.example/db?sslmode=no-verify",
    "postgres://db.example/db?ssl=no-verify",
    "postgres://db.example/db?ssl=0",
    "postgres://db.example/db?sslmode=require&sslmode=disable",
    "postgres://localhost/db?host=remote.example",
    "postgres://db.example/db?sslnegotiation=invalid",
    "postgres://db.example/db?sslnegotiation=postgres&sslnegotiation=direct",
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

test("the pg driver cannot replace verified TLS through connection-string SSL options", () => {
  for (const parameters of [
    "ssl=true&sslmode=require&uselibpqcompat=true",
    "sslnegotiation=direct",
    "ssl=true&sslmode=require&sslnegotiation=direct",
  ]) {
    const configuration = databaseConfiguration({
      DATABASE_URL: `postgres://store:fictional@db.example/store?${parameters}`,
      DATABASE_SSL_CA: "test-ca-certificate",
    });
    assert.ok(configuration);
    const client = new Client(configuration);
    // Inspect the driver's effective configuration without making a connection.
    assert.deepEqual(client.ssl, {
      rejectUnauthorized: true,
      ca: "test-ca-certificate",
    });
  }
  assert.deepEqual(
    databaseConfiguration({
      DATABASE_URL: "postgres://localhost/store?ssl=true",
    })?.ssl,
    { rejectUnauthorized: true },
  );
  assert.deepEqual(
    databaseConfiguration({
      DATABASE_URL: "postgres://localhost/store?sslmode=verify-ca",
    })?.ssl,
    { rejectUnauthorized: true },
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
