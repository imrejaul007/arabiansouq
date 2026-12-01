import assert from "node:assert/strict";
import { before, test } from "node:test";
import { execFileSync } from "node:child_process";
import {
  ADMIN_SESSION_SECONDS,
  adminSessionCookie,
  clearAdminSessionCookie,
  createAdminSession,
  derivePassword,
  isAdminAuthConfigured,
  requireAdminRequest,
  verifyAdminPassword,
  verifyAdminSession,
  verifyRequestSession,
} from "../src/lib/admin/auth";
import { AdminError } from "../src/lib/admin/errors";
import {
  adminErrorResponse,
  consumeLoginAttempt,
  readAdminJson,
  requireAdminOrigin,
} from "../src/lib/admin/http";
import {
  createAdminCommerceAdapter,
  isAdminCommerceConfigured,
  nativeAdminLinks,
  parseProductStatusUpdate,
} from "../src/lib/admin/shopify";
import { GET as overviewRoute } from "../src/app/api/admin/overview/route";
import { POST as updateProductRoute } from "../src/app/api/admin/products/route";
import { POST as loginRoute } from "../src/app/api/admin/login/route";

const testPassword = "A test password that is never deployed";
const authEnv = {
  ADMIN_PASSWORD_HASH: "",
  ADMIN_SESSION_SECRET: "test-session-secret-not-for-deployment-0123456789",
  ADMIN_AUTH_ENABLED: "true",
  ADMIN_LOGIN_PROTECTION: "vercel-firewall",
};
const commerceEnv = {
  SHOPIFY_STORE_DOMAIN: "test-shop.myshopify.com",
  SHOPIFY_ADMIN_ACCESS_TOKEN: "test-admin-token-not-for-deployment",
};
before(async () => {
  const salt = Buffer.alloc(16, 42);
  authEnv.ADMIN_PASSWORD_HASH = `${salt.toString("hex")}:${(await derivePassword(testPassword, salt)).toString("hex")}`;
});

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

test("admin authentication is unavailable without strong explicit configuration", async () => {
  for (const env of [
    {},
    { ...authEnv, ADMIN_SESSION_SECRET: "short" },
    { ...authEnv, ADMIN_PASSWORD_HASH: "plaintext" },
    { ...authEnv, ADMIN_AUTH_ENABLED: undefined },
    { ...authEnv, ADMIN_AUTH_ENABLED: "false" },
    { ...authEnv, ADMIN_LOGIN_PROTECTION: undefined },
    { ...authEnv, ADMIN_LOGIN_PROTECTION: "assumed" },
  ]) {
    assert.equal(isAdminAuthConfigured(env), false);
    assert.throws(() => createAdminSession(env), isCode("UNAVAILABLE"));
    await assert.rejects(
      verifyAdminPassword(testPassword, env),
      isCode("UNAVAILABLE"),
    );
  }
  assert.equal(isAdminAuthConfigured(authEnv), true);
});

test("disabling either activation gate also rejects an already signed session", () => {
  const token = createAdminSession(authEnv);
  assert.equal(
    verifyAdminSession(token, { ...authEnv, ADMIN_AUTH_ENABLED: "false" }),
    null,
  );
  assert.equal(
    verifyAdminSession(token, { ...authEnv, ADMIN_LOGIN_PROTECTION: "" }),
    null,
  );
});

test("actual protected admin routes never fetch data without a valid activated session", async () => {
  const keys = Object.keys({ ...authEnv, ...commerceEnv });
  const originalEnv = new Map(keys.map((key) => [key, process.env[key]]));
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls += 1;
    throw new Error("Unauthenticated provider access");
  }) as typeof fetch;
  try {
    Object.assign(process.env, authEnv, commerceEnv);
    const productBody = JSON.stringify({
      productId: "gid://shopify/Product/123",
      status: "DRAFT",
    });
    assert.equal((await overviewRoute(request())).status, 401);
    assert.equal(
      (await overviewRoute(request({ cookie: "arabian_admin=forged" }))).status,
      401,
    );
    assert.equal(
      (await updateProductRoute(request({}, productBody))).status,
      401,
    );
    assert.equal(
      (
        await updateProductRoute(
          request({ origin: "https://attacker.example" }, productBody),
        )
      ).status,
      403,
    );
    const token = createAdminSession(authEnv);
    process.env.ADMIN_AUTH_ENABLED = "false";
    assert.equal(
      (await overviewRoute(request({ cookie: `arabian_admin=${token}` })))
        .status,
      503,
    );
    assert.equal(
      (
        await loginRoute(
          request({}, JSON.stringify({ password: testPassword })),
        )
      ).status,
      503,
    );
    assert.equal(
      (
        await updateProductRoute(
          request({ cookie: `arabian_admin=${token}` }, productBody),
        )
      ).status,
      503,
    );
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of originalEnv) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});

