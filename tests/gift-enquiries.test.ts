import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient, transaction } from "../src/lib/db";
import {
  listGiftEnquiries,
  parseGiftEnquiry,
  saveGiftEnquiry,
} from "../src/lib/gift-enquiries";
import { handleGiftEnquiry } from "../src/lib/gift-enquiry-http";

const origin = "https://arabiansouq.online";
const sample = () => ({
  requestId: randomUUID(),
  locale: "en" as const,
  guide: "for-sister",
  email: "test+gift@example.com",
  message: "Is a set available?",
});
function post(
  input: unknown,
  form = false,
  headers: Record<string, string> = {},
) {
  const body =
    typeof input === "string"
      ? input
      : form
        ? new URLSearchParams(input as Record<string, string>).toString()
        : JSON.stringify(input);
  return new Request(origin + "/api/gift-enquiries", {
    method: "POST",
    headers: {
      Origin: origin,
      "Content-Type": form
        ? "application/x-www-form-urlencoded"
        : "application/json",
      ...headers,
    },
    body,
  });
}

test("enquiry validation accepts public guides, multiline messages and a bounded reply address", () => {
  const input = sample();
  assert.deepEqual(parseGiftEnquiry(input), input);
  assert.deepEqual(parseGiftEnquiry({ ...input, message: undefined }), {
    ...input,
    message: "",
  });
  assert.equal(
    parseGiftEnquiry({ ...input, message: "أختي\r\nتحب العود" })?.message,
    "أختي\nتحب العود",
  );
  assert.ok(parseGiftEnquiry({ ...input, message: "🎁".repeat(1000) }));
  assert.ok(parseGiftEnquiry({ ...input, message: "a\r\n".repeat(500) }));
  for (const extra of [
    { requestId: "not-a-uuid" },
    { requestId: "10000000-0000-1000-8000-000000000000" },
    { guide: "../admin" },
    { guide: "nonexistent" },
    { locale: "fr" },
    { email: "x" },
    { email: "a@example.com\nBcc:foo@example.com" },
    { message: "🎁".repeat(1001) },
    { message: "x\u0000" },
    { message: "\ud800" },
    { message: null },
    { extra: true },
  ]) {
    assert.equal(parseGiftEnquiry({ ...input, ...extra }), null);
  }
});

test("public transport enforces origin, bounded body, proper form redirect and private error responses", async () => {
  const input = sample();
  let writes = 0;
  const record: typeof saveGiftEnquiry = async (fields) => {
    writes++;
    assert.equal(fields.email, input.email);
    return { status: "received" };
  };
  const ok = await handleGiftEnquiry(post(input), record);
  assert.equal(ok.status, 200);
  assert.deepEqual(await ok.json(), { received: true });
  assert.match(ok.headers.get("cache-control") || "", /no-store/);
  const arabic = { ...input, locale: "ar" };
  const form = await handleGiftEnquiry(post(arabic, true), record);
  assert.equal(form.status, 303);
  assert.equal(
    form.headers.get("location"),
    origin + "/ar/gifts/for-sister?enquiry=received#gift-enquiry",
  );
  const malformed = await handleGiftEnquiry(
    post({ ...arabic, email: "BAD-sentinel" }, true),
    record,
  );
  assert.equal(malformed.status, 400);
  const body = await malformed.text();
  assert.match(body, /dir="rtl"/);
  assert.match(body, /href="\/ar\/gifts\/for-sister#gift-enquiry"/);
  assert.doesNotMatch(body, /BAD-sentinel/);
  for (const [req, code] of [
    [post(input, false, { Origin: "https://elsewhere.example" }), 403],
    [post(input, true, { "Sec-Fetch-Site": "cross-site" }), 403],
    [post(input, false, { "Content-Type": "text/plain" }), 415],
    [post("{"), 400],
    [post("locale=en&locale=ar", true), 400],
    [post("message=%E4%", true), 400],
    [post("x".repeat(24577)), 413],
    [post("x".repeat(24577), true), 413],
  ] as const)
    assert.equal((await handleGiftEnquiry(req, record)).status, code);
  assert.equal(writes, 2);
  for (const formMode of [true, false]) {
    const conflict = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => ({ status: "conflict" }),
    );
    assert.equal(conflict.status, 409);
    const limited = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => ({ status: "limited", retryAfter: 123 }),
    );
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get("retry-after"), "123");
    const unavailable = await handleGiftEnquiry(
      post(arabic, formMode),
      async () => {
        throw Error("sensitive internal info");
      },
    );
    assert.equal(unavailable.status, 503);
    assert.doesNotMatch(
      await unavailable.text(),
      /sensitive internal info|example.com/,
    );
  }
});

