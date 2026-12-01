import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { CommerceError } from "../src/lib/commerce/errors";
import {
  createPaymentAdapter,
  STRIPE_API_VERSION,
  verifyPaymentWebhook,
  type PaymentOrder,
  type PaymentSession,
} from "../src/lib/commerce/payments";

const env = { STRIPE_SECRET_KEY: "sk_test_fixtureOnly" };
const id = "10000000-0000-4000-8000-000000000001";
const session: PaymentSession = {
  id: "cs_test_fixture",
  url: "https://checkout.stripe.com/c/pay/cs_test_fixture",
  status: "open",
  payment_status: "unpaid",
  amount_total: 11500,
  currency: "aed",
  client_reference_id: id,
  metadata: { order_id: id },
  payment_intent: null,
  livemode: false,
};
const order: PaymentOrder = {
  id,
  orderNumber: "ASQ-100001",
  email: "buyer@example.invalid",
  locale: "ar",
  reservedUntil: new Date(Date.now() + 3_600_000),
  orderUrl: `https://arabiansouq.example/ar/orders/${id}#token=private-fixture`,
  quote: {
    currency: "AED",
    country: "AE",
    taxRateBps: 500,
    subtotalMinor: 10000,
    shippingMinor: 1000,
    taxMinor: 500,
    totalMinor: 11500,
    lines: [
      {
        variantId: "20000000-0000-4000-8000-000000000001",
        productId: id,
        productName: { en: "Fixture fragrance", ar: "عطر تجريبي" },
        variantLabel: { en: "50 ml", ar: "٥٠ مل" },
        sku: "TEST",
        unitPriceMinor: 10000,
        quantity: 1,
      },
    ],
  },
  input: {
    lines: [{ variantId: "20000000-0000-4000-8000-000000000001", quantity: 1 }],
    locale: "ar",
    idempotencyKey: id,
    quoteToken: "test-quote",
    customer: { name: "Test buyer", email: "buyer@example.invalid" },
    shippingAddress: {
      line1: "Test fixture",
      city: "Test city",
      country: "AE",
    },
  },
};
const isCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;

test("direct payment requests use pinned API fields, exact integer totals and stable idempotency", async () => {
  let options: RequestInit | undefined;
  const adapter = createPaymentAdapter(env, (async (url, init) => {
    assert.equal(url, "https://api.stripe.com/v1/checkout/sessions");
    options = init;
    return Response.json(session);
  }) as typeof fetch);
  assert.deepEqual(await adapter.create(order), session);
  const headers = new Headers(options!.headers);
  assert.equal(headers.get("stripe-version"), STRIPE_API_VERSION);
  assert.equal(headers.get("idempotency-key"), "arabiansouq-order-" + id);
  assert.equal(options!.redirect, "error");
  assert.equal(options!.cache, "no-store");
  const body = new URLSearchParams(String(options!.body));
  assert.equal(body.get("allowed_payment_method_types[0]"), "card");
  assert.equal(body.get("adaptive_pricing[enabled]"), "false");
  assert.equal(body.get("line_items[0][price_data][unit_amount]"), "10000");
  assert.equal(body.get("line_items[1][price_data][unit_amount]"), "1000");
  assert.equal(body.get("line_items[2][price_data][unit_amount]"), "500");
  assert.equal(body.get("payment_intent_data[metadata][order_id]"), id);
  assert.equal(
    body.get("payment_intent_data[shipping][address][country]"),
    "AE",
  );
  assert.equal(body.get("success_url"), order.orderUrl);
});

test("payment transport refuses unsafe destinations, live/test mismatch and raw provider errors", async () => {
  for (const response of [
    { ...session, url: "https://checkout.stripe.com.evil.example/pay" },
    { ...session, url: "https://user:password@checkout.stripe.com/pay" },
    { ...session, livemode: true },
    { ...session, status: "invented" },
    { ...session, metadata: null },
    { ...session, amount_total: -1 },
    {
      ...session,
      status: "complete",
      payment_status: "paid",
      payment_intent: null,
    },
  ]) {
    await assert.rejects(
      createPaymentAdapter(env, (async () =>
        Response.json(response)) as typeof fetch).create(order),
      isCode("PROVIDER_UNAVAILABLE"),
    );
  }
  await assert.rejects(
    createPaymentAdapter(env, (async () => {
      throw new Error("private provider credentials");
    }) as typeof fetch).create(order),
    (error: unknown) =>
      error instanceof CommerceError && !error.message.includes("credentials"),
  );
  await assert.rejects(
    createPaymentAdapter({}).create(order),
    isCode("CHECKOUT_DISABLED"),
  );
  assert.throws(
    () => createPaymentAdapter(env).get("https://malicious.example"),
    isCode("INVALID_INPUT"),
  );
});

test("inclusive checkout sends original inclusive line amounts without a second tax charge", async () => {
  let body: URLSearchParams | undefined;
  const inclusive = {
    ...order,
    quote: {
      ...order.quote,
      pricesIncludeTax: true,
      totalMinor: 11000,
      taxMinor: 476,
    },
  };
  const adapter = createPaymentAdapter(env, (async (_url, init) => {
    body = new URLSearchParams(String(init?.body));
    return Response.json({ ...session, amount_total: 11000 });
  }) as typeof fetch);
  await adapter.create(inclusive);
  assert.equal(body!.get("line_items[0][price_data][unit_amount]"), "10000");
  assert.equal(body!.get("line_items[1][price_data][unit_amount]"), "1000");
  assert.equal(body!.get("line_items[2][price_data][unit_amount]"), null);
  assert.equal(body!.get("metadata[prices_include_tax]"), "true");
  assert.equal(body!.get("metadata[tax_minor]"), "476");
});