test("scrypt validates the configured password without accepting malformed or incorrect values", async () => {
  assert.equal(await verifyAdminPassword(testPassword, authEnv), true);
  assert.equal(await verifyAdminPassword("wrong password", authEnv), false);
  assert.equal(
    await verifyAdminPassword({ password: testPassword }, authEnv),
    false,
  );
  assert.equal(await verifyAdminPassword("x".repeat(1025), authEnv), false);
});

test("signed sessions expire, reject tampering, and invalidate after credential rotation", () => {
  const now = 1_800_000_000_000;
  const token = createAdminSession(authEnv, now);
  assert.equal(
    verifyAdminSession(token, authEnv, now)?.exp,
    now / 1000 + ADMIN_SESSION_SECONDS,
  );
  assert.equal(
    verifyAdminSession(token, authEnv, now + ADMIN_SESSION_SECONDS * 1000),
    null,
  );
  assert.equal(verifyAdminSession(token + "a", authEnv, now), null);
  const [payload, signature] = token.split(".");
  const edited = JSON.parse(Buffer.from(payload, "base64url").toString());
  edited.exp += 3600;
  assert.equal(
    verifyAdminSession(
      `${Buffer.from(JSON.stringify(edited)).toString("base64url")}.${signature}`,
      authEnv,
      now,
    ),
    null,
  );
  assert.equal(
    verifyAdminSession(
      token,
      {
        ...authEnv,
        ADMIN_SESSION_SECRET: "different-session-secret-for-test-0123456789",
      },
      now,
    ),
    null,
  );
  assert.equal(
    verifyAdminSession(
      token,
      {
        ...authEnv,
        ADMIN_PASSWORD_HASH: "0".repeat(32) + ":" + "0".repeat(128),
      },
      now,
    ),
    null,
  );
  assert.equal(verifyAdminSession(token, authEnv, now - 120_000), null);
});

test("request session requires an authentic cookie and rejects duplicate cookie ambiguity", () => {
  const token = createAdminSession(authEnv);
  assert.ok(
    verifyRequestSession(
      request({ cookie: `arabian_admin=${token}` }),
      authEnv,
    ),
  );
  assert.equal(
    verifyRequestSession(
      request({ cookie: `arabian_admin=${token}; arabian_admin=other` }),
      authEnv,
    ),
    null,
  );
  assert.throws(
    () => requireAdminRequest(request(), authEnv),
    isCode("UNAUTHORIZED"),
  );
  assert.throws(
    () => requireAdminRequest(request(), {}),
    isCode("UNAVAILABLE"),
  );
});

test("session cookies are HttpOnly Secure SameSite Strict with bounded lifetime", () => {
  const cookie = adminSessionCookie(createAdminSession(authEnv));
  for (const attribute of [
    "HttpOnly",
    "Secure",
    "SameSite=Strict",
    "Max-Age=28800",
    "Path=/",
  ])
    assert.ok(cookie.includes(attribute));
  assert.ok(clearAdminSessionCookie().includes("Max-Age=0"));
  assert.ok(!cookie.includes("Domain="));
});

test("admin mutations reject foreign origins and malformed or oversized JSON", async () => {
  assert.throws(
    () => requireAdminOrigin(request({ origin: "https://attacker.example" })),
    isCode("INVALID_ORIGIN"),
  );
  assert.throws(
    () => requireAdminOrigin(request({ origin: "" })),
    isCode("INVALID_ORIGIN"),
  );
  await assert.rejects(
    readAdminJson(request({}, "{")),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    readAdminJson(request({}, "[]")),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    readAdminJson(request({}, "x".repeat(4097))),
    isCode("INVALID_INPUT"),
  );
});

test("product mutations cannot target variants, arbitrary fields or unsupported statuses", () => {
  const valid = { productId: "gid://shopify/Product/123", status: "DRAFT" };
  assert.deepEqual(parseProductStatusUpdate(valid), valid);
  for (const value of [
    { ...valid, price: 1 },
    { ...valid, productId: "gid://shopify/ProductVariant/123" },
    { ...valid, status: "DELETED" },
    { ...valid, status: {} },
    { ...valid, query: "mutation { shopDelete }" },
  ]) {
    assert.throws(
      () => parseProductStatusUpdate(value),
      isCode("INVALID_INPUT"),
    );
  }
});

