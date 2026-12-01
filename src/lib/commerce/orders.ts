import "server-only";
import {
  createHash,
  createHmac,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { query, transaction, type DatabaseClient } from "@/lib/db";
import type { QueryResultRow } from "pg";
import { CommerceError } from "./errors";
import { checkoutConfiguration } from "./settings";
import { readQuote, minorAmount, verifyQuote } from "./quote";
import {
  createPaymentAdapter,
  validatePaymentSession,
  type PaymentSession,
  type PaymentEvent,
  type PaymentOrder,
} from "./payments";
import { UUID } from "./validation";
import type {
  CheckoutInput,
  CheckoutQuote,
  CheckoutResult,
  PublicOrder,
  OrderStatus,
  FulfillmentStatus,
  QuoteLine,
} from "./types";

interface OrderRow extends QueryResultRow {
  id: string;
  order_number: string;
  email: string;
  customer_name: string;
  phone: string | null;
  locale: "ar" | "en";
  currency: "AED";
  subtotal_minor: string;
  shipping_minor: string;
  tax_minor: string;
  total_minor: string;
  refunded_minor: string;
  refund_pending_minor: string;
  refund_reconciled_at: Date | null;
  payment_intent_id: string | null;
  payment_creation_attempts: number;
  paid_at: Date | null;
  status: OrderStatus;
  fulfillment_status: FulfillmentStatus;
  reservation_status: "held" | "consumed" | "released";
  payment_review_reason: string | null;
  shipping_address: CheckoutInput["shippingAddress"];
  gift_note: string | null;
  idempotency_key: string;
  request_fingerprint: string;
  access_token_hash: string;
  payment_session_id: string | null;
  checkout_url: string | null;
  reserved_until: Date;
  created_at: Date;
}
interface OrderItem extends QueryResultRow {
  product_id: string;
  variant_id: string;
  product_name: QuoteLine["productName"];
  variant_label: QuoteLine["variantLabel"];
  sku: string;
  unit_price_minor: string;
  quantity: number;
}
interface OrderChange {
  id: string;
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
}
interface Dependencies {
  database: DatabaseClient;
  transaction: typeof transaction;
  payment: ReturnType<typeof createPaymentAdapter>;
  ready: () => Promise<boolean>;
  secret: () => string;
  appUrl: () => string;
  now: () => number;
}
const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export function orderAccessToken(id: string, secret: string): string {
  if (secret.length < 32) throw new CommerceError("CHECKOUT_DISABLED");
  return createHmac("sha256", secret)
    .update("order:" + id)
    .digest("base64url");
}
export function verifyOrderAccess(token: string, hash: string): boolean {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token) || !/^[a-f0-9]{64}$/.test(hash))
    return false;
  const actual = Buffer.from(digest(token), "hex"),
    expected = Buffer.from(hash, "hex");
  return timingSafeEqual(actual, expected);
}
function fingerprint(input: CheckoutInput) {
  return digest(
    JSON.stringify({
      lines: input.lines,
      locale: input.locale,
      customer: input.customer,
      shippingAddress: input.shippingAddress,
      giftNote: input.giftNote || "",
    }),
  );
}
function changed(order: OrderRow): OrderChange {
  return {
    id: order.id,
    status: order.status,
    fulfillmentStatus: order.fulfillment_status,
  };
}
async function audit(
  client: DatabaseClient,
  actor: string,
  action: string,
  id: string,
  details: Record<string, unknown> = {},
) {
  await client.query(
    "INSERT INTO audit_log(id,actor,action,entity_type,entity_id,details) VALUES($1,$2,$3,'order',$4,$5::jsonb)",
    [randomUUID(), actor, action, id, JSON.stringify(details)],
  );
}
async function orderItems(client: DatabaseClient, id: string) {
  return (
    await client.query<OrderItem>(
      "SELECT * FROM order_items WHERE order_id=$1 ORDER BY variant_id",
      [id],
    )
  ).rows;
}
function storedQuote(order: OrderRow, items: OrderItem[]): CheckoutQuote {
  return {
    currency: "AED",
    country: order.shipping_address.country,
    taxRateBps: 0,
    subtotalMinor: minorAmount(order.subtotal_minor),
    shippingMinor: minorAmount(order.shipping_minor),
    taxMinor: minorAmount(order.tax_minor),
    totalMinor: minorAmount(order.total_minor),
    lines: items.map((item) => ({
      variantId: item.variant_id,
      productId: item.product_id,
      productName: item.product_name,
      variantLabel: item.variant_label,
      sku: item.sku,
      unitPriceMinor: minorAmount(item.unit_price_minor),
      quantity: item.quantity,
    })),
  };
}
/** Reserve, sell, and release always lock the same variants in UUID order. */
async function settleStock(client: DatabaseClient, id: string, sold: boolean) {
  const items = await orderItems(client, id);
  if (!items.length) throw new CommerceError("PROVIDER_UNAVAILABLE");
  await client.query(
    "SELECT id FROM variants WHERE id=ANY($1::uuid[]) ORDER BY id FOR UPDATE",
    [items.map((item) => item.variant_id)],
  );
  for (const item of items) {
    const result = await client.query(
      `UPDATE variants SET stock_reserved=stock_reserved-$2${sold ? ",stock_on_hand=stock_on_hand-$2" : ""},updated_at=now() WHERE id=$1 AND stock_reserved>=$2${sold ? " AND stock_on_hand>=$2" : ""} RETURNING id`,
      [item.variant_id, item.quantity],
    );
    if (result.rowCount !== 1) throw new CommerceError("PROVIDER_UNAVAILABLE");
  }
}
export function createOrderService(overrides: Partial<Dependencies> = {}) {
  const dep: Dependencies = {
    database: { query },
    transaction,
    payment: createPaymentAdapter(),
    ready: async () => Boolean((await checkoutConfiguration()).checkoutEnabled),
    secret: () => process.env.CHECKOUT_ACCESS_SECRET || "",
    appUrl: () => process.env.APP_URL || "",
    now: Date.now,
    ...overrides,
  };
  function orderUrl(order: OrderRow, token: string) {
    const base = new URL(dep.appUrl());
    if (base.protocol !== "https:" || base.username || base.password)
      throw new CommerceError("CHECKOUT_DISABLED");
    return new URL(
      `/${order.locale}/orders/${order.id}#token=${token}`,
      base.origin,
    ).href;
  }
  function result(order: OrderRow): CheckoutResult {
    const token = orderAccessToken(order.id, dep.secret());
    if (!verifyOrderAccess(token, order.access_token_hash))
      throw new CommerceError("CHECKOUT_DISABLED");
    const privateUrl = orderUrl(order, token);
    return {
      orderId: order.id,
      orderNumber: order.order_number,
      status: order.status,
      accessToken: token,
      orderUrl: privateUrl,
      checkoutUrl:
        order.status === "pending_payment" && order.checkout_url
          ? order.checkout_url
          : privateUrl,
    };
  }
  async function createCheckout(input: CheckoutInput): Promise<CheckoutResult> {
    if (!(await dep.ready())) throw new CommerceError("CHECKOUT_DISABLED");
    const requestFingerprint = fingerprint(input);
    const order = await dep.transaction(async (client) => {
      // This transaction-scoped lock makes retries safe across instances before a row exists.
      await client.query(
        "SELECT pg_advisory_xact_lock(hashtextextended($1,0))",
        [input.idempotencyKey],
      );
      const found = await client.query<OrderRow>(
        "SELECT * FROM orders WHERE idempotency_key=$1 FOR UPDATE",
        [input.idempotencyKey],
      );
      if (found.rows[0]) {
        if (found.rows[0].request_fingerprint !== requestFingerprint)
          throw new CommerceError("IDEMPOTENCY_CONFLICT");
        return found.rows[0];
      }
      const quote = await readQuote(
        { ...input, country: input.shippingAddress.country },
        client,
        true,
      );
      verifyQuote(input.quoteToken, quote, dep.secret(), dep.now());
      const id = randomUUID(),
        accessToken = orderAccessToken(id, dep.secret());
      const reservedUntil = new Date(dep.now() + 60 * 60 * 1000);
      const created = await client.query<OrderRow>(
        `INSERT INTO orders(id,email,customer_name,phone,locale,currency,subtotal_minor,shipping_minor,tax_minor,total_minor,shipping_address,gift_note,idempotency_key,request_fingerprint,access_token_hash,reserved_until)
    VALUES($1,$2,$3,$4,$5,'AED',$6,$7,$8,$9,$10::jsonb,$11,$12,$13,$14,$15) RETURNING *`,
        [
          id,
          input.customer.email,
          input.customer.name,
          input.customer.phone || null,
          input.locale,
          quote.subtotalMinor,
          quote.shippingMinor,
          quote.taxMinor,
          quote.totalMinor,
          JSON.stringify(input.shippingAddress),
          input.giftNote || null,
          input.idempotencyKey,
          requestFingerprint,
          digest(accessToken),
          reservedUntil,
        ],
      );
      for (const line of quote.lines) {
        const reserved = await client.query(
          "UPDATE variants SET stock_reserved=stock_reserved+$2,updated_at=now() WHERE id=$1 AND stock_on_hand-stock_reserved>=$2 RETURNING id",
          [line.variantId, line.quantity],
        );
        if (reserved.rowCount !== 1) throw new CommerceError("CART_CHANGED");
        await client.query(
          "INSERT INTO order_items(id,order_id,product_id,variant_id,product_name,variant_label,sku,unit_price_minor,quantity) VALUES($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8,$9)",
          [
            randomUUID(),
            id,
            line.productId,
            line.variantId,
            JSON.stringify(line.productName),
            JSON.stringify(line.variantLabel),
            line.sku,
            line.unitPriceMinor,
            line.quantity,
          ],
        );
      }
      await audit(client, "checkout", "order.reserved", id, {
        totalMinor: quote.totalMinor,
      });
      return created.rows[0];
    });
    if (order.status !== "pending_payment" || order.payment_session_id)
      return result(order);
    return attachPayment(order, input);
  }
  async function attachPayment(
    order: OrderRow,
    input?: CheckoutInput,
  ): Promise<CheckoutResult> {
    // A fresh Stripe session requires at least 30 minutes until expiry. Do not
    // create a replacement or reuse an old idempotency key after this recovery window.
    if (new Date(order.reserved_until).getTime() - dep.now() < 30 * 60 * 1000) {
      const reviewed = await dep.transaction(async (client) => {
        const current = (
          await client.query<OrderRow>(
            "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
            [order.id],
          )
        ).rows[0];
        if (current.status !== "pending_payment" || current.payment_session_id)
          return current;
        const next = (
          await client.query<OrderRow>(
            "UPDATE orders SET status='payment_review',payment_review_reason='session_unconfirmed',updated_at=now() WHERE id=$1 RETURNING *",
            [order.id],
          )
        ).rows[0];
        await audit(
          client,
          "payment",
          "payment.session_unconfirmed",
          order.id,
          { reservationRetained: true },
        );
        return next;
      });
      return result(reviewed);
    }
    const items = await orderItems(dep.database, order.id),
      quote = storedQuote(order, items);
    const storedInput: CheckoutInput = input || {
      lines: items.map((item) => ({
        variantId: item.variant_id,
        quantity: item.quantity,
      })),
      locale: order.locale,
      idempotencyKey: order.idempotency_key,
      quoteToken: "",
      customer: {
        name: order.customer_name,
        email: order.email,
        ...(order.phone ? { phone: order.phone } : {}),
      },
      shippingAddress: order.shipping_address,
      ...(order.gift_note ? { giftNote: order.gift_note } : {}),
    };
    const privateUrl = result(order).orderUrl;
    // Never hold a database transaction open across a payment-provider request.
    // Ambiguous network failures retain the reservation and retry this exact idempotency key.
    const attempt = await dep.transaction(async (client) => {
      const started = await client.query<OrderRow>(
        "UPDATE orders SET payment_creation_attempts=payment_creation_attempts+1,updated_at=now() WHERE id=$1 AND status='pending_payment' AND payment_session_id IS NULL RETURNING *",
        [order.id],
      );
      return started.rows[0] || null;
    });
    if (!attempt) {
      const current = (
        await dep.database.query<OrderRow>("SELECT * FROM orders WHERE id=$1", [
          order.id,
        ])
      ).rows[0];
      return result(current);
    }
    let session: PaymentSession;
    try {
      session = await dep.payment.create({
        id: order.id,
        orderNumber: order.order_number,
        email: order.email,
        locale: order.locale,
        reservedUntil: new Date(order.reserved_until),
        quote,
        input: storedInput,
        orderUrl: privateUrl,
      } satisfies PaymentOrder);
    } catch (error) {
      if (error instanceof CommerceError && error.code === "PAYMENT_REJECTED") {
        const safelyRejected =
          attempt.payment_creation_attempts === 1 &&
          (await dep.transaction(async (client) => {
            const current = (
              await client.query<OrderRow>(
                "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
                [order.id],
              )
            ).rows[0];
            // Never release after an earlier/concurrent ambiguous attempt. A
            // processor rejection is safe only for the first and sole attempt.
            if (
              current.status !== "pending_payment" ||
              current.payment_session_id ||
              current.payment_creation_attempts !== 1 ||
              current.reservation_status !== "held"
            )
              return false;
            await settleStock(client, order.id, false);
            await client.query(
              "UPDATE orders SET status='cancelled',reservation_status='released',payment_review_reason='session_rejected',fulfillment_status='cancelled',updated_at=now() WHERE id=$1",
              [order.id],
            );
            await audit(
              client,
              "payment",
              "payment.session_rejected",
              order.id,
              {
                reservationReleased: true,
              },
            );
            return true;
          }));
        // A new client attempt is safe only after this order was definitively
        // cancelled. A prior/concurrent ambiguous request must keep its key.
        if (!safelyRejected) throw new CommerceError("PROVIDER_UNAVAILABLE");
      }
      throw error;
    }
    if (
      session.metadata?.order_id !== order.id ||
      session.client_reference_id !== order.id ||
      session.amount_total !== quote.totalMinor ||
      session.currency !== "aed"
    )
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    const stored = await dep.transaction(async (client) => {
      const current = (
        await client.query<OrderRow>(
          "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
          [order.id],
        )
      ).rows[0];
      if (
        current.payment_session_id &&
        current.payment_session_id !== session.id
      )
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      return (
        await client.query<OrderRow>(
          "UPDATE orders SET payment_session_id=$2,checkout_url=$3,updated_at=now() WHERE id=$1 RETURNING *",
          [order.id, session.id, session.url],
        )
      ).rows[0];
    });
    if (session.payment_status === "paid" || session.status === "expired")
      await applySession(
        session,
        "sync:" +
          session.id +
          ":" +
          session.status +
          ":" +
          session.payment_status,
        "session.reconciled",
      );
    const latest = (
      await dep.database.query<OrderRow>("SELECT * FROM orders WHERE id=$1", [
        stored.id,
      ])
    ).rows[0];
    if (latest.status === "pending_payment" && !latest.checkout_url)
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    return result(latest);
  }
  async function applySession(
    sessionValue: PaymentSession,
    eventId: string,
    eventType: string,
  ): Promise<void> {
    const session = validatePaymentSession(sessionValue),
      id = session.metadata?.order_id;
    if (!id || !UUID.test(id) || session.client_reference_id !== id)
      throw new CommerceError("INVALID_INPUT");
    await dep.transaction(async (client) => {
      const order = (
        await client.query<OrderRow>(
          "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
          [id],
        )
      ).rows[0];
      if (!order) throw new CommerceError("ORDER_NOT_FOUND");
      const saved = await client.query(
        "INSERT INTO payment_events(id,type,order_id) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING RETURNING id",
        [eventId, eventType, id],
      );
      if (!saved.rowCount) return;
      const sessionMatches =
        !order.payment_session_id || order.payment_session_id === session.id;
      const amountMatches =
        session.currency === "aed" &&
        Number.isSafeInteger(session.amount_total) &&
        session.amount_total === minorAmount(order.total_minor);
      const paid =
        session.payment_status === "paid" && session.status === "complete";
      const intentMatches =
        !paid ||
        !order.payment_intent_id ||
        order.payment_intent_id === session.payment_intent;
      if (!sessionMatches || !amountMatches || !intentMatches) {
        if (paid && order.status !== "refunded")
          await client.query(
            "UPDATE orders SET status='payment_review',payment_review_reason='payment_mismatch',updated_at=now() WHERE id=$1",
            [id],
          );
        await audit(client, "payment", "payment.mismatch", id, {
          sessionId: session.id,
          sessionMatches,
          amountMatches,
          intentMatches,
        });
        return;
      }
      if (!order.payment_session_id)
        await client.query(
          "UPDATE orders SET payment_session_id=$2,checkout_url=$3,updated_at=now() WHERE id=$1",
          [id, session.id, session.url],
        );
      if (paid) {
        if (
          order.status === "paid" ||
          order.status === "refunded" ||
          order.reservation_status === "consumed"
        )
          return;
        if (
          order.status !== "pending_payment" &&
          !(
            order.status === "payment_review" &&
            order.payment_review_reason === "session_unconfirmed" &&
            order.reservation_status === "held"
          )
        ) {
          await client.query(
            "UPDATE orders SET status='payment_review',payment_review_reason='late_payment',payment_intent_id=$2,paid_at=COALESCE(paid_at,now()),updated_at=now() WHERE id=$1",
            [id, session.payment_intent],
          );
          await audit(client, "payment", "payment.late", id, {
            previousStatus: order.status,
            sessionId: session.id,
          });
          return;
        }
        await settleStock(client, id, true);
        await client.query(
          "UPDATE orders SET status='paid',reservation_status='consumed',payment_review_reason=NULL,payment_intent_id=$2,paid_at=now(),updated_at=now(),checkout_url=NULL WHERE id=$1",
          [
            id,
            typeof session.payment_intent === "string"
              ? session.payment_intent
              : null,
          ],
        );
        await audit(client, "payment", "order.paid", id, {
          sessionId: session.id,
        });
      } else if (
        session.status === "expired" &&
        (order.status === "pending_payment" ||
          (order.status === "payment_review" &&
            order.payment_review_reason === "session_unconfirmed" &&
            order.reservation_status === "held"))
      ) {
        await settleStock(client, id, false);
        await client.query(
          "UPDATE orders SET status='expired',reservation_status='released',payment_review_reason=NULL,fulfillment_status='cancelled',checkout_url=NULL,updated_at=now() WHERE id=$1",
          [id],
        );
        await audit(client, "payment", "order.expired", id, {
          sessionId: session.id,
        });
      }
    });
  }
  async function processRefundEvent(
    event: PaymentEvent,
    liveMode: boolean,
  ): Promise<void> {
    const raw = event.data.object;
    if (!raw || typeof raw !== "object")
      throw new CommerceError("INVALID_INPUT");
    const object = raw as Record<string, unknown>;
    const chargeId =
      event.type === "charge.refunded" ? object.id : object.charge;
    if (
      typeof chargeId !== "string" ||
      !/^(ch|py)_[A-Za-z0-9]+$/.test(chargeId)
    )
      return;
    // Read the current processor state, not the possibly stale webhook snapshot.
    // No network call runs while an order/stock transaction is locked.
    const checkedAt = new Date(dep.now());
    const refund = await dep.payment.getRefundState(chargeId);
    if (!refund) return;
    if (refund.livemode !== liveMode || !UUID.test(refund.orderId))
      throw new CommerceError("INVALID_SIGNATURE");
    await dep.transaction(async (client) => {
      const order = (
        await client.query<OrderRow>(
          "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
          [refund.orderId],
        )
      ).rows[0];
      if (!order) return;
      if (!order.payment_intent_id)
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      const saved = await client.query(
        "INSERT INTO payment_events(id,type,order_id) VALUES($1,$2,$3) ON CONFLICT(id) DO NOTHING RETURNING id",
        [event.id, event.type, order.id],
      );
      if (!saved.rowCount) return;
      if (
        order.refund_reconciled_at &&
        new Date(order.refund_reconciled_at).getTime() > checkedAt.getTime()
      )
        return;
      if (
        order.payment_intent_id !== refund.paymentIntentId ||
        refund.currency !== "aed" ||
        refund.amountMinor !== minorAmount(order.total_minor) ||
        !(
          order.reservation_status === "consumed" ||
          (order.reservation_status === "released" &&
            order.paid_at &&
            ["payment_review", "refunded"].includes(order.status))
        )
      ) {
        await client.query(
          "UPDATE orders SET status='payment_review',payment_review_reason='refund_mismatch',updated_at=now() WHERE id=$1",
          [order.id],
        );
        await audit(client, "payment", "refund.mismatch", order.id, {
          chargeId,
        });
        return;
      }
      const full =
        refund.refundedMinor === minorAmount(order.total_minor) &&
        refund.pendingMinor === 0;
      const reason = full
        ? null
        : refund.pendingMinor > 0
          ? "refund_pending"
          : refund.refundedMinor > 0
            ? "partial_refund"
            : refund.failed
              ? "refund_failed"
              : "refund_cancelled";
      await client.query(
        `UPDATE orders SET refunded_minor=$2,refund_pending_minor=$3,refund_reconciled_at=$4,
    status=$5,payment_review_reason=$6,checkout_url=NULL,
    fulfillment_status=CASE WHEN $5='refunded' AND fulfillment_status<>'fulfilled' THEN 'cancelled' ELSE fulfillment_status END,
    updated_at=now() WHERE id=$1`,
        [
          order.id,
          refund.refundedMinor,
          refund.pendingMinor,
          checkedAt,
          full ? "refunded" : "payment_review",
          reason,
        ],
      );
      await audit(client, "payment", "order.refund_reconciled", order.id, {
        chargeId,
        refundedMinor: refund.refundedMinor,
        pendingMinor: refund.pendingMinor,
        reviewReason: reason,
      });
    });
  }
  async function processPaymentEvent(
    event: PaymentEvent,
    liveMode: boolean,
  ): Promise<void> {
    if (event.livemode !== liveMode)
      throw new CommerceError("INVALID_SIGNATURE");
    if (
      [
        "charge.refunded",
        "refund.created",
        "refund.updated",
        "refund.failed",
      ].includes(event.type)
    )
      return processRefundEvent(event, liveMode);
    if (
      ![
        "checkout.session.completed",
        "checkout.session.async_payment_succeeded",
        "checkout.session.expired",
      ].includes(event.type)
    )
      return;
    const session = validatePaymentSession(event.data.object);
    if (session.livemode !== liveMode)
      throw new CommerceError("INVALID_SIGNATURE");
    await applySession(session, event.id, event.type);
  }
  async function reconcileOrder(order: OrderRow): Promise<void> {
    if (order.status !== "pending_payment") return;
    if (!order.payment_session_id) {
      await attachPayment(order);
      return;
    }
    let session = await dep.payment.get(order.payment_session_id);
    if (
      session.status === "open" &&
      new Date(order.reserved_until).getTime() <= dep.now()
    )
      session = await dep.payment.expire(session.id);
    if (session.status !== "open")
      await applySession(
        session,
        "sync:" +
          session.id +
          ":" +
          session.status +
          ":" +
          session.payment_status,
        "session.reconciled",
      );
  }
  async function reconcilePendingOrders(
    limit = 20,
  ): Promise<{ checked: number; failed: number }> {
    if (!Number.isInteger(limit) || limit < 1 || limit > 50)
      throw new CommerceError("INVALID_INPUT");
    let failed = 0,
      checked = 0;
    const started = Date.now();
    while (checked < limit) {
      if (Date.now() - started > 30000) break;
      // Claim only the next row we can work on. The lease survives process
      // failure and prevents concurrent page/cron jobs from polling one order.
      // Null/oldest attempts come first so a broken early order cannot starve
      // the rest of the queue. No transaction spans a processor request.
      const pending = await dep.database.query<OrderRow>(
        `WITH candidate AS (
          SELECT id FROM orders
          WHERE status='pending_payment'
            AND (reserved_until<now() OR (payment_session_id IS NULL AND created_at<now()-interval '2 minutes'))
            AND (reconciliation_attempted_at IS NULL OR reconciliation_attempted_at<now()-interval '2 minutes')
          ORDER BY reconciliation_attempted_at ASC NULLS FIRST,reserved_until,id
          LIMIT 1 FOR UPDATE SKIP LOCKED
        )
        UPDATE orders AS current SET reconciliation_attempted_at=now()
        FROM candidate WHERE current.id=candidate.id RETURNING current.*`,
      );
      const order = pending.rows[0];
      if (!order) break;
      checked++;
      try {
        await reconcileOrder(order);
      } catch {
        failed++;
      }
    }
    return { checked, failed };
  }
  async function getPublicOrder(
    identifier: string,
    token: string,
  ): Promise<PublicOrder> {
    if (!UUID.test(identifier) && !/^ASQ-[0-9]{6,18}$/.test(identifier))
      throw new CommerceError("ORDER_NOT_FOUND");
    if (!/^[A-Za-z0-9_-]{43}$/.test(token))
      throw new CommerceError("ORDER_NOT_FOUND");
    let order = (
      await dep.database.query<OrderRow>(
        `SELECT * FROM orders WHERE ${UUID.test(identifier) ? "id" : "order_number"}=$1`,
        [identifier],
      )
    ).rows[0];
    if (!order || !verifyOrderAccess(token, order.access_token_hash))
      throw new CommerceError("ORDER_NOT_FOUND");
    if (order.status === "pending_payment" && order.payment_session_id) {
      // A successful return URL is never evidence of payment; query the processor instead.
      try {
        await reconcileOrder(order);
        order = (
          await dep.database.query<OrderRow>(
            "SELECT * FROM orders WHERE id=$1",
            [order.id],
          )
        ).rows[0];
      } catch {
        /* A verified webhook or a later refresh will reconcile this order. */
      }
    }
    const quote = storedQuote(order, await orderItems(dep.database, order.id));
    return {
      id: order.id,
      orderNumber: order.order_number,
      status: order.status,
      fulfillmentStatus: order.fulfillment_status,
      currency: "AED",
      subtotalMinor: quote.subtotalMinor,
      shippingMinor: quote.shippingMinor,
      taxMinor: quote.taxMinor,
      totalMinor: quote.totalMinor,
      refundedMinor: minorAmount(order.refunded_minor),
      refundPendingMinor: minorAmount(order.refund_pending_minor),
      createdAt: new Date(order.created_at).toISOString(),
      lines: quote.lines.map((line) => ({
        variantId: line.variantId,
        productName: line.productName,
        variantLabel: line.variantLabel,
        quantity: line.quantity,
        unitPriceMinor: line.unitPriceMinor,
      })),
      checkoutUrl:
        order.status === "pending_payment" &&
        new Date(order.reserved_until).getTime() > dep.now()
          ? order.checkout_url
          : null,
    };
  }
  async function cancelOrder(
    id: string,
    actor = "owner",
  ): Promise<OrderChange> {
    if (!UUID.test(id)) throw new CommerceError("INVALID_INPUT");
    const existing = (
      await dep.database.query<OrderRow>("SELECT * FROM orders WHERE id=$1", [
        id,
      ])
    ).rows[0];
    if (!existing) throw new CommerceError("ORDER_NOT_FOUND");
    if (existing.status !== "pending_payment" || !existing.payment_session_id)
      throw new CommerceError("INVALID_TRANSITION");
    // Expiring the hosted session first closes the race with customer payment.
    const expired = await dep.payment.expire(existing.payment_session_id);
    if (
      expired.status !== "expired" ||
      expired.payment_status !== "unpaid" ||
      expired.metadata?.order_id !== id ||
      expired.client_reference_id !== id
    )
      throw new CommerceError("INVALID_TRANSITION");
    return dep.transaction(async (client) => {
      const order = (
        await client.query<OrderRow>(
          "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
          [id],
        )
      ).rows[0];
      if (
        order.status !== "pending_payment" ||
        order.payment_session_id !== expired.id
      )
        throw new CommerceError("INVALID_TRANSITION");
      await settleStock(client, id, false);
      const updated = (
        await client.query<OrderRow>(
          "UPDATE orders SET status='cancelled',reservation_status='released',fulfillment_status='cancelled',checkout_url=NULL,updated_at=now() WHERE id=$1 RETURNING *",
          [id],
        )
      ).rows[0];
      await audit(client, actor, "order.cancelled", id);
      return changed(updated);
    });
  }
  async function updateFulfillment(
    id: string,
    target: "processing" | "fulfilled",
    actor = "owner",
  ): Promise<OrderChange> {
    if (!UUID.test(id) || !["processing", "fulfilled"].includes(target))
      throw new CommerceError("INVALID_INPUT");
    return dep.transaction(async (client) => {
      const order = (
        await client.query<OrderRow>(
          "SELECT * FROM orders WHERE id=$1 FOR UPDATE",
          [id],
        )
      ).rows[0];
      if (!order) throw new CommerceError("ORDER_NOT_FOUND");
      if (
        order.status !== "paid" ||
        !(
          order.fulfillment_status === "unfulfilled" ||
          (order.fulfillment_status === "processing" && target === "fulfilled")
        )
      )
        throw new CommerceError("INVALID_TRANSITION");
      const updated = (
        await client.query<OrderRow>(
          "UPDATE orders SET fulfillment_status=$2,fulfilled_at=CASE WHEN $2='fulfilled' THEN now() ELSE fulfilled_at END,updated_at=now() WHERE id=$1 RETURNING *",
          [id, target],
        )
      ).rows[0];
      await audit(client, actor, "order.fulfillment", id, {
        from: order.fulfillment_status,
        to: target,
      });
      return changed(updated);
    });
  }
  return {
    createCheckout,
    processPaymentEvent,
    reconcilePendingOrders,
    getPublicOrder,
    cancelOrder,
    updateFulfillment,
  };
}
const service = createOrderService();
export const {
  createCheckout,
  processPaymentEvent,
  reconcilePendingOrders,
  getPublicOrder,
  cancelOrder,
  updateFulfillment,
} = service;
