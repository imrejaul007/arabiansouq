import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient } from "../src/lib/db";
import { consumeRateLimit } from "../src/lib/rate-limit";
import { createOrderService } from "../src/lib/commerce/orders";
import { readQuote, signQuote } from "../src/lib/commerce/quote";
import { CommerceError } from "../src/lib/commerce/errors";
import type {
  PaymentOrder,
  PaymentSession,
  PaymentRefundState,
} from "../src/lib/commerce/payments";
import type { CheckoutInput } from "../src/lib/commerce/types";

const variantId = "20000000-0000-4000-8000-000000000001";
const productId = "10000000-0000-4000-8000-000000000001";
const secret = "integration-tests-only-0123456789abcdef";
const isCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;

test("native order lifecycle uses the actual PostgreSQL migrations and SQL", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  for (const file of (
    await readdir(new URL("../db/migrations/", import.meta.url))
  ).sort()) {
    if (/^\d{3}_.*\.sql$/.test(file))
      await pg.exec(
        await readFile(
          new URL(`../db/migrations/${file}`, import.meta.url),
          "utf8",
        ),
      );
  }
  const adapt = (db: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await db.query(sql, values);
      return {
        ...result,
        rowCount: result.rowCount ?? result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const database = adapt(pg);
  const runTransaction = <T>(
    operation: (client: DatabaseClient) => Promise<T>,
  ) => pg.transaction((tx) => operation(adapt(tx as never)));
  await pg.query(
    "INSERT INTO brands(id,name,wordmark) VALUES('test-house',$1::jsonb,'TEST')",
    [JSON.stringify({ en: "Test house", ar: "دار الاختبار" })],
  );
  await pg.query(
    "INSERT INTO products(id,slug,name,description,brand_id,category,status,is_sample) VALUES($1,'test-fragrance',$2::jsonb,$2::jsonb,'test-house','fragrance','ACTIVE',false)",
    [
      productId,
      JSON.stringify({ en: "Fictional test fragrance", ar: "عطر تجريبي" }),
    ],
  );
  await pg.query(
    "INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand) VALUES($1,$2,'TEST-ONLY',$3::jsonb,10000,2)",
    [variantId, productId, JSON.stringify({ en: "50 ml", ar: "٥٠ مل" })],
  );
  await pg.query(
    "INSERT INTO commerce_settings(key,value) VALUES('checkout',$1::jsonb)",
    [
      JSON.stringify({
        enabled: true,
        currency: "AED",
        taxRateBps: 500,
        taxShipping: false,
        shippingZones: [{ country: "AE", feeMinor: 1000 }],
        policiesApproved: true,
      }),
    ],
  );
  const sessions = new Map<string, PaymentSession>();
  let refundState: PaymentRefundState | null = null;
  let paymentCalls = 0;
  let failPayment = false;
  let rejectPayment = false;
  const failedLookups = new Set<string>();
  const lookups: string[] = [];
  const payment = {
    async getRefundState() {
      return structuredClone(refundState);
    },
    async create(order: PaymentOrder) {
      paymentCalls++;
      if (failPayment) throw new CommerceError("PROVIDER_UNAVAILABLE");
      if (rejectPayment) throw new CommerceError("PAYMENT_REJECTED");
      const id = `cs_test_${order.id.replaceAll("-", "")}`;
      const session: PaymentSession = {
        id,
        url: `https://checkout.stripe.com/c/pay/${id}`,
        status: "open",
        payment_status: "unpaid",
        amount_total: order.quote.totalMinor,
        currency: "aed",
        client_reference_id: order.id,
        metadata: { order_id: order.id },
        payment_intent: null,
        livemode: false,
      };
      if (!sessions.has(id)) sessions.set(id, session);
      return structuredClone(sessions.get(id)!);
    },
    async get(id: string) {
      lookups.push(id);
      if (failedLookups.has(id))
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      return structuredClone(sessions.get(id)!);
    },
    async expire(id: string) {
      const session = sessions.get(id)!;
      if (session.payment_status === "paid")
        throw new CommerceError("INVALID_TRANSITION");
      const expired = { ...session, status: "expired", url: null };
      sessions.set(id, expired);
      return structuredClone(expired);
    },
  };
  const service = createOrderService({
    database,
    transaction: runTransaction,
    payment,
    ready: async () => true,
    secret: () => secret,
    appUrl: () => "https://arabiansouq.example",
  });
  async function input(quantity = 1): Promise<CheckoutInput> {
    const lines = [{ variantId, quantity }];
    const quote = await readQuote(
      { lines, locale: "en", country: "AE" },
      database,
    );
    return {
      lines,
      locale: "en",
      idempotencyKey: randomUUID(),
      quoteToken: signQuote(quote, secret),
      customer: { name: "Test buyer", email: "buyer@example.invalid" },
      shippingAddress: {
        line1: "Test fixture only",
        city: "Test city",
        country: "AE",
      },
    };
  }
  async function stock() {
    return (
      await pg.query<{ stock_on_hand: number; stock_reserved: number }>(
        "SELECT stock_on_hand,stock_reserved FROM variants WHERE id=$1",
        [variantId],
      )
    ).rows[0];
  }
  async function reset() {
    await pg.exec(
      "TRUNCATE payment_events,order_items,orders,audit_log,rate_limits RESTART IDENTITY CASCADE; UPDATE variants SET stock_on_hand=2,stock_reserved=0,price_minor=10000;",
    );
    sessions.clear();
    paymentCalls = 0;
    failPayment = false;
    rejectPayment = false;
    refundState = null;
    failedLookups.clear();
    lookups.length = 0;
  }
  async function paidEvent(orderId: string, eventId = "evt_paid") {
    const session = [...sessions.values()].find(
      (value) => value.metadata.order_id === orderId,
    )!;
    return {
      id: eventId,
      type: "checkout.session.completed",
      livemode: false,
      data: {
        object: {
          ...session,
          status: "complete",
          payment_status: "paid",
          payment_intent: "pi_test123",
          url: null,
        },
      },
    };
  }

  await t.test(
    "idempotent checkout reserves once and rejects changed requests",
    async () => {
      await reset();
      const request = await input();
      const first = await service.createCheckout(request);
      const retry = await service.createCheckout(request);
      assert.equal(first.orderId, retry.orderId);
      assert.equal(first.orderNumber, "ASQ-100001");
      assert.equal(paymentCalls, 1);
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
      assert.equal(
        (
          await pg.query<{ total: number }>(
            "SELECT count(*)::int AS total FROM orders",
          )
        ).rows[0].total,
        1,
      );
      await assert.rejects(
        service.createCheckout({
          ...request,
          customer: { ...request.customer, email: "different@example.invalid" },
        }),
        isCode("IDEMPOTENCY_CONFLICT"),
      );
      const tracked = await service.getPublicOrder(
        first.orderId,
        first.accessToken,
      );
      assert.equal(tracked.status, "pending_payment");
      assert.equal(tracked.totalMinor, 11500);
      assert.equal("email" in tracked, false);
      await assert.rejects(
        service.getPublicOrder(first.orderId, "A".repeat(43)),
        isCode("ORDER_NOT_FOUND"),
      );
      await assert.rejects(
        service.updateFulfillment(first.orderId, "fulfilled"),
        isCode("INVALID_TRANSITION"),
      );
    },
  );

  await t.test(
    "competing stale quotes cannot reserve more stock than exists",
    async () => {
      await reset();
      const requests = [await input(2), await input(2)];
      const outcomes = await Promise.allSettled(
        requests.map((request) => service.createCheckout(request)),
      );
      assert.equal(
        outcomes.filter((outcome) => outcome.status === "fulfilled").length,
        1,
      );
      assert.equal(
        outcomes.filter((outcome) => outcome.status === "rejected").length,
        1,
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 2 });
      await assert.rejects(
        pg.query("UPDATE variants SET stock_on_hand=1 WHERE id=$1", [
          variantId,
        ]),
        (error: unknown) => (error as { code: string }).code === "23514",
      );
    },
  );

  await t.test(
    "verified payment consumes once, ignores replay and stale expiry, and permits fulfillment",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      const event = await paidEvent(checkout.orderId);
      await service.processPaymentEvent(event, false);
      await service.processPaymentEvent(event, false);
      await service.processPaymentEvent(
        { ...event, id: "evt_second_delivery" },
        false,
      );
      await service.processPaymentEvent(
        {
          ...event,
          id: "evt_late_expiry",
          type: "checkout.session.expired",
          data: {
            object: {
              ...event.data.object,
              status: "expired",
              payment_status: "unpaid",
            },
          },
        },
        false,
      );
      assert.deepEqual(await stock(), { stock_on_hand: 1, stock_reserved: 0 });
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "paid",
      );
      assert.equal(
        (await service.updateFulfillment(checkout.orderId, "processing"))
          .fulfillmentStatus,
        "processing",
      );
      assert.equal(
        (await service.updateFulfillment(checkout.orderId, "fulfilled"))
          .fulfillmentStatus,
        "fulfilled",
      );
      await assert.rejects(
        service.cancelOrder(checkout.orderId),
        isCode("INVALID_TRANSITION"),
      );
      await assert.rejects(
        service.processPaymentEvent({ ...event, livemode: true }, false),
        isCode("INVALID_SIGNATURE"),
      );
    },
  );

  await t.test(
    "cancellation releases stock; a late payment requires review without reselling stock",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      const event = await paidEvent(checkout.orderId);
      await service.cancelOrder(checkout.orderId);
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
      await service.processPaymentEvent(event, false);
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "payment_review",
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
      await assert.rejects(
        service.updateFulfillment(checkout.orderId, "processing"),
        isCode("INVALID_TRANSITION"),
      );
      refundState = {
        chargeId: "ch_late",
        paymentIntentId: "pi_test123",
        orderId: checkout.orderId,
        amountMinor: 11500,
        refundedMinor: 11500,
        pendingMinor: 0,
        failed: false,
        currency: "aed",
        livemode: false,
      };
      await service.processPaymentEvent(
        {
          id: "evt_late_refunded",
          type: "charge.refunded",
          livemode: false,
          data: { object: { id: "ch_late" } },
        },
        false,
      );
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "refunded",
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
    },
  );

  await t.test(
    "ambiguous payment failures retain one reservation and safely reuse the order",
    async () => {
      await reset();
      const request = await input();
      failPayment = true;
      await assert.rejects(
        service.createCheckout(request),
        isCode("PROVIDER_UNAVAILABLE"),
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
      failPayment = false;
      const checkout = await service.createCheckout(request);
      assert.ok(
        checkout.checkoutUrl.startsWith("https://checkout.stripe.com/"),
      );
      assert.equal(
        (
          await pg.query<{ total: number }>(
            "SELECT count(*)::int AS total FROM orders",
          )
        ).rows[0].total,
        1,
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
    },
  );

  await t.test(
    "confirmed first-attempt rejection releases stock; a later ambiguous retry cannot",
    async () => {
      await reset();
      const first = await input();
      rejectPayment = true;
      await assert.rejects(
        service.createCheckout(first),
        isCode("PAYMENT_REJECTED"),
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
      assert.equal((await service.createCheckout(first)).status, "cancelled");
      await reset();
      const ambiguous = await input();
      failPayment = true;
      await assert.rejects(
        service.createCheckout(ambiguous),
        isCode("PROVIDER_UNAVAILABLE"),
      );
      failPayment = false;
      rejectPayment = true;
      await assert.rejects(
        service.createCheckout(ambiguous),
        isCode("PROVIDER_UNAVAILABLE"),
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
    },
  );

  await t.test(
    "concurrent reconciliation workers process more than 50 orders fairly and lease failures before retry",
    async () => {
      await reset();
      await pg.query("UPDATE variants SET stock_on_hand=60 WHERE id=$1", [
        variantId,
      ]);
      for (let i = 0; i < 55; i++) await service.createCheckout(await input());
      const first = [...sessions.keys()][0];
      failedLookups.add(first);
      await pg.query(
        "UPDATE orders SET reserved_until=now()-interval '1 hour'",
      );

      const outcomes = await Promise.all([
        service.reconcilePendingOrders(20),
        service.reconcilePendingOrders(20),
        service.reconcilePendingOrders(20),
      ]);
      assert.equal(
        outcomes.reduce((sum, value) => sum + value.checked, 0),
        55,
      );
      assert.equal(
        outcomes.reduce((sum, value) => sum + value.failed, 0),
        1,
      );
      assert.equal(lookups.length, 55);
      assert.equal(new Set(lookups).size, 55);
      assert.deepEqual(await stock(), { stock_on_hand: 60, stock_reserved: 1 });
      assert.deepEqual(await service.reconcilePendingOrders(50), {
        checked: 0,
        failed: 0,
      });

      failedLookups.clear();
      await pg.query(
        "UPDATE orders SET reconciliation_attempted_at=now()-interval '3 minutes' WHERE status='pending_payment'",
      );
      assert.deepEqual(await service.reconcilePendingOrders(50), {
        checked: 1,
        failed: 0,
      });
      assert.deepEqual(await stock(), { stock_on_hand: 60, stock_reserved: 0 });
      assert.equal(lookups.filter((id) => id === first).length, 2);
    },
  );

  await t.test(
    "amounts below the direct gateway's AED minimum never create an order or hold stock",
    async () => {
      await reset();
      await pg.query("UPDATE variants SET price_minor=199 WHERE id=$1", [
        variantId,
      ]);
      await pg.query(
        "UPDATE commerce_settings SET value=jsonb_set(jsonb_set(value,'{taxRateBps}','0'::jsonb),'{shippingZones}', '[{\"country\":\"AE\",\"feeMinor\":0}]'::jsonb) WHERE key='checkout'",
      );
      await assert.rejects(input(), isCode("INVALID_INPUT"));
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
      assert.equal(
        (
          await pg.query<{ total: number }>(
            "SELECT count(*)::int AS total FROM orders",
          )
        ).rows[0].total,
        0,
      );
      await pg.query(
        "UPDATE commerce_settings SET value=jsonb_set(jsonb_set(value,'{taxRateBps}','500'::jsonb),'{shippingZones}', '[{\"country\":\"AE\",\"feeMinor\":1000}]'::jsonb) WHERE key='checkout'",
      );
    },
  );

  await t.test(
    "partial and full refunds synchronize from authoritative state without automatic restocking",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      await service.processPaymentEvent(
        await paidEvent(checkout.orderId),
        false,
      );
      refundState = {
        chargeId: "ch_test123",
        paymentIntentId: "pi_test123",
        orderId: checkout.orderId,
        amountMinor: 11500,
        refundedMinor: 500,
        pendingMinor: 0,
        failed: false,
        currency: "aed",
        livemode: false,
      };
      const event = {
        id: "evt_partialrefund",
        type: "charge.refunded",
        livemode: false,
        data: { object: { id: "ch_test123" } },
      };
      await service.processPaymentEvent(event, false);
      let order = await service.getPublicOrder(
        checkout.orderId,
        checkout.accessToken,
      );
      assert.equal(order.status, "payment_review");
      assert.equal(order.refundedMinor, 500);
      await assert.rejects(
        service.updateFulfillment(checkout.orderId, "processing"),
        isCode("INVALID_TRANSITION"),
      );
      refundState.refundedMinor = 11500;
      const fullEvent = { ...event, id: "evt_fullrefund" };
      await service.processPaymentEvent(fullEvent, false);
      await service.processPaymentEvent(fullEvent, false);
      await service.processPaymentEvent(
        await paidEvent(checkout.orderId, "evt_payment_after_refund"),
        false,
      );
      order = await service.getPublicOrder(
        checkout.orderId,
        checkout.accessToken,
      );
      assert.equal(order.status, "refunded");
      assert.equal(order.refundedMinor, 11500);
      assert.equal(order.fulfillmentStatus, "cancelled");
      assert.deepEqual(await stock(), { stock_on_hand: 1, stock_reserved: 0 });
    },
  );

  await t.test(
    "quote changes roll back order creation and the database rate limiter persists",
    async () => {
      await reset();
      const request = await input();
      await pg.query("UPDATE variants SET price_minor=11000 WHERE id=$1", [
        variantId,
      ]);
      await assert.rejects(
        service.createCheckout(request),
        isCode("CART_CHANGED"),
      );
      assert.equal(
        (
          await pg.query<{ total: number }>(
            "SELECT count(*)::int AS total FROM orders",
          )
        ).rows[0].total,
        0,
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
      assert.equal(
        (await consumeRateLimit("test-order-ip", 1, 60, database)).allowed,
        true,
      );
      assert.equal(
        (await consumeRateLimit("test-order-ip", 1, 60, database)).allowed,
        false,
      );
      await pg.query(
        "UPDATE rate_limits SET expires_at=now()-interval '1 minute'",
      );
      assert.equal(
        (await consumeRateLimit("test-order-ip", 1, 60, database)).allowed,
        true,
      );
    },
  );
});