test("admin provider configuration fails closed and safe native links cannot redirect elsewhere", async () => {
  assert.equal(isAdminCommerceConfigured({}), false);
  assert.equal(
    isAdminCommerceConfigured({
      ...commerceEnv,
      SHOPIFY_STORE_DOMAIN: "test-shop.myshopify.com.attacker.example",
    }),
    false,
  );
  assert.equal(
    nativeAdminLinks({ SHOPIFY_STORE_DOMAIN: "attacker.example" }),
    null,
  );
  assert.equal(
    nativeAdminLinks(commerceEnv)?.orders,
    "https://admin.shopify.com/store/test-shop/orders",
  );
  let calls = 0;
  const adapter = createAdminCommerceAdapter({}, (async () => {
    calls += 1;
    throw new Error();
  }) as typeof fetch);
  await assert.rejects(adapter.getOverview(), isCode("UNAVAILABLE"));
  assert.equal(calls, 0);
});

test("admin overview returns actual scoped counts and excludes customer PII", async () => {
  let sent: Record<string, unknown> = {};
  const adapter = createAdminCommerceAdapter(commerceEnv, (async (
    _url,
    init,
  ) => {
    sent = JSON.parse(String(init!.body));
    return Response.json({
      data: {
        products: {
          nodes: [
            {
              id: "gid://shopify/Product/1",
              title: "Attar",
              status: "DRAFT",
              totalInventory: 4,
            },
          ],
        },
        orders: {
          nodes: [
            {
              id: "gid://shopify/Order/1",
              name: "#1001",
              createdAt: "2026-12-01T10:00:00Z",
              displayFinancialStatus: "PAID",
              currentTotalPriceSet: {
                shopMoney: { amount: "100.00", currencyCode: "AED" },
              },
              email: "must-not-return@example.com",
            },
          ],
        },
        productsCount: { count: 1, precision: "EXACT" },
        ordersCount: { count: 1, precision: "EXACT" },
      },
    });
  }) as typeof fetch);
  const overview = await adapter.getOverview();
  assert.equal(overview.ordersWindowDays, 60);
  assert.equal(overview.counts.orders.count, 1);
  assert.equal(overview.orders[0].total.amount, "100.00");
  assert.equal(JSON.stringify(overview).includes("must-not-return"), false);
  assert.match(
    String((sent.variables as Record<string, unknown>).ordersQuery),
    /^created_at:/,
  );
});

test("product status update only sends allowed mutation fields and verifies the provider result", async () => {
  let sent: Record<string, unknown> = {};
  const adapter = createAdminCommerceAdapter(commerceEnv, (async (
    _url,
    init,
  ) => {
    sent = JSON.parse(String(init!.body));
    return Response.json({
      data: {
        productUpdate: {
          product: {
            id: "gid://shopify/Product/1",
            title: "Attar",
            status: "ARCHIVED",
          },
          userErrors: [],
        },
      },
    });
  }) as typeof fetch);
  assert.equal(
    (
      await adapter.updateProductStatus({
        productId: "gid://shopify/Product/1",
        status: "ARCHIVED",
      })
    ).status,
    "ARCHIVED",
  );
  assert.deepEqual(sent.variables, {
    product: { id: "gid://shopify/Product/1", status: "ARCHIVED" },
  });
});

test("provider errors never expose access tokens or provider messages", async () => {
  const adapter = createAdminCommerceAdapter(commerceEnv, (async () => {
    throw new Error(commerceEnv.SHOPIFY_ADMIN_ACCESS_TOKEN);
  }) as typeof fetch);
  try {
    await adapter.getOverview();
    assert.fail("Should reject");
  } catch (error) {
    const response = adminErrorResponse(error);
    assert.equal(response.status, 502);
    assert.equal(
      (await response.text()).includes(commerceEnv.SHOPIFY_ADMIN_ACCESS_TOKEN),
      false,
    );
    assert.match(response.headers.get("cache-control")!, /no-store/);
  }
});

test("login throttle bounds attempts within the current server process", () => {
  const now = Date.now() + 1_000_000;
  for (let index = 0; index < 5; index += 1)
    assert.doesNotThrow(() => consumeLoginAttempt(request(), now));
  assert.throws(
    () => consumeLoginAttempt(request(), now),
    isCode("RATE_LIMITED"),
  );
  assert.doesNotThrow(() => consumeLoginAttempt(request(), now + 901_000));
});

test("stdin password helper outputs a usable salt:hash and refuses command-line passwords", async () => {
  const hash = execFileSync(
    process.execPath,
    ["scripts/hash-admin-password.mjs"],
    { input: testPassword + "\n", encoding: "utf8" },
  ).trim();
  assert.match(hash, /^[a-f0-9]{32}:[a-f0-9]{128}$/);
  assert.equal(
    await verifyAdminPassword(testPassword, {
      ...authEnv,
      ADMIN_PASSWORD_HASH: hash,
    }),
    true,
  );
  assert.throws(() =>
    execFileSync(
      process.execPath,
      ["scripts/hash-admin-password.mjs", "not-accepted"],
      { encoding: "utf8", stdio: "pipe" },
    ),
  );
});
