import assert from "node:assert/strict";
import test from "node:test";
import { CommerceError } from "../src/lib/commerce/errors";
import {
  handleCheckoutRequest,
  getBuyerContext,
} from "../src/lib/commerce/http";
import { createShopifyCommerceAdapter } from "../src/lib/commerce/shopify";
import {
  parseCheckoutInput,
  assertSameOrigin,
} from "../src/lib/commerce/validation";
import type { CatalogSortKey, CheckoutInput } from "../src/lib/commerce/types";

const variantId = "gid://shopify/ProductVariant/123456789";
const input: CheckoutInput = {
  lines: [{ variantId, quantity: 1 }],
  locale: "ar",
};
const env = {
  SHOPIFY_STORE_DOMAIN: "arabian-souq-test.myshopify.com",
  SHOPIFY_STOREFRONT_ACCESS_TOKEN: "test-private-token-not-a-real-credential",
  COMMERCE_CHECKOUT_ENABLED: "true",
};

function checkoutRequest(
  body: unknown = input,
  headers: Record<string, string> = {},
) {
  return new Request("https://arabiansouq.example/api/commerce/checkout", {
    method: "POST",
    headers: {
      origin: "https://arabiansouq.example",
      "content-type": "application/json",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function validResponse(overrides: Record<string, unknown> = {}) {
  return {
    data: {
      cartCreate: {
        userErrors: [],
        warnings: [],
        cart: {
          checkoutUrl:
            "https://arabian-souq-test.myshopify.com/cart/c/test-key",
          totalQuantity: 1,
          lines: {
            nodes: [
              {
                quantity: 1,
                merchandise: { id: variantId, availableForSale: true },
              },
            ],
          },
          ...overrides,
        },
      },
    },
  };
}

function mockFetch(body: unknown, status = 200): typeof fetch {
  return (async () => Response.json(body, { status })) as typeof fetch;
}

function isCode(code: string) {
  return (error: unknown) =>
    error instanceof CommerceError && error.code === code;
}

test("checkout rejects amounts, invalid variant IDs, malformed quantities, and unsupported locales", () => {
  const invalid = [
    null,
    [],
    { ...input, amount: 1 },
    { ...input, currency: "AED" },
    { ...input, lines: [] },
    { ...input, locale: "fr" },
    {
      ...input,
      lines: [{ variantId: "gid://shopify/Product/1", quantity: 1 }],
    },
    { ...input, lines: [{ variantId, quantity: "1" }] },
    { ...input, lines: [{ variantId, quantity: -1 }] },
    { ...input, lines: [{ variantId, quantity: 0 }] },
    { ...input, lines: [{ variantId, quantity: 1.5 }] },
    { ...input, lines: [{ variantId, quantity: 11 }] },
    { ...input, lines: [{ variantId, quantity: 1, price: 0.01 }] },
    { ...input, giftNote: "a".repeat(501) },
    { ...input, giftNote: "bad\u0000note" },
  ];
  for (const value of invalid)
    assert.throws(() => parseCheckoutInput(value), isCode("INVALID_INPUT"));
});

test("duplicate variants merge but cannot bypass quantity limits; Arabic gift note is preserved", () => {
  assert.deepEqual(
    parseCheckoutInput({
      ...input,
      lines: [
        { variantId, quantity: 1 },
        { variantId, quantity: 2 },
      ],
      giftNote: "  رمضان كريم  ",
    }),
    {
      locale: "ar",
      lines: [{ variantId, quantity: 3 }],
      giftNote: "رمضان كريم",
    },
  );
  assert.throws(
    () =>
      parseCheckoutInput({
        ...input,
        lines: [
          { variantId, quantity: 6 },
          { variantId, quantity: 6 },
        ],
      }),
    isCode("INVALID_INPUT"),
  );
});

test("same-origin protection rejects foreign, missing, null and spoofed forwarded origins", () => {
  const cases: Array<Record<string, string>> = [
    { origin: "https://attacker.example" },
    { origin: "null" },
    { origin: "" },
    {
      origin: "https://attacker.example",
      "x-forwarded-host": "attacker.example",
    },
    { origin: "https://arabiansouq.example", "sec-fetch-site": "cross-site" },
  ];
  for (const headers of cases) {
    assert.throws(
      () => assertSameOrigin(checkoutRequest(input, headers)),
      isCode("INVALID_ORIGIN"),
    );
  }
  assert.doesNotThrow(() => assertSameOrigin(checkoutRequest()));
  assert.throws(
    () =>
      assertSameOrigin(
        new Request("http://arabiansouq.example/api/commerce/checkout", {
          headers: { origin: "http://arabiansouq.example" },
        }),
      ),
    isCode("INVALID_ORIGIN"),
  );
  assert.doesNotThrow(() =>
    assertSameOrigin(
      new Request("http://localhost:3000/api/commerce/checkout", {
        headers: { origin: "http://localhost:3000" },
      }),
    ),
  );
});

test("unconfigured commerce fails closed without making a network request", async () => {
  let calls = 0;
  const adapter = createShopifyCommerceAdapter({}, (async () => {
    calls += 1;
    throw new Error("Must not fetch");
  }) as typeof fetch);
  assert.deepEqual(adapter.getCommerceStatus(), {
    configured: false,
    checkoutEnabled: false,
    provider: "shopify",
  });
  await assert.rejects(adapter.getProducts(), isCode("COMMERCE_UNAVAILABLE"));
  await assert.rejects(
    adapter.createHostedCheckout(input),
    isCode("COMMERCE_UNAVAILABLE"),
  );
  const response = await handleCheckoutRequest(checkoutRequest(), {
    getStatus: adapter.getCommerceStatus,
    createCheckout: adapter.createHostedCheckout,
  });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, "COMMERCE_UNAVAILABLE");
  assert.equal(calls, 0);
});

test("credentials alone do not enable checkout and status cannot reveal them", async () => {
  const adapter = createShopifyCommerceAdapter(
    { ...env, COMMERCE_CHECKOUT_ENABLED: "false" },
    mockFetch(validResponse()),
  );
  assert.deepEqual(adapter.getCommerceStatus(), {
    configured: true,
    checkoutEnabled: false,
    provider: "shopify",
  });
  assert.equal(
    JSON.stringify(adapter.getCommerceStatus()).includes(
      env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    ),
    false,
  );
  await assert.rejects(
    adapter.createHostedCheckout(input),
    isCode("CHECKOUT_DISABLED"),
  );
});

test("invalid provider domain fails closed and cannot become an SSRF destination", () => {
  for (const domain of [
    "https://store.myshopify.com",
    "localhost",
    "169.254.169.254",
    "store.myshopify.com.attacker.example",
    "store.myshopify.com/path",
  ]) {
    assert.equal(
      createShopifyCommerceAdapter({
        ...env,
        SHOPIFY_STORE_DOMAIN: domain,
      }).getCommerceStatus().configured,
      false,
    );
  }
});

test("HTTP rejects malformed JSON, non-JSON and oversized streamed bodies before provider calls", async () => {
  let called = false;
  const dependencies = {
    getStatus: () => ({
      configured: true,
      checkoutEnabled: true,
      provider: "shopify" as const,
    }),
    createCheckout: async () => {
      called = true;
      return { checkoutUrl: "https://invalid.example" };
    },
  };
  assert.equal(
    (await handleCheckoutRequest(checkoutRequest("{"), dependencies)).status,
    400,
  );
  assert.equal(
    (
      await handleCheckoutRequest(
        checkoutRequest(input, { "content-type": "text/plain" }),
        dependencies,
      )
    ).status,
    415,
  );
  assert.equal(
    (
      await handleCheckoutRequest(
        checkoutRequest("a".repeat(16_385)),
        dependencies,
      )
    ).status,
    413,
  );
  assert.equal(
    (
      await handleCheckoutRequest(
        checkoutRequest(input, { origin: "https://attacker.example" }),
        dependencies,
      )
    ).status,
    403,
  );
  assert.equal(called, false);
});

test("real checkout request uses server credentials, Shopify merchandise and locale without client amounts", async () => {
  let captured: { url: string; init: RequestInit } | undefined;
  const adapter = createShopifyCommerceAdapter(env, (async (url, init) => {
    captured = { url: String(url), init: init! };
    return Response.json(validResponse());
  }) as typeof fetch);
  const result = await adapter.createHostedCheckout(
    { ...input, giftNote: "هدية لك" },
    { buyerIp: "203.0.113.4" },
  );
  assert.equal(
    result.checkoutUrl,
    "https://arabian-souq-test.myshopify.com/cart/c/test-key",
  );
  assert.equal(
    captured!.url,
    "https://arabian-souq-test.myshopify.com/api/2026-10/graphql.json",
  );
  const headers = new Headers(captured!.init.headers);
  assert.equal(
    headers.get("Shopify-Storefront-Private-Token"),
    env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  );
  assert.equal(headers.get("Shopify-Storefront-Buyer-IP"), "203.0.113.4");
  const sent = JSON.parse(String(captured!.init.body));
  assert.deepEqual(sent.variables.input.lines, [
    { merchandiseId: variantId, quantity: 1 },
  ]);
  assert.deepEqual(sent.variables.input.buyerIdentity, { countryCode: "AE" });
  assert.equal(sent.variables.language, "AR");
  assert.equal(
    sent.variables.input.attributes.find(
      (attribute: { key: string }) => attribute.key === "gift_note",
    ).value,
    "هدية لك",
  );
  assert.equal(captured!.init.cache, "no-store");
  assert.equal(captured!.init.redirect, "error");
});

test("provider failures and unexpected exceptions never expose secrets in HTTP responses", async () => {
  for (const fetcher of [
    mockFetch({ error: env.SHOPIFY_STOREFRONT_ACCESS_TOKEN }, 401),
    mockFetch({ errors: [{ message: env.SHOPIFY_STOREFRONT_ACCESS_TOKEN }] }),
    (async () => {
      throw new Error(env.SHOPIFY_STOREFRONT_ACCESS_TOKEN);
    }) as typeof fetch,
    mockFetch({ data: {} }),
  ]) {
    const adapter = createShopifyCommerceAdapter(env, fetcher);
    const response = await handleCheckoutRequest(checkoutRequest(), {
      getStatus: adapter.getCommerceStatus,
      createCheckout: adapter.createHostedCheckout,
    });
    assert.equal(response.status, 502);
    assert.equal(
      (await response.text()).includes(env.SHOPIFY_STOREFRONT_ACCESS_TOKEN),
      false,
    );
    assert.match(response.headers.get("cache-control")!, /no-store/);
  }
});

test("partial, unavailable or quantity-adjusted provider carts never redirect a buyer", async () => {
  for (const overrides of [
    { totalQuantity: 0, lines: { nodes: [] } },
    { totalQuantity: 2 },
    {
      lines: {
        nodes: [
          {
            quantity: 1,
            merchandise: { id: variantId, availableForSale: false },
          },
        ],
      },
    },
    {
      lines: {
        nodes: [
          {
            quantity: 1,
            merchandise: {
              id: "gid://shopify/ProductVariant/999",
              availableForSale: true,
            },
          },
        ],
      },
    },
  ]) {
    const adapter = createShopifyCommerceAdapter(
      env,
      mockFetch(validResponse(overrides)),
    );
    await assert.rejects(
      adapter.createHostedCheckout(input),
      isCode("CART_CHANGED"),
    );
  }
});

test("provider cart warnings and user errors are treated as a changed cart", async () => {
  for (const field of ["warnings", "userErrors"] as const) {
    const result = validResponse();
    (result.data.cartCreate[field] as unknown[]) = [
      { code: "MERCHANDISE_NOT_ENOUGH_STOCK" },
    ];
    const adapter = createShopifyCommerceAdapter(env, mockFetch(result));
    await assert.rejects(
      adapter.createHostedCheckout(input),
      isCode("CART_CHANGED"),
    );
  }
});

test("checkout URL must be HTTPS on an approved provider host", async () => {
  for (const checkoutUrl of [
    "https://attacker.example/pay",
    "http://arabian-souq-test.myshopify.com/cart",
    "https://user:pass@arabian-souq-test.myshopify.com/cart",
  ]) {
    const adapter = createShopifyCommerceAdapter(
      env,
      mockFetch(validResponse({ checkoutUrl })),
    );
    await assert.rejects(
      adapter.createHostedCheckout(input),
      isCode("PROVIDER_UNAVAILABLE"),
    );
  }
  const adapter = createShopifyCommerceAdapter(
    { ...env, SHOPIFY_CHECKOUT_DOMAIN: "checkout.arabiansouq.example" },
    mockFetch(
      validResponse({
        checkoutUrl: "https://checkout.arabiansouq.example/cart/c/123",
      }),
    ),
  );
  assert.equal(
    (await adapter.createHostedCheckout(input)).checkoutUrl,
    "https://checkout.arabiansouq.example/cart/c/123",
  );
});

test("buyer IP is accepted only from the Vercel edge header on Vercel", () => {
  const request = checkoutRequest(input, {
    "x-vercel-forwarded-for": "203.0.113.4",
    "x-forwarded-for": "1.1.1.1",
  });
  assert.deepEqual(getBuyerContext(request, true), { buyerIp: "203.0.113.4" });
  assert.deepEqual(getBuyerContext(request, false), {});
  assert.deepEqual(
    getBuyerContext(
      checkoutRequest(input, { "x-forwarded-for": "203.0.113.4" }),
      true,
    ),
    {},
  );
  assert.deepEqual(
    getBuyerContext(
      checkoutRequest(input, { "x-vercel-forwarded-for": "not-an-ip" }),
      true,
    ),
    {},
  );
});

test("catalog request passes pagination and language context without hiding provider errors", async () => {
  let variables: Record<string, unknown> = {};
  const adapter = createShopifyCommerceAdapter(env, (async (_url, init) => {
    variables = JSON.parse(String(init!.body)).variables;
    return Response.json({
      data: {
        products: {
          nodes: [],
          pageInfo: { hasNextPage: false, endCursor: null },
        },
      },
    });
  }) as typeof fetch);
  assert.deepEqual(
    await adapter.getProducts({
      locale: "en",
      first: 12,
      after: "cursor",
      query: "vendor:Al Mutalib",
    }),
    {
      products: [],
      pageInfo: { hasNextPage: false, endCursor: null },
    },
  );
  assert.deepEqual(variables, {
    first: 12,
    after: "cursor",
    query: "vendor:Al Mutalib",
    language: "EN",
    country: "AE",
    sortKey: "TITLE",
    reverse: false,
  });
  await assert.rejects(
    adapter.getProducts({ first: 500 }),
    isCode("INVALID_INPUT"),
  );
  await adapter.getProducts({
    sortKey: "PRICE",
    reverse: true,
    query: "product_type:fragrance",
  });
  assert.equal(variables.sortKey, "PRICE");
  assert.equal(variables.reverse, true);
  await adapter.getProducts({ sortKey: "RELEVANCE", query: "oud" });
  assert.equal(variables.sortKey, "RELEVANCE");
  await adapter.getProducts({ sortKey: "RELEVANCE" });
  assert.equal(variables.sortKey, "TITLE");
  await assert.rejects(
    adapter.getProducts({ sortKey: "UPDATED_AT" as CatalogSortKey }),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    adapter.getProducts({ reverse: "true" as unknown as boolean }),
    isCode("INVALID_INPUT"),
  );
});