test("Postgres persists one enquiry across retries, enforces per-client limits, and pages the protected inbox stably", async () => {
  const pg = new PGlite();
  const adapt = (db: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await db.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const transact: typeof transaction = (fn) =>
    pg.transaction((tx) => fn(adapt(tx)));
  try {
    await pg.exec(
      "CREATE ROLE arabian_app; GRANT USAGE ON SCHEMA public TO arabian_app;",
    );
    for (const migration of ["001_catalogue.sql", "009_gift_enquiries.sql"]) {
      await pg.exec(
        await readFile(
          new URL("../db/migrations/" + migration, import.meta.url),
          "utf8",
        ),
      );
    }
    await pg.exec(
      "GRANT SELECT,INSERT,UPDATE,DELETE ON rate_limits TO arabian_app; SET ROLE arabian_app;",
    );
    const input = sample();
    const save: typeof saveGiftEnquiry = (data, bucket) =>
      saveGiftEnquiry(data, bucket, transact);
    const responses = await Promise.all([
      handleGiftEnquiry(post(input), save),
      handleGiftEnquiry(post(input, true), save),
    ]);
    assert.deepEqual(
      responses.map((r) => r.status),
      [200, 303],
    );
    assert.equal(
      (await handleGiftEnquiry(post({ ...input, message: "changed" }), save))
        .status,
      409,
    );
    assert.equal(
      (await pg.query<{ hits: number }>("SELECT hits FROM rate_limits")).rows[0]
        .hits,
      1,
    );
    for (let i = 0; i < 4; i++)
      assert.equal((await handleGiftEnquiry(post(sample()), save)).status, 200);
    const sixth = await handleGiftEnquiry(post(sample()), save);
    assert.equal(sixth.status, 429);
    assert.ok(Number(sixth.headers.get("retry-after")) > 0);
    assert.deepEqual(
      await (await handleGiftEnquiry(post(input), save)).json(),
      { received: true },
    );
    assert.equal(
      (
        await pg.query<{ count: number }>(
          "SELECT count(*)::integer AS count FROM gift_enquiries",
        )
      ).rows[0].count,
      5,
    );
    const inbox = await listGiftEnquiries(undefined, adapt(pg));
    assert.equal(inbox.rows.length, 5);
    assert.deepEqual([inbox.newer, inbox.older], [undefined, undefined]);
    assert.ok(
      inbox.rows.some(
        (row) =>
          row.requestId === input.requestId &&
          row.message === input.message &&
          row.email === input.email,
      ),
    );
    const privileges = await pg.query(
      "SELECT has_table_privilege(current_user,'gift_enquiries','UPDATE') AS can_update, has_table_privilege(current_user,'gift_enquiries','DELETE') AS can_delete",
    );
    assert.deepEqual(privileges.rows[0], {
      can_update: false,
      can_delete: false,
    });
    await pg.query(`INSERT INTO gift_enquiries(request_id,locale,guide,email,message,created_at)
        SELECT gen_random_uuid(),'ar','for-family','other@example.com','',now() FROM generate_series(1,50)`);
    const first = await listGiftEnquiries(undefined, adapt(pg));
    const second = await listGiftEnquiries(
      { direction: "older", id: first.older! },
      adapt(pg),
    );
    const third = await listGiftEnquiries(
      { direction: "older", id: second.older! },
      adapt(pg),
    );
    assert.deepEqual(
      [first.rows.length, second.rows.length, third.rows.length],
      [25, 25, 5],
    );
    assert.equal(first.newer, undefined);
    assert.equal(third.older, undefined);
    assert.equal(
      new Set(
        [...first.rows, ...second.rows, ...third.rows].map((r) => r.requestId),
      ).size,
      55,
    );
    await pg.query(
      "INSERT INTO gift_enquiries(request_id,locale,guide,email) VALUES($1,'ar','for-family','new@example.com')",
      [randomUUID()],
    );
    const previous = await listGiftEnquiries(
      { direction: "newer", id: third.newer! },
      adapt(pg),
    );
    assert.deepEqual(
      previous.rows.map((r) => r.requestId),
      second.rows.map((r) => r.requestId),
    );
    assert.equal(
      (
        await listGiftEnquiries(
          { direction: "older", id: randomUUID() },
          adapt(pg),
        )
      ).rows.length,
      0,
    );
  } finally {
    await pg.close();
  }
});