test("webhooks require the exact raw-body signature, bounded timestamp and valid event envelope", () => {
  const now = 1_800_000_000_000,
    secret = "whsec_fixtureOnly";
  const event = {
    id: "evt_fixture",
    type: "checkout.session.completed",
    livemode: false,
    data: { object: session },
  };
  const raw = JSON.stringify(event);
  const timestamp = Math.floor(now / 1000);
  const signature = createHmac("sha256", secret)
    .update(timestamp + "." + raw)
    .digest("hex");
  const header = `t=${timestamp},v1=${signature}`;
  assert.deepEqual(verifyPaymentWebhook(raw, header, secret, now), event);
  for (const [body, value, key, clock] of [
    [raw + " ", header, secret, now],
    [raw, header, "whsec_wrong", now],
    [raw, header, secret, now + 301_000],
    [raw, header + `,t=${timestamp}`, secret, now],
    [raw, `t=${timestamp},v1=abc`, secret, now],
    [raw, null, secret, now],
  ] as const)
    assert.throws(
      () => verifyPaymentWebhook(body, value, key, clock),
      isCode("INVALID_SIGNATURE"),
    );
});

test("refund totals include succeeded amounts only and report pending refunds separately", async () => {
  const calls: string[] = [];
  const adapter = createPaymentAdapter(env, (async (url) => {
    const address = String(url);
    calls.push(address);
    if (address.endsWith("/charges/ch_fixture"))
      return Response.json({
        id: "ch_fixture",
        livemode: false,
        payment_intent: "pi_fixture",
        amount: 11500,
        currency: "aed",
        paid: true,
        captured: true,
      });
    if (address.endsWith("/payment_intents/pi_fixture"))
      return Response.json({
        id: "pi_fixture",
        livemode: false,
        amount: 11500,
        currency: "aed",
        status: "succeeded",
        latest_charge: "ch_fixture",
        metadata: { order_id: id },
      });
    return Response.json({
      has_more: false,
      data: [
        {
          id: "re_success",
          charge: "ch_fixture",
          amount: 500,
          currency: "aed",
          status: "succeeded",
        },
        {
          id: "re_pending",
          charge: "ch_fixture",
          amount: 1000,
          currency: "aed",
          status: "pending",
        },
        {
          id: "re_failed",
          charge: "ch_fixture",
          amount: 2000,
          currency: "aed",
          status: "failed",
        },
      ],
    });
  }) as typeof fetch);
  assert.deepEqual(await adapter.getRefundState("ch_fixture"), {
    chargeId: "ch_fixture",
    paymentIntentId: "pi_fixture",
    orderId: id,
    amountMinor: 11500,
    refundedMinor: 500,
    pendingMinor: 1000,
    failed: true,
    disputed: false,
    currency: "aed",
    livemode: false,
  });
  assert.equal(calls.length, 3);
  assert.ok(calls[2].includes("/refunds?charge=ch_fixture&limit=100"));
  calls.length = 0;
  const byIntent = await adapter.getRefundStateForIntent("pi_fixture");
  assert.equal(byIntent.paymentIntentId, "pi_fixture");
  assert.equal(byIntent.refundedMinor, 500);
  assert.equal(
    calls[0],
    "https://api.stripe.com/v1/payment_intents/pi_fixture",
  );
  assert.equal(calls.length, 4);
  await assert.rejects(
    adapter.getRefundStateForIntent("../other"),
    isCode("INVALID_INPUT"),
  );
  await assert.rejects(
    adapter.getRefundState("../charges/other"),
    isCode("INVALID_INPUT"),
  );
});

test("refund reconciliation rejects duplicate records and another charge's refunds", async () => {
  const refund = {
    id: "re_fixture",
    charge: "ch_fixture",
    amount: 1000,
    currency: "aed",
    status: "succeeded",
  };
  for (const data of [
    [refund, refund],
    [{ ...refund, charge: "ch_other" }],
    [{ ...refund, amount: 9999999 }],
  ]) {
    const adapter = createPaymentAdapter(env, (async (url) => {
      if (String(url).includes("/charges/"))
        return Response.json({
          id: "ch_fixture",
          livemode: false,
          payment_intent: "pi_fixture",
          amount: 11500,
          currency: "aed",
          paid: true,
          captured: true,
        });
      if (String(url).includes("/payment_intents/"))
        return Response.json({
          id: "pi_fixture",
          livemode: false,
          amount: 11500,
          currency: "aed",
          status: "succeeded",
          metadata: { order_id: id },
        });
      return Response.json({ data, has_more: false });
    }) as typeof fetch);
    await assert.rejects(
      adapter.getRefundState("ch_fixture"),
      isCode("PROVIDER_UNAVAILABLE"),
    );
  }
});

test("only identified definitive creation rejections are distinguished from ambiguous failures", async () => {
  for (const [status, type, requestId, expected] of [
    [400, "invalid_request_error", "req_fixture", "PAYMENT_REJECTED"],
    [401, "authentication_error", "req_fixture", "PAYMENT_REJECTED"],
    [400, "idempotency_error", "req_fixture", "PROVIDER_UNAVAILABLE"],
    [400, "invalid_request_error", "", "PROVIDER_UNAVAILABLE"],
    [500, "invalid_request_error", "req_fixture", "PROVIDER_UNAVAILABLE"],
    [429, "invalid_request_error", "req_fixture", "PROVIDER_UNAVAILABLE"],
  ] as const) {
    const adapter = createPaymentAdapter(env, (async () =>
      Response.json(
        { error: { type, message: "private details" } },
        { status, headers: { "request-id": requestId } },
      )) as typeof fetch);
    await assert.rejects(adapter.create(order), isCode(expected));
  }
});
