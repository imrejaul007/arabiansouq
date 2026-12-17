import { submitSelection } from "../src/lib/commerce/requests";
import { saveGiftEnquiry } from "../src/lib/gift-enquiries";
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
import {
  beginCheckoutAttempt,
  recordCheckoutOrder,
} from "../src/lib/checkout-attempt";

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
  await t.test(
    "bilingual bag requests validate current prices, stock and retries without charging or reserving",
    async () => {
      const send = (data: unknown) =>
        submitSelection(data, "test-bag", database, (input, ip) =>
          saveGiftEnquiry(input, ip, runTransaction),
        );
      for (const locale of ["en", "ar"]) {
        const line = { variantId, quantity: 2, priceMinor: 10000 };
        const data = {
          locale,
          requestId: randomUUID(),
          email: "buyer@example.com",
          name: "Example",
          phone: "+971500000000",
          city: "Dubai",
          lines: [line],
        };
        const result = await send(data);
        assert.equal(result.subtotalMinor, 20000);
        assert.deepEqual(await send(data), result);
        await assert.rejects(
          send({ ...data, city: "Abu Dhabi" }),
          isCode("IDEMPOTENCY_CONFLICT"),
        );
        for (const patch of [
          { quantity: 3 },
          { priceMinor: 1 },
          { variantId: randomUUID() },
        ]) {
          await assert.rejects(
            send({ ...data, lines: [{ ...line, ...patch }] }),
            isCode("CART_CHANGED"),
          );
        }
        const saved = await pg.query<{ message: string }>(
          "SELECT message FROM gift_enquiries WHERE request_id=$1",
          [data.requestId],
        );
        assert.equal(saved.rows.length, 1);
        assert.match(saved.rows[0].message, /2 × TEST-ONLY/);
      }
      assert.equal((await pg.query("SELECT id FROM orders")).rows.length, 0);
      assert.equal(
        (await pg.query("SELECT id FROM variants WHERE stock_reserved>0")).rows
          .length,
        0,
      );
    },
  );
  const sessions = new Map<string, PaymentSession>();
  let refundState: PaymentRefundState | null = null;
  let paymentCalls = 0;
  let failPayment = false;
  let rejectPayment = false;
  const failedSessionReads = new Set<string>();
  const lookups: string[] = [];
  const payment = {
    async getRefundState() {
      return structuredClone(refundState);
    },
    async getRefundStateForIntent(
      paymentIntentId: string,
    ): Promise<PaymentRefundState> {
      if (refundState) return structuredClone(refundState);
      const session = [...sessions.values()].find(
        (value) => value.payment_intent === paymentIntentId,
      );
      if (!session) throw new CommerceError("PROVIDER_UNAVAILABLE");
      return {
        chargeId: "ch_test123",
        paymentIntentId,
        orderId: session.metadata.order_id!,
        amountMinor: session.amount_total!,
        refundedMinor: 0,
        pendingMinor: 0,
        failed: false,
        disputed: false,
        currency: "aed",
        livemode: false,
      };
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
      if (failedSessionReads.has(id))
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
    failedSessionReads.clear();
    lookups.length = 0;
  }
  async function paidEvent(
    orderId: string,
    eventId = "evt_paid",
    updateProcessor = false,
  ) {
    const session = [...sessions.values()].find(
      (value) => value.metadata.order_id === orderId,
    )!;
    const paid = {
      ...session,
      status: "complete",
      payment_status: "paid",
      payment_intent: "pi_test123",
      url: null,
    };
    if (updateProcessor) sessions.set(session.id, paid);
    return {
      id: eventId,
      type: "checkout.session.completed",
      livemode: false,
      data: {
        object: paid,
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
      failedSessionReads.add(first);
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

      failedSessionReads.clear();
      await pg.query(
        "UPDATE orders SET reconcile_after=now()-interval '1 second',reconcile_lease_until=NULL,reconcile_lease_token=NULL WHERE status='pending_payment'",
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
    "an explicit new purchase after each terminal state creates a fresh order",
    async () => {
      for (const terminal of ["cancelled", "expired", "paid"] as const) {
        await reset();
        const request = await input();
        const first = await service.createCheckout(request);
        if (terminal === "cancelled") await service.cancelOrder(first.orderId);
        else if (terminal === "paid")
          await service.processPaymentEvent(
            await paidEvent(first.orderId),
            false,
          );
        else {
          const session = [...sessions.values()][0];
          const expired = await payment.expire(session.id);
          await service.processPaymentEvent(
            {
              id: "evt_expired",
              type: "checkout.session.expired",
              livemode: false,
              data: { object: expired },
            },
            false,
          );
        }
        const attempt = recordCheckoutOrder(
          { fingerprint: "a".repeat(64), key: request.idempotencyKey },
          first.orderId,
          terminal,
        );
        const next = beginCheckoutAttempt(
          attempt.fingerprint,
          attempt,
          randomUUID,
        );
        const fresh = await input();
        const second = await service.createCheckout({
          ...fresh,
          idempotencyKey: next.key,
        });
        assert.notEqual(first.orderId, second.orderId);
        assert.equal(second.status, "pending_payment");
        assert.equal(paymentCalls, 2);
      }
    },
  );

  await t.test(
    "zero-priced persisted options are unavailable even when delivery covers the gateway minimum",
    async () => {
      await reset();
      await pg.query("UPDATE variants SET price_minor=0 WHERE id=$1", [
        variantId,
      ]);
      await assert.rejects(input(), isCode("CART_CHANGED"));
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 0 });
    },
  );

  const review = {
    note: "Verified the original checkout in the payment account.",
    approvePartialRefund: false,
  };
  await t.test(
    "owner recovery verifies an unlinked session and settles paid or expired stock exactly once",
    async () => {
      for (const state of ["paid", "expired"] as const) {
        await reset();
        const checkout = await service.createCheckout(await input());
        const session = [...sessions.values()][0];
        await pg.query(
          "UPDATE orders SET status='payment_review',payment_review_reason='session_unconfirmed',payment_session_id=NULL,checkout_url=NULL WHERE id=$1",
          [checkout.orderId],
        );
        if (state === "paid")
          await paidEvent(checkout.orderId, "evt_paid", true);
        else await payment.expire(session.id);
        const result = await service.reviewPayment(checkout.orderId, {
          ...review,
          paymentSessionId: session.id,
        });
        assert.equal(result.status, state);
        assert.deepEqual(await stock(), {
          stock_on_hand: state === "paid" ? 1 : 2,
          stock_reserved: 0,
        });
        const audit = (
          await pg.query<{ details: Record<string, unknown> }>(
            "SELECT details FROM audit_log WHERE action='order.payment_review_resolved' AND entity_id=$1",
            [checkout.orderId],
          )
        ).rows[0];
        assert.equal(audit.details.note, review.note);
        if (state === "paid") {
          await service.reviewPayment(checkout.orderId, review);
          assert.deepEqual(await stock(), {
            stock_on_hand: 1,
            stock_reserved: 0,
          });
        }
      }
    },
  );

  await t.test(
    "review never accepts another order's session or releases a still uncertain reservation",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      const session = [...sessions.values()][0];
      await pg.query(
        "UPDATE orders SET status='payment_review',payment_review_reason='session_unconfirmed',payment_session_id=NULL WHERE id=$1",
        [checkout.orderId],
      );
      sessions.set(session.id, {
        ...session,
        client_reference_id: randomUUID(),
      });
      await assert.rejects(
        service.reviewPayment(checkout.orderId, {
          ...review,
          paymentSessionId: session.id,
        }),
        isCode("INVALID_TRANSITION"),
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
      sessions.set(session.id, {
        ...session,
        status: "complete",
        payment_status: "unpaid",
        url: null,
      });
      assert.equal(
        (
          await service.reviewPayment(checkout.orderId, {
            ...review,
            paymentSessionId: session.id,
          })
        ).status,
        "payment_review",
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
    },
  );

  await t.test(
    "resolved failed refunds restore paid status and an approved partial refund survives duplicate events",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      await service.processPaymentEvent(
        await paidEvent(checkout.orderId, "evt_paid", true),
        false,
      );
      refundState = {
        chargeId: "ch_test123",
        paymentIntentId: "pi_test123",
        orderId: checkout.orderId,
        amountMinor: 11500,
        refundedMinor: 0,
        pendingMinor: 500,
        failed: false,
        currency: "aed",
        livemode: false,
      };
      const event = (id: string) => ({
        id,
        type: "refund.updated",
        livemode: false,
        data: { object: { charge: "ch_test123" } },
      });
      await service.processPaymentEvent(event("evt_pending_refund"), false);
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "payment_review",
      );
      refundState.pendingMinor = 0;
      refundState.failed = true;
      assert.equal(
        (await service.reviewPayment(checkout.orderId, review)).status,
        "paid",
      );
      refundState.failed = false;
      refundState.refundedMinor = 500;
      await service.processPaymentEvent(event("evt_partial_refund"), false);
      assert.equal(
        (await service.reviewPayment(checkout.orderId, review)).status,
        "payment_review",
      );
      assert.equal(
        (
          await service.reviewPayment(checkout.orderId, {
            ...review,
            note: "Approved the shipping price adjustment; ship every listed item.",
            approvePartialRefund: true,
          })
        ).status,
        "paid",
      );
      await service.processPaymentEvent(
        event("evt_duplicate_current_refund"),
        false,
      );
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "paid",
      );
      refundState.refundedMinor = 700;
      await service.processPaymentEvent(event("evt_additional_refund"), false);
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "payment_review",
      );
      refundState.pendingMinor = 100;
      await assert.rejects(
        service.reviewPayment(checkout.orderId, {
          ...review,
          approvePartialRefund: true,
        }),
        isCode("INVALID_TRANSITION"),
      );
      assert.deepEqual(await stock(), { stock_on_hand: 1, stock_reserved: 0 });
    },
  );

  await t.test(
    "review keeps mismatched references quarantined and never approves a disputed charge",
    async () => {
      await reset();
      const checkout = await service.createCheckout(await input());
      await service.processPaymentEvent(
        await paidEvent(checkout.orderId, "evt_paid", true),
        false,
      );
      await pg.query(
        "UPDATE orders SET status='payment_review',payment_review_reason='payment_mismatch' WHERE id=$1",
        [checkout.orderId],
      );
      assert.equal(
        (await service.reviewPayment(checkout.orderId, review)).status,
        "payment_review",
      );
      refundState = {
        chargeId: "ch_test123",
        paymentIntentId: "pi_test123",
        orderId: checkout.orderId,
        amountMinor: 11500,
        refundedMinor: 500,
        pendingMinor: 0,
        failed: false,
        disputed: true,
        currency: "aed",
        livemode: false,
      };
      await pg.query(
        "UPDATE orders SET payment_review_reason='partial_refund' WHERE id=$1",
        [checkout.orderId],
      );
      await assert.rejects(
        service.reviewPayment(checkout.orderId, {
          ...review,
          approvePartialRefund: true,
        }),
        isCode("INVALID_TRANSITION"),
      );
      assert.equal(
        (await service.reviewPayment(checkout.orderId, review)).status,
        "payment_review",
      );
    },
  );

  await t.test(
    "failed reconciliation backs off so later valid expiries are processed",
    async () => {
      await reset();
      const first = await service.createCheckout(await input());
      const second = await service.createCheckout(await input());
      const firstSession = [...sessions.values()].find(
        (session) => session.metadata.order_id === first.orderId,
      )!;
      failedSessionReads.add(firstSession.id);
      await pg.query(
        "UPDATE orders SET reserved_until=now()-interval '1 hour',reconcile_after=now()-interval '1 hour'",
      );
      await pg.query(
        "UPDATE orders SET reconcile_after=now()-interval '2 hours' WHERE id=$1",
        [first.orderId],
      );
      assert.deepEqual(await service.reconcilePendingOrders(1), {
        checked: 1,
        failed: 1,
      });
      const deferred = (
        await pg.query<{
          reconcile_attempts: number;
          deferred: boolean;
          reconcile_last_error: string;
          reconcile_lease_token: string | null;
        }>(
          "SELECT reconcile_attempts,reconcile_after>now() AS deferred,reconcile_last_error,reconcile_lease_token FROM orders WHERE id=$1",
          [first.orderId],
        )
      ).rows[0];
      assert.equal(deferred.reconcile_attempts, 1);
      assert.equal(deferred.deferred, true);
      assert.equal(deferred.reconcile_last_error, "PROVIDER_UNAVAILABLE");
      assert.equal(deferred.reconcile_lease_token, null);
      assert.deepEqual(await service.reconcilePendingOrders(1), {
        checked: 1,
        failed: 0,
      });
      assert.equal(
        (await service.getPublicOrder(second.orderId, second.accessToken))
          .status,
        "expired",
      );
      assert.deepEqual(await stock(), { stock_on_hand: 2, stock_reserved: 1 });
    },
  );

  await t.test(
    "inclusive tax mode and rate are preserved in the order after settings change",
    async () => {
      await reset();
      const original = (
        await database.query(
          "SELECT value FROM commerce_settings WHERE key='checkout'",
        )
      ).rows[0].value;
      try {
        await database.query(
          "UPDATE commerce_settings SET value=$1::jsonb WHERE key='checkout'",
          [JSON.stringify({ ...original, pricesIncludeTax: true })],
        );
        await database.query(
          "UPDATE variants SET price_minor=10500 WHERE id=$1",
          [variantId],
        );
        const request = await input();
        const checkout = await service.createCheckout(request);
        const stored = (
          await database.query(
            "SELECT prices_include_tax,tax_rate_bps,subtotal_minor,shipping_minor,tax_minor,total_minor FROM orders WHERE id=$1",
            [checkout.orderId],
          )
        ).rows[0];
        assert.equal(stored.prices_include_tax, true);
        assert.equal(stored.tax_rate_bps, 500);
        assert.equal(Number(stored.subtotal_minor), 10500);
        assert.equal(Number(stored.tax_minor), 500);
        assert.equal(Number(stored.total_minor), 11500);
        await database.query(
          "UPDATE commerce_settings SET value=$1::jsonb WHERE key='checkout'",
          [
            JSON.stringify({
              ...original,
              pricesIncludeTax: false,
              taxRateBps: 0,
            }),
          ],
        );
        assert.equal(
          (await service.createCheckout(request)).orderId,
          checkout.orderId,
        );
        const publicOrder = await service.getPublicOrder(
          checkout.orderId,
          checkout.accessToken,
        );
        assert.equal(publicOrder.pricesIncludeTax, true);
        assert.equal(publicOrder.taxRateBps, 500);
        assert.equal(publicOrder.taxMinor, 500);
        assert.equal(publicOrder.totalMinor, 11500);
        await assert.rejects(
          database.query(
            "UPDATE orders SET total_minor=subtotal_minor+shipping_minor+tax_minor WHERE id=$1",
            [checkout.orderId],
          ),
        );
      } finally {
        await database.query(
          "UPDATE commerce_settings SET value=$1::jsonb WHERE key='checkout'",
          [JSON.stringify(original)],
        );
      }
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
