import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash, randomBytes } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { QueryResult, QueryResultRow } from "pg";
import type { DatabaseClient } from "../src/lib/db";
import type { AdminDatabase } from "../src/lib/admin/database";
import {
  saveAdminBrand,
  saveAdminProduct,
  saveAdminSettings,
} from "../src/lib/admin/native";
import {
  adminSessionCookie,
  authenticateAdmin,
  createAdminSession,
  clearAdminSessionCookie,
  derivePassword,
  getAdminAuthenticationState,
  isAdminAuthConfigured,
  isSessionToken,
  requestSessionToken,
  revokeAdminSession,
  sessionDigest,
  setupAdminOwner,
  validOwnerPassword,
  verifyAdminSession,
  verifyAdminPassword,
  verifySetupToken,
} from "../src/lib/admin/auth";
import { AdminError } from "../src/lib/admin/errors";
import {
  adminErrorResponse,
  readAdminJson,
  requireAdminOrigin,
} from "../src/lib/admin/http";
import {
  parseBrandInput,
  parseListParams,
  parseOrderAction,
  parseProductInput,
} from "../src/lib/admin/validation";
import type { ProductInput } from "../src/lib/admin/validation";
import { GET as overviewRoute } from "../src/app/api/admin/overview/route";
import { applyCount, inventoryRows } from "../src/lib/admin/inventory";
import { POST as countRoute } from "../src/app/api/admin/inventory/route";
import { POST as productRoute } from "../src/app/api/admin/products/route";
import { POST as brandRoute } from "../src/app/api/admin/brands/route";
import { POST as settingsRoute } from "../src/app/api/admin/settings/route";
import { POST as loginRoute } from "../src/app/api/admin/login/route";

const isCode = (code: string) => (error: unknown) =>
  error instanceof AdminError && error.code === code;
const request = (headers: Record<string, string> = {}, body?: string) =>
  new Request("https://arabiansouq.example/api/admin/products", {
    method: body ? "POST" : "GET",
    headers: {
      origin: "https://arabiansouq.example",
      "content-type": "application/json",
      ...headers,
    },
    ...(body ? { body } : {}),
  });
const bilingual = { en: "Approved item", ar: "قطعة معتمدة" };
function product() {
  return {
    slug: "approved-item",
    name: { ...bilingual },
    description: { ...bilingual },
    story: { en: "", ar: "" },
    brandId: "al-mutalib",
    category: "fragrance",
    status: "DRAFT",
    image: "/images/fragrance.webp",
    gallery: [],
    specs: [],
    notes: [],
    badge: null,
    featured: false,
    isSample: false,
    variants: [
      {
        sku: "ATTAR-12",
        label: { en: "12 ml", ar: "١٢ مل" },
        priceMinor: 19000,
        stockOnHand: 5,
        active: true,
      },
    ],
  };
}

