import assert from "node:assert/strict";
import test from "node:test";
import { CommerceError } from "../src/lib/commerce/errors";
import {
  parseCheckoutInput,
  parseQuoteInput,
  assertSameOrigin,
} from "../src/lib/commerce/validation";
import {
  parseCommerceSettings,
  type CommerceSettings,
} from "../src/lib/commerce/settings";
import { checkoutEnvironmentReady } from "../src/lib/commerce";
import {
  calculateQuote,
  signQuote,
  verifyQuote,
} from "../src/lib/commerce/quote";
import {
  readBoundedJson,
  readBoundedText,
  commerceErrorResponse,
  getBuyerContext,
} from "../src/lib/commerce/http";
import type { QuoteLine } from "../src/lib/commerce/types";
const variantId = "20000000-0000-4000-8000-000000000001",
  idempotencyKey = "30000000-0000-4000-8000-000000000001";
const secret = "unit-tests-only-012345678901234567890";
const isCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;
const checkout = {
  locale: "en",
  lines: [{ variantId, quantity: 1 }],
  idempotencyKey,
  quoteToken: "signed-token",
  customer: { name: "Test buyer", email: "buyer@example.invalid" },
  shippingAddress: { line1: "Test address", city: "Test city", country: "AE" },
};
const settings: CommerceSettings = {
  enabled: true,
  currency: "AED",
  taxRateBps: 500,
  taxShipping: false,
  shippingZones: [{ country: "AE", feeMinor: 1000 }],
  policiesApproved: true,
};
const line: QuoteLine = {
  variantId,
  productId: "10000000-0000-4000-8000-000000000001",
  productName: { en: "Test piece", ar: "قطعة تجريبية" },
  variantLabel: { en: "One", ar: "واحد" },
  sku: "TEST",
  unitPriceMinor: 101,
  quantity: 1,
};