test("owner access stays unavailable without explicitly enabled secure database configuration", async () => {
  for (const env of [
    {},
    { ADMIN_AUTH_ENABLED: "false" },
    { ADMIN_AUTH_ENABLED: "true", ADMIN_SESSION_SECRET: "short" },
    {
      ADMIN_AUTH_ENABLED: "true",
      ADMIN_SESSION_SECRET: "x".repeat(48),
      ADMIN_PASSWORD_HASH: "plaintext",
    },
  ]) {
    assert.equal(await isAdminAuthConfigured(env), false);
    assert.deepEqual(await getAdminAuthenticationState(env), {
      authConfigured: false,
      setupAvailable: false,
    });
  }
  assert.equal(
    await verifyAdminSession(randomBytes(32).toString("base64url"), {}),
    null,
  );
});
test("owner setup tokens are hash checked and do not accept guessed, malformed or oversized tokens", () => {
  const token = randomBytes(32).toString("base64url");
  const hash = createHash("sha256").update(token).digest("hex");
  assert.equal(verifySetupToken(token, hash), true);
  assert.equal(verifySetupToken(token + "a", hash), false);
  assert.equal(verifySetupToken("short", hash), false);
  assert.equal(verifySetupToken(token, "not-a-hash"), false);
  assert.equal(verifySetupToken("x".repeat(513), hash), false);
  assert.equal(validOwnerPassword("short"), false);
  assert.equal(validOwnerPassword("Strong owner password for tests"), true);
  assert.equal(validOwnerPassword("ط".repeat(513)), false);
});
test("opaque sessions have no claims in the cookie and ambiguous cookie headers are rejected", () => {
  const token = randomBytes(32).toString("base64url");
  assert.equal(isSessionToken(token), true);
  assert.equal(isSessionToken(token + ".signature"), false);
  assert.match(sessionDigest(token), /^[a-f0-9]{64}$/);
  assert.notEqual(sessionDigest(token), token);
  assert.equal(
    requestSessionToken(request({ cookie: `arabian_admin=${token}` })),
    token,
  );
  assert.equal(
    requestSessionToken(
      request({ cookie: `arabian_admin=${token}; arabian_admin=other` }),
    ),
    undefined,
  );
  assert.equal(
    requestSessionToken(request({ cookie: `different_admin=${token}` })),
    undefined,
  );
  const cookie = adminSessionCookie(token);
  for (const attribute of [
    "HttpOnly",
    "Secure",
    "SameSite=Strict",
    "Path=/",
    "Max-Age=28800",
  ])
    assert.ok(cookie.includes(attribute));
  assert.ok(!cookie.includes("Domain="));
  assert.ok(clearAdminSessionCookie().includes("Max-Age=0"));
});
test("all privileged mutation routes fail closed before accessing the database when owner access is disabled", async () => {
  const original = process.env.ADMIN_AUTH_ENABLED;
  process.env.ADMIN_AUTH_ENABLED = "false";
  try {
    assert.equal((await overviewRoute(request())).status, 503);
    for (const route of [
      countRoute,
      productRoute,
      brandRoute,
      settingsRoute,
      loginRoute,
    ])
      assert.equal((await route(request({}, "{}"))).status, 503);
    assert.equal(
      (
        await productRoute(
          request({ origin: "https://untrusted.example" }, "{}"),
        )
      ).status,
      403,
    );
  } finally {
    if (original === undefined) delete process.env.ADMIN_AUTH_ENABLED;
    else process.env.ADMIN_AUTH_ENABLED = original;
  }
});
test("admin requests enforce exact same-origin and endpoint-specific bounded UTF-8 JSON", async () => {
  assert.throws(
    () => requireAdminOrigin(request({ origin: "https://untrusted.example" })),
    isCode("INVALID_ORIGIN"),
  );
  assert.throws(
    () => requireAdminOrigin(request({ origin: "" })),
    isCode("INVALID_ORIGIN"),
  );
  await assert.rejects(
    readAdminJson(request({}, "[]")),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    readAdminJson(request({}, "{")),
    isCode("INVALID_INPUT"),
  );
  const larger = JSON.stringify({ description: "x".repeat(5000) });
  await assert.rejects(
    readAdminJson(request({}, larger)),
    isCode("INVALID_INPUT"),
  );
  assert.equal(
    (await readAdminJson(request({}, larger), 65536)).description,
    "x".repeat(5000),
  );
  await assert.rejects(
    readAdminJson(
      request({}, JSON.stringify({ value: "x".repeat(65536) })),
      65536,
    ),
    isCode("INVALID_INPUT"),
  );
});
test("catalogue editing requires bilingual fields, integer prices, valid stock and approved image hosts", () => {
  const input = product();
  assert.equal(parseProductInput(input).variants[0].priceMinor, 19000);
  const invalids = [
    { ...input, name: { en: "English only" } },
    { ...input, price: 1 },
    { ...input, image: "https://localhost/private" },
    { ...input, image: "javascript:alert(1)" },
    { ...input, category: "arbitrary" },
    { ...input, status: "DELETED" },
    { ...input, variants: [{ ...input.variants[0], priceMinor: 0.5 }] },
    { ...input, variants: [{ ...input.variants[0], stockOnHand: -1 }] },
    { ...input, variants: [input.variants[0], input.variants[0]] },
    {
      ...input,
      status: "ACTIVE",
      variants: [{ ...input.variants[0], priceMinor: 0 }],
    },
    {
      ...input,
      status: "ACTIVE",
      variants: [
        input.variants[0],
        { ...input.variants[0], sku: "UNPRICED-SIZE", priceMinor: 0 },
      ],
    },
  ];
  for (const invalid of invalids)
    assert.throws(() => parseProductInput(invalid), isCode("INVALID_INPUT"));
});
test("existing product and variant edits require concurrency revisions and reject duplicate variant IDs", () => {
  const input = product();
  const id = "cc88bbc9-f340-4cb5-a493-306209b746c4";
  const variantId = "cc88bbc9-f340-4cb5-a493-306209b746c5";
  assert.throws(
    () => parseProductInput({ ...input, id }),
    isCode("INVALID_INPUT"),
  );
  const valid = {
    ...input,
    id,
    revision: "21",
    variants: [{ ...input.variants[0], id: variantId, revision: "22" }],
  };
  assert.equal(parseProductInput(valid).revision, "21");
  assert.throws(
    () =>
      parseProductInput({
        ...valid,
        variants: [{ ...valid.variants[0], revision: undefined }],
      }),
    isCode("INVALID_INPUT"),
  );
  assert.throws(
    () =>
      parseProductInput({
        ...valid,
        variants: [valid.variants[0], { ...valid.variants[0], sku: "OTHER" }],
      }),
    isCode("INVALID_INPUT"),
  );
  assert.throws(
    () =>
      parseProductInput({
        ...valid,
        variants: [
          valid.variants[0],
          { ...valid.variants[0], id: variantId.toUpperCase(), sku: "OTHER" },
        ],
      }),
    isCode("INVALID_INPUT"),
  );
});
test("new brands use a safe stable handle and complete bilingual details", () => {
  const brand = {
    id: "new-house",
    name: bilingual,
    tagline: bilingual,
    description: bilingual,
    image: "/images/fashion.webp",
    wordmark: "NEW HOUSE",
    active: true,
  };
  assert.equal(parseBrandInput(brand).id, "new-house");
  for (const bad of [
    { ...brand, id: "../admin" },
    { ...brand, name: { en: "Missing Arabic", ar: "" } },
    { ...brand, active: "true" },
  ])
    assert.throws(() => parseBrandInput(bad), isCode("INVALID_INPUT"));
});
test("list pagination is bounded and order actions cannot forge payment success or refunds", () => {
  assert.deepEqual(
    parseListParams(new URL("https://site.test/?page=2&q=oud")),
    { page: 2, pageSize: 25, q: "oud" },
  );
  for (const query of [
    "page=0",
    "page=2.5",
    "pageSize=500",
    "page=-1",
    "q=" + "x".repeat(101),
  ])
    assert.throws(
      () => parseListParams(new URL(`https://site.test/?${query}`)),
      isCode("INVALID_INPUT"),
    );
  const orderId = "cc88bbc9-f340-4cb5-a493-306209b746c4";
  assert.deepEqual(parseOrderAction({ orderId, action: "fulfilled" }), {
    orderId,
    action: "fulfilled",
  });
  for (const action of ["paid", "refunded", "delete", {}])
    assert.throws(
      () => parseOrderAction({ orderId, action }),
      isCode("INVALID_INPUT"),
    );
  assert.equal(
    parseOrderAction({
      orderId,
      action: "review_payment",
      review: {
        note: "Checked the payment account.",
        approvePartialRefund: false,
      },
    }).action,
    "review_payment",
  );
  for (const review of [
    { note: "short", approvePartialRefund: false },
    { note: "Checked the payment account.", approvePartialRefund: "true" },
    {
      note: "Checked the payment account.",
      approvePartialRefund: false,
      paymentSessionId: "../other",
    },
  ])
    assert.throws(
      () => parseOrderAction({ orderId, action: "review_payment", review }),
      isCode("INVALID_INPUT"),
    );
});
test("database failures are redacted and private responses never cache", async () => {
  const response = adminErrorResponse(
    new Error("postgres://password@private-host/customer@example.com"),
  );
  assert.equal(response.status, 503);
  assert.match(response.headers.get("cache-control")!, /no-store/);
  const body = await response.text();
  assert.ok(!body.includes("password"));
  assert.ok(!body.includes("customer@example"));
});
test("stdin password helper derives a usable hash without accepting command-line credentials", async () => {
  const password = "Long test password never deployed";
  const hash = execFileSync(
    process.execPath,
    ["scripts/hash-admin-password.mjs"],
    { input: password + "\n", encoding: "utf8" },
  ).trim();
  assert.match(hash, /^[a-f0-9]{32}:[a-f0-9]{128}$/);
  const [salt, expected] = hash.split(":");
  assert.equal(
    (await derivePassword(password, Buffer.from(salt, "hex"))).toString("hex"),
    expected,
  );
  assert.throws(() =>
    execFileSync(
      process.execPath,
      ["scripts/hash-admin-password.mjs", "not-accepted"],
      { encoding: "utf8", stdio: "pipe" },
    ),
  );
});

test("owner access and catalogue writes use the migrated PostgreSQL schema", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const migrations = new URL("../db/migrations/", import.meta.url);
  for (const file of (await readdir(migrations)).sort()) {
    if (/^\d{3}_.*\.sql$/.test(file)) {
      await pg.exec(await readFile(new URL(file, migrations), "utf8"));
    }
  }
  const adapt = (source: Pick<PGlite, "query">): DatabaseClient => ({
    async query<T extends QueryResultRow = QueryResultRow>(
      sql: string,
      values: unknown[] = [],
    ): Promise<QueryResult<T>> {
      const result = await source.query<T>(sql, values);
      return {
        rows: result.rows,
        rowCount: result.affectedRows ?? result.rows.length,
        command: "",
        oid: 0,
        fields: [],
      };
    },
  });
  const database: AdminDatabase = {
    ...adapt(pg),
    transaction: (operation) =>
      pg.transaction((client) => operation(adapt(client))),
    isConfigured: () => true,
  };
  const token = randomBytes(32).toString("base64url");
  const password = "Integration-only owner password";
  const env = {
    ADMIN_AUTH_ENABLED: "true",
    ADMIN_SESSION_SECRET: "integration-only-".repeat(4),
    ADMIN_SETUP_TOKEN_HASH: sessionDigest(token),
  };

  await t.test(
    "one-time owner setup commits a hash and audit; guessed tokens create nothing",
    async () => {
      assert.deepEqual(await getAdminAuthenticationState(env, database), {
        authConfigured: false,
        setupAvailable: true,
      });
      await assert.rejects(
        setupAdminOwner("x".repeat(43), password, env, database),
        isCode("UNAUTHORIZED"),
      );
      assert.equal(
        (
          await database.query(
            "SELECT count(*)::int AS total FROM admin_credentials",
          )
        ).rows[0].total,
        0,
      );
      await setupAdminOwner(token, password, env, database);
      assert.deepEqual(await getAdminAuthenticationState(env, database), {
        authConfigured: true,
        setupAvailable: false,
      });
      const credential = (
        await database.query("SELECT password_hash FROM admin_credentials")
      ).rows[0].password_hash;
      assert.match(credential, /^[a-f0-9]{32}:[a-f0-9]{128}$/);
      assert.ok(!credential.includes(password));
      assert.equal(await verifyAdminPassword(password, env, database), true);
      assert.equal(
        await verifyAdminPassword("Incorrect test password", env, database),
        false,
      );
      await assert.rejects(
        setupAdminOwner(token, "Replacement test password", env, database),
        isCode("CONFLICT"),
      );
      assert.equal(
        (
          await database.query(
            "SELECT count(*)::int AS total FROM audit_log WHERE action='owner.created'",
          )
        ).rows[0].total,
        1,
      );
    },
  );

  await t.test(
    "opaque sessions persist, expire, revoke on sign-out and invalidate after secret rotation",
    async () => {
      const session = await createAdminSession(env, database);
      assert.equal(session.length, 43);
      const row = (
        await database.query("SELECT token_hash FROM admin_sessions")
      ).rows[0];
      assert.equal(row.token_hash, sessionDigest(session));
      assert.notEqual(row.token_hash, session);
      assert.ok(await verifyAdminSession(session, env, database));
      assert.equal(
        await verifyAdminSession(
          randomBytes(32).toString("base64url"),
          env,
          database,
        ),
        null,
      );
      assert.equal(
        await verifyAdminSession(
          session,
          { ...env, ADMIN_SESSION_SECRET: "rotated-test-secret-".repeat(3) },
          database,
        ),
        null,
      );
      await revokeAdminSession(
        request({ cookie: `arabian_admin=${session}` }),
        database,
      );
      assert.equal(await verifyAdminSession(session, env, database), null);
      const expired = await createAdminSession(env, database);
      await database.query(
        "UPDATE admin_sessions SET created_at=now()-interval '2 hours',expires_at=now()-interval '1 hour' WHERE token_hash=$1",
        [sessionDigest(expired)],
      );
      assert.equal(await verifyAdminSession(expired, env, database), null);
    },
  );

  await t.test(
    "a password rotation during login cannot grant the old password a current-version session",
    async () => {
      const originalHash = (
        await database.query("SELECT password_hash FROM admin_credentials")
      ).rows[0].password_hash;
      const replacementPassword = "A replacement integration-only password";
      const salt = randomBytes(16);
      const replacementHash = `${salt.toString("hex")}:${(await derivePassword(replacementPassword, salt)).toString("hex")}`;
      let rotated = false;
      const rotating: AdminDatabase = {
        ...database,
        async query<T extends QueryResultRow = QueryResultRow>(
          sql: string,
          values: unknown[] = [],
        ): Promise<QueryResult<T>> {
          const result = await database.query<T>(sql, values);
          if (!rotated && sql.startsWith("SELECT password_hash")) {
            rotated = true;
            await database.query(
              "UPDATE admin_credentials SET password_hash=$1 WHERE singleton='owner'",
              [replacementHash],
            );
          }
          return result;
        },
      };
      try {
        const obsoleteSession = await authenticateAdmin(
          password,
          env,
          rotating,
        );
        assert.equal(rotated, true);
        assert.equal(
          await verifyAdminSession(obsoleteSession, env, database),
          null,
        );
        await assert.rejects(
          authenticateAdmin(password, env, database),
          isCode("UNAUTHORIZED"),
        );
        const validSession = await authenticateAdmin(
          replacementPassword,
          env,
          database,
        );
        assert.ok(await verifyAdminSession(validSession, env, database));
      } finally {
        await database.query(
          "UPDATE admin_credentials SET password_hash=$1 WHERE singleton='owner'",
          [originalHash],
        );
      }
    },
  );

  const brand = {
    id: "al-mutalib",
    name: { ...bilingual },
    tagline: { ...bilingual },
    description: { ...bilingual },
    image: "/images/fragrance.webp",
    wordmark: "TEST HOUSE",
    active: true,
  };
  await saveAdminBrand(brand, database);
  async function editableBrand() {
    return (
      await database.query(
        "SELECT id,xmin::text AS revision,name,tagline,description,image,wordmark,active FROM brands WHERE id=$1",
        [brand.id],
      )
    ).rows[0];
  }
  const created = await saveAdminProduct(product(), database);
  await t.test(
    "stock counts are atomic, auditable and respect reservations, sample state and stale revisions",
    async () => {
      const add = await saveAdminProduct(
        {
          ...product(),
          slug: "test-other",
          variants: [{ ...product().variants[0], sku: "TEST-OTHER" }],
        },
        database,
      );
      const demo = await saveAdminProduct(
        {
          ...product(),
          slug: "test-demo",
          isSample: true,
          enquiryListing: true,
          status: "ACTIVE",
          variants: [{ ...product().variants[0], sku: "TEST-DEMO" }],
        },
        database,
      );
      await database.query(
        "UPDATE variants SET stock_reserved=2 WHERE sku='TEST-OTHER'",
      );
      const list = await inventoryRows(database);
      const count = (sku: string, n: number) => {
        const { id, revision, productRevision } = list.find(
          (r) => r.sku === sku,
        )!;
        return { id, revision, productRevision, count: n, sku };
      };
      const a = count("ATTAR-12", 6),
        b = count("TEST-OTHER", 2);
      const save = (...changes: unknown[]) =>
        applyCount({ reference: "warehouse A", changes }, database);
      assert.ok(
        list.some(
          (r) => r.sku === "TEST-DEMO" && r.listed && r.sample && r.free === 0,
        ),
      );
      await assert.rejects(save(a, a), isCode("INVALID_INPUT"));
      await assert.rejects(
        save(a, { ...b, count: 1 }),
        isCode("RESERVED_STOCK"),
      );
      await assert.rejects(
        save(a, count("TEST-DEMO", 2)),
        isCode("STALE_RECORD"),
      );
      assert.equal(
        (await inventoryRows(database)).find((r) => r.id === a.id)?.counted,
        5,
      );
      const demoCount = { ...count("TEST-DEMO", 100), enquiry: true };
      await save(demoCount);
      const counted = (await inventoryRows(database)).find(
        (r) => r.id === demoCount.id,
      )!;
      assert.equal(counted.counted, 100);
      assert.equal(counted.free, 0);
      await database.query(
        "UPDATE variants SET stock_on_hand=0,inventory_mode='components' WHERE id=$1",
        [demoCount.id],
      );
      const boxed = (await inventoryRows(database)).find(
        (r) => r.id === demoCount.id,
      )!;
      await save({ ...demoCount, revision: boxed.revision });
      const after = (await inventoryRows(database)).find(
        (r) => r.id === demoCount.id,
      )!;
      assert.equal(after.counted, 100);
      assert.equal(after.free, 0);
      assert.equal(
        (
          await database.query(
            "SELECT stock_on_hand FROM variants WHERE id=$1",
            [demoCount.id],
          )
        ).rows[0].stock_on_hand,
        0,
      );
      const receipt = await save(a, b);
      assert.equal(receipt.count, 2);
      assert.equal(
        (
          await database.query(
            "SELECT details FROM audit_log WHERE entity_id=$1",
            [receipt.batchId],
          )
        ).rows[0].details.changes.length,
        2,
      );
      await assert.rejects(save(a, b), isCode("STALE_RECORD"));
      assert.equal(
        (await inventoryRows(database)).find((r) => r.id === b.id)?.free,
        0,
      );
      // Leave the shared catalogue fixture at its original count for later tests.
      await database.query("UPDATE variants SET stock_on_hand=5 WHERE id=$1", [
        a.id,
      ]);
      await database.query("DELETE FROM variants WHERE product_id IN ($1,$2)", [
        demo.id,
        add.id,
      ]);
      await database.query("DELETE FROM products WHERE id IN ($1,$2)", [
        demo.id,
        add.id,
      ]);
    },
  );
  async function editable(): Promise<ProductInput> {
    const current = (
      await database.query(
        'SELECT id,slug,name,description,story,brand_id AS "brandId",category,status,image,gallery,specs,notes,badge,featured,is_sample AS "isSample",xmin::text AS revision FROM products WHERE id=$1',
        [created.id],
      )
    ).rows[0];
    const variants = (
      await database.query(
        'SELECT id,sku,label,price_minor::int AS "priceMinor",stock_on_hand AS "stockOnHand",active,xmin::text AS revision FROM variants WHERE product_id=$1 ORDER BY id',
        [created.id],
      )
    ).rows;
    return parseProductInput({ ...current, variants });
  }
  async function auditCount() {
    return (
      await database.query("SELECT count(*)::int AS total FROM audit_log")
    ).rows[0].total;
  }

  await t.test(
    "a duplicate new-house handle and a stale house editor cannot overwrite the existing brand",
    async () => {
      const original = await editableBrand();
      const before = await auditCount();
      await assert.rejects(
        saveAdminBrand(
          { ...brand, wordmark: "ACCIDENTAL REPLACEMENT" },
          database,
        ),
        isCode("CONFLICT"),
      );
      assert.deepEqual(await editableBrand(), original);
      assert.equal(await auditCount(), before);
      await saveAdminBrand(
        { ...original, wordmark: "APPROVED EDIT" },
        database,
      );
      const saved = await editableBrand();
      assert.equal(saved.wordmark, "APPROVED EDIT");
      await assert.rejects(
        saveAdminBrand({ ...original, wordmark: "STALE EDIT" }, database),
        isCode("STALE_RECORD"),
      );
      assert.deepEqual(await editableBrand(), saved);
    },
  );

  await t.test(
    "stale checkout settings cannot restore old shipping charges or tax",
    async () => {
      const settings = {
        enabled: false,
        currency: "AED",
        taxRateBps: 500,
        taxShipping: false,
        shippingZones: [{ country: "AE", feeMinor: 1000 }],
        policiesApproved: false,
      };
      await saveAdminSettings({ settings, expectedRevision: null }, database);
      const original = (
        await database.query(
          "SELECT value,xmin::text AS revision FROM commerce_settings WHERE key='checkout'",
        )
      ).rows[0];
      const updated = {
        ...settings,
        taxRateBps: 0,
        pricesIncludeTax: true,
        shippingZones: [{ country: "AE", feeMinor: 2000 }],
      };
      await saveAdminSettings(
        { settings: updated, expectedRevision: original.revision },
        database,
      );
      const before = await auditCount();
      await assert.rejects(
        saveAdminSettings(
          { settings, expectedRevision: original.revision },
          database,
        ),
        isCode("STALE_RECORD"),
      );
      await assert.rejects(
        saveAdminSettings({ settings, expectedRevision: null }, database),
        isCode("STALE_RECORD"),
      );
      assert.deepEqual(
        (
          await database.query(
            "SELECT value FROM commerce_settings WHERE key='checkout'",
          )
        ).rows[0].value,
        updated,
      );
      assert.equal(await auditCount(), before);
    },
  );

  await t.test(
    "product updates use optimistic product revisions and record price and stock history",
    async () => {
      const original = await editable();
      const next = {
        ...original,
        name: { en: "Edited test item", ar: "قطعة اختبار معدلة" },
        variants: original.variants.map((variant) => ({
          ...variant,
          priceMinor: 21000,
          stockOnHand: 7,
        })),
      };
      await saveAdminProduct(next, database);
      const saved = await editable();
      assert.equal(saved.name.en, "Edited test item");
      assert.equal(saved.variants[0].priceMinor, 21000);
      assert.equal(saved.variants[0].stockOnHand, 7);
      assert.notEqual(saved.revision, original.revision);
      await assert.rejects(
        saveAdminProduct(original, database),
        isCode("STALE_RECORD"),
      );
      const audit = (
        await database.query(
          "SELECT details FROM audit_log WHERE entity_id=$1 AND action='product.updated' ORDER BY created_at DESC LIMIT 1",
          [created.id],
        )
      ).rows[0].details;
      assert.equal(audit.variants[0].next.priceMinor, 21000);
      assert.equal(audit.variants[0].previous.stock_on_hand, 5);
    },
  );

  await t.test(
    "checkout stock changes invalidate a variant edit and reserved inventory cannot be removed",
    async () => {
      const stale = await editable();
      await database.query("UPDATE variants SET stock_reserved=3 WHERE id=$1", [
        stale.variants[0].id,
      ]);
      await assert.rejects(
        saveAdminProduct(stale, database),
        isCode("STALE_RECORD"),
      );
      const fresh = await editable();
      const before = await auditCount();
      const invalid = {
        ...fresh,
        name: { en: "Must roll back", ar: "يجب التراجع" },
        variants: fresh.variants.map((variant) => ({
          ...variant,
          stockOnHand: 2,
        })),
      };
      await assert.rejects(
        saveAdminProduct(invalid, database),
        isCode("RESERVED_STOCK"),
      );
      assert.deepEqual(await editable(), fresh);
      assert.equal(await auditCount(), before);
    },
  );

  await t.test(
    "an audit failure rolls back product and variant edits in the same transaction",
    async () => {
      const fresh = await editable();
      const before = await auditCount();
      await pg.exec(
        "ALTER TABLE audit_log ADD CONSTRAINT test_reject_update_audit CHECK (action<>'product.updated') NOT VALID",
      );
      try {
        await assert.rejects(
          saveAdminProduct(
            {
              ...fresh,
              name: { en: "Uncommitted edit", ar: "تعديل غير معتمد" },
              variants: fresh.variants.map((variant) => ({
                ...variant,
                priceMinor: 23000,
              })),
            },
            database,
          ),
          isCode("INVALID_INPUT"),
        );
        assert.deepEqual(await editable(), fresh);
        assert.equal(await auditCount(), before);
      } finally {
        await pg.exec(
          "ALTER TABLE audit_log DROP CONSTRAINT test_reject_update_audit",
        );
      }
    },
  );

  await t.test(
    "publishing respects active brand state and protects brands with live products",
    async () => {
      await saveAdminProduct(
        { ...(await editable()), status: "ACTIVE" },
        database,
      );
      await assert.rejects(
        saveAdminBrand({ ...(await editableBrand()), active: false }, database),
        isCode("BRAND_IN_USE"),
      );
      await saveAdminProduct(
        { ...(await editable()), status: "ARCHIVED" },
        database,
      );
      await saveAdminBrand(
        { ...(await editableBrand()), active: false },
        database,
      );
      await assert.rejects(
        saveAdminProduct({ ...(await editable()), status: "ACTIVE" }, database),
        isCode("INVALID_INPUT"),
      );
    },
  );
  await t.test(
    "publication cannot leave an omitted zero-priced active option purchasable",
    async () => {
      await saveAdminBrand(
        { ...(await editableBrand()), active: true },
        database,
      );
      const fresh = await editable();
      await database.query(
        "INSERT INTO variants(product_id,sku,label,price_minor,stock_on_hand,active) VALUES($1,'OMITTED-ZERO',$2::jsonb,0,5,true)",
        [created.id, JSON.stringify(bilingual)],
      );
      await assert.rejects(
        saveAdminProduct({ ...fresh, status: "ACTIVE" }, database),
        isCode("INVALID_INPUT"),
      );
      const row = (
        await database.query("SELECT status FROM products WHERE id=$1", [
          created.id,
        ])
      ).rows[0];
      assert.equal(row.status, "ARCHIVED");
    },
  );
});