test("native checkout accepts UUID variants and normalizes contact details, with no client prices", () => {
  const parsed = parseCheckoutInput({
    ...checkout,
    customer: { name: " Test buyer ", email: " BUYER@example.invalid " },
    lines: [
      { variantId: variantId.toUpperCase(), quantity: 1 },
      { variantId, quantity: 2 },
    ],
  });
  assert.equal(parsed.customer.name, "Test buyer");
  assert.equal(parsed.customer.email, "buyer@example.invalid");
  assert.deepEqual(parsed.lines, [{ variantId, quantity: 3 }]);
  assert.throws(
    () => parseCheckoutInput({ ...checkout, totalMinor: 1 }),
    isCode("INVALID_INPUT"),
  );
  assert.throws(
    () =>
      parseCheckoutInput({
        ...checkout,
        lines: [{ variantId, quantity: 1, price: 0 }],
      }),
    isCode("INVALID_INPUT"),
  );
});
test("quantity, address, identity and unknown-field validation fail closed", () => {
  for (const bad of [
    { ...checkout, lines: [{ variantId: "external-variant", quantity: 1 }] },
    { ...checkout, lines: [{ variantId, quantity: 1.5 }] },
    {
      ...checkout,
      lines: [
        { variantId, quantity: 6 },
        { variantId, quantity: 5 },
      ],
    },
    { ...checkout, idempotencyKey: "not-a-uuid" },
    { ...checkout, quoteToken: "" },
    { ...checkout, customer: { name: "Buyer", email: "invalid" } },
    {
      ...checkout,
      shippingAddress: { ...checkout.shippingAddress, country: "ZZ" },
    },
    {
      ...checkout,
      shippingAddress: { ...checkout.shippingAddress, line1: "line\ncontrol" },
    },
    { ...checkout, giftNote: "x".repeat(501) },
  ])
    assert.throws(() => parseCheckoutInput(bad), isCode("INVALID_INPUT"));
  const lines = Array.from({ length: 6 }, (_, i) => ({
    variantId: "20000000-0000-4000-8000-" + String(i).padStart(12, "0"),
    quantity: 10,
  }));
  assert.throws(
    () => parseCheckoutInput({ ...checkout, lines }),
    isCode("INVALID_INPUT"),
  );
  assert.equal(
    parseQuoteInput({ locale: "ar", lines: checkout.lines, country: "AE" })
      .country,
    "AE",
  );
});
test("gift messages preserve Arabic and English line breaks while rejecting other controls", () => {
  const message = "رمضان مبارك\r\nRamadan Mubarak\rFrom Rejaul";
  assert.equal(
    parseCheckoutInput({ ...checkout, giftNote: message }).giftNote,
    "رمضان مبارك\nRamadan Mubarak\nFrom Rejaul",
  );
  assert.equal(
    parseCheckoutInput({ ...checkout, giftNote: " \n " }).giftNote,
    undefined,
  );
  for (const giftNote of [
    "message\u0000",
    "message\tname",
    "gift\u001bnote",
    "x".repeat(501),
  ])
    assert.throws(
      () => parseCheckoutInput({ ...checkout, giftNote }),
      isCode("INVALID_INPUT"),
    );
  assert.throws(
    () =>
      parseCheckoutInput({
        ...checkout,
        customer: { ...checkout.customer, name: "First\nSecond" },
      }),
    isCode("INVALID_INPUT"),
  );
});
test("commerce settings require explicit delivery, tax and policy decisions", () => {
  assert.deepEqual(parseCommerceSettings(settings), settings);
  for (const bad of [
    { ...settings, taxShipping: undefined },
    { ...settings, pricesIncludeTax: "true" },
    { ...settings, pricesIncludeTax: null },
    { ...settings, enabled: "true" },
    { ...settings, taxRateBps: -1 },
    { ...settings, taxRateBps: 10001 },
    { ...settings, shippingZones: [] },
    { ...settings, policiesApproved: false },
    { ...settings, currency: "USD" },
    { ...settings, shippingZones: [{ country: "AE", feeMinor: 1.5 }] },
    {
      ...settings,
      shippingZones: [
        { country: "AE", feeMinor: 0 },
        { country: "AE", feeMinor: 10 },
      ],
    },
  ])
    assert.throws(() => parseCommerceSettings(bad), isCode("INVALID_INPUT"));
  assert.equal(
    parseCommerceSettings({
      ...settings,
      enabled: false,
      policiesApproved: false,
      shippingZones: [],
    }).enabled,
    false,
  );
});
test("quote arithmetic uses integer fils and explicit shipping taxation with half-up rounding", () => {
  const quote = calculateQuote([line], settings, "AE");
  assert.equal(quote.subtotalMinor, 101);
  assert.equal(quote.shippingMinor, 1000);
  assert.equal(quote.taxMinor, 5);
  assert.equal(quote.totalMinor, 1106);
  assert.equal(
    calculateQuote([{ ...line, unitPriceMinor: 110 }], settings, "AE").taxMinor,
    6,
  );
  assert.equal(
    calculateQuote([line], { ...settings, taxShipping: true }, "AE").taxMinor,
    55,
  );
  assert.throws(
    () => calculateQuote([line], settings, "SA"),
    isCode("SHIPPING_UNAVAILABLE"),
  );
  assert.throws(
    () =>
      calculateQuote(
        [{ ...line, unitPriceMinor: 99999999, quantity: 10 }],
        settings,
        "AE",
      ),
    isCode("INVALID_INPUT"),
  );
});
test("inclusive prices extract VAT once from product and optionally delivery amounts", () => {
  const inclusive = {
    ...settings,
    pricesIncludeTax: true,
    shippingZones: [{ country: "AE", feeMinor: 1050 }],
  };
  const product = { ...line, unitPriceMinor: 10500 };
  const untaxedDelivery = calculateQuote([product], inclusive, "AE");
  assert.deepEqual(
    {
      subtotal: untaxedDelivery.subtotalMinor,
      shipping: untaxedDelivery.shippingMinor,
      tax: untaxedDelivery.taxMinor,
      total: untaxedDelivery.totalMinor,
    },
    { subtotal: 10500, shipping: 1050, tax: 500, total: 11550 },
  );
  const taxedDelivery = calculateQuote(
    [product],
    { ...inclusive, taxShipping: true },
    "AE",
  );
  assert.equal(taxedDelivery.taxMinor, 550);
  assert.equal(taxedDelivery.totalMinor, 11550);
  assert.equal(
    calculateQuote([product], { ...inclusive, taxRateBps: 0 }, "AE").taxMinor,
    0,
  );
  const half = calculateQuote(
    [{ ...line, unitPriceMinor: 201 }],
    {
      ...inclusive,
      taxRateBps: 10000,
      shippingZones: [{ country: "AE", feeMinor: 0 }],
    },
    "AE",
  );
  assert.equal(half.taxMinor, 101);
  assert.equal(half.totalMinor, 201);
  assert.equal(
    calculateQuote([product], settings, "AE").pricesIncludeTax,
    false,
  );
});
test("accepted quote signatures reject changed totals, quantities, destinations, tampering and expiry", () => {
  const now = 1730000000000,
    quote = calculateQuote([line], settings, "AE"),
    token = signQuote(quote, secret, now);
  assert.doesNotThrow(() => verifyQuote(token, quote, secret, now + 1000));
  for (const changed of [
    { ...quote, totalMinor: 1 },
    { ...quote, country: "SA" },
    { ...quote, lines: [{ ...line, quantity: 2 }] },
    { ...quote, pricesIncludeTax: true },
    { ...quote, taxRateBps: 0 },
    {
      ...quote,
      lines: [
        { ...line, variantLabel: { en: "Different size", ar: "مقاس مختلف" } },
      ],
    },
  ])
    assert.throws(
      () => verifyQuote(token, changed, secret, now),
      isCode("CART_CHANGED"),
    );
  assert.throws(
    () => verifyQuote(token + "x", quote, secret, now),
    isCode("CART_CHANGED"),
  );
  assert.throws(
    () => verifyQuote(token, quote, secret, now + 901000),
    isCode("CART_CHANGED"),
  );
});
test("large bilingual gift compositions are bound by a compact quote digest", () => {
  const quote = calculateQuote(
    [
      {
        ...line,
        components: Array.from({ length: 25 }, (_, index) => ({
          variantId: `20000000-0000-4000-8000-${String(index).padStart(12, "0")}`,
          productId: line.productId,
          sku: `PART-${index}`,
          productName: { en: "A".repeat(255), ar: "ع".repeat(255) },
          variantLabel: line.variantLabel,
          quantity: 1,
        })),
      },
    ],
    settings,
    "AE",
  );
  const token = signQuote(quote, secret);
  assert.ok(token.length < 300);
  assert.doesNotThrow(() => verifyQuote(token, quote, secret));
  const changed = structuredClone(quote);
  changed.lines[0].components![0].sku = "REPLACEMENT";
  assert.throws(
    () => verifyQuote(token, changed, secret),
    isCode("CART_CHANGED"),
  );
});
test("same-origin requests are required and only the canonical platform client address is trusted", () => {
  const request = (origin: string, extra: Record<string, string> = {}) =>
    new Request("https://store.example/api/commerce/checkout", {
      headers: { origin, ...extra },
    });
  assert.doesNotThrow(() => assertSameOrigin(request("https://store.example")));
  for (const origin of [
    "https://attacker.example",
    "null",
    "https://store.example/",
    "http://store.example",
  ])
    assert.throws(
      () => assertSameOrigin(request(origin)),
      isCode("INVALID_ORIGIN"),
    );
  assert.throws(
    () =>
      assertSameOrigin(
        request("https://store.example", { "sec-fetch-site": "cross-site" }),
      ),
    isCode("INVALID_ORIGIN"),
  );
  assert.deepEqual(
    getBuyerContext(
      request("https://store.example", { "x-forwarded-for": "1.2.3.4" }),
      true,
    ),
    {},
  );
  assert.deepEqual(
    getBuyerContext(
      request("https://store.example", {
        "x-vercel-forwarded-for": "203.0.113.1",
      }),
      true,
    ),
    { buyerIp: "203.0.113.1" },
  );
});
test("bounded JSON counts actual UTF-8 bytes and preserves exact webhook body text", async () => {
  const req = (body: string, headers: Record<string, string> = {}) =>
    new Request("https://store.example/api", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body,
    });
  assert.deepEqual(await readBoundedJson(req('{"value":1}')), { value: 1 });
  const raw = '{  "value": "عطر"  }';
  assert.equal(await readBoundedText(req(raw)), raw);
  await assert.rejects(
    readBoundedJson(req("invalid")),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    readBoundedJson(req("{}", { "Content-Type": "text/plain" })),
    isCode("UNSUPPORTED_CONTENT_TYPE"),
  );
  await assert.rejects(
    readBoundedJson(
      req(JSON.stringify({ value: "ع".repeat(13000) }), {
        "Content-Length": "1",
      }),
    ),
    isCode("BODY_TOO_LARGE"),
  );
});
test("public failures redact private driver details and environment readiness fails closed", async () => {
  const response = commerceErrorResponse(
    new Error("secret-password sql buyer@example.invalid"),
  );
  assert.equal(response.status, 502);
  assert.match(response.headers.get("cache-control")!, /no-store/);
  assert.ok(!(await response.text()).includes("secret-password"));
  const env = {
    APP_URL: "https://store.example",
    COMMERCE_CHECKOUT_ENABLED: "true",
    CHECKOUT_ACCESS_SECRET: secret,
    STRIPE_SECRET_KEY: "sk_test_fixture",
    STRIPE_WEBHOOK_SECRET: "whsec_fixture",
  };
  assert.equal(checkoutEnvironmentReady(env), true);
  assert.equal(
    checkoutEnvironmentReady({ ...env, VERCEL_ENV: "production" }),
    false,
  );
  assert.equal(
    checkoutEnvironmentReady({
      ...env,
      VERCEL_ENV: "production",
      STRIPE_SECRET_KEY: "sk_live_fixture",
    }),
    true,
  );
  for (const patch of [
    { APP_URL: "http://store.example" },
    { COMMERCE_CHECKOUT_ENABLED: "false" },
    { CHECKOUT_ACCESS_SECRET: "short" },
    { STRIPE_WEBHOOK_SECRET: "" },
  ])
    assert.equal(checkoutEnvironmentReady({ ...env, ...patch }), false);
});
