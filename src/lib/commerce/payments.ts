import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { CommerceError } from "./errors";
import type { CheckoutInput, CheckoutQuote } from "./types";

export const STRIPE_API_VERSION = "2026-11-18.endive";
export interface PaymentSession {
  id: string;
  url: string | null;
  status: string;
  payment_status: string;
  amount_total: number | null;
  currency: string | null;
  client_reference_id: string | null;
  metadata: { order_id?: string };
  payment_intent: string | null;
  livemode: boolean;
}
export interface PaymentEvent {
  id: string;
  type: string;
  livemode: boolean;
  data: { object: unknown };
}
export interface PaymentRefundState {
  chargeId: string;
  paymentIntentId: string;
  orderId: string;
  amountMinor: number;
  refundedMinor: number;
  pendingMinor: number;
  failed: boolean;
  disputed?: boolean;
  currency: string;
  livemode: boolean;
}
export interface PaymentOrder {
  id: string;
  orderNumber: string;
  email: string;
  locale: "ar" | "en";
  reservedUntil: Date;
  quote: CheckoutQuote;
  input: CheckoutInput;
  orderUrl: string;
}
function paymentKey(env: Record<string, string | undefined>) {
  const key = env.STRIPE_SECRET_KEY || "";
  if (!/^sk_(test|live)_[A-Za-z0-9]+$/.test(key))
    throw new CommerceError("CHECKOUT_DISABLED");
  return key;
}
export function validatePaymentSession(value: unknown): PaymentSession {
  if (!value || typeof value !== "object")
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  const v = value as PaymentSession;
  if (
    typeof v.id !== "string" ||
    !/^cs_(test_|live_)?[A-Za-z0-9]+$/.test(v.id) ||
    !["open", "complete", "expired"].includes(v.status) ||
    !["paid", "unpaid", "no_payment_required"].includes(v.payment_status) ||
    typeof v.livemode !== "boolean"
  )
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  if (
    !v.metadata ||
    typeof v.metadata !== "object" ||
    Array.isArray(v.metadata) ||
    (v.metadata.order_id !== undefined &&
      typeof v.metadata.order_id !== "string") ||
    (v.client_reference_id !== null &&
      typeof v.client_reference_id !== "string") ||
    (v.currency !== null && typeof v.currency !== "string") ||
    (v.amount_total !== null &&
      (!Number.isSafeInteger(v.amount_total) || v.amount_total < 0)) ||
    (v.payment_intent !== null &&
      (typeof v.payment_intent !== "string" ||
        !/^pi_[A-Za-z0-9]+$/.test(v.payment_intent))) ||
    (v.payment_status === "paid" && !v.payment_intent)
  )
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  if (v.url !== null) {
    try {
      const url = new URL(v.url);
      if (
        url.protocol !== "https:" ||
        url.hostname !== "checkout.stripe.com" ||
        url.port ||
        url.username ||
        url.password
      )
        throw Error();
    } catch {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
  }
  return v;
}
export function createPaymentAdapter(
  env: Record<string, string | undefined> = process.env,
  fetcher: typeof fetch = fetch,
) {
  async function request(path: string): Promise<Record<string, unknown>> {
    const key = paymentKey(env);
    try {
      const response = await fetcher("https://api.stripe.com/v1" + path, {
        headers: {
          Authorization: "Bearer " + key,
          "Stripe-Version": STRIPE_API_VERSION,
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw Error();
      const value = await response.json();
      if (!value || typeof value !== "object" || Array.isArray(value))
        throw Error();
      return value;
    } catch {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
  }
  async function call(
    path: string,
    method: "GET" | "POST",
    body?: URLSearchParams,
    idempotencyKey?: string,
  ): Promise<PaymentSession> {
    const key = paymentKey(env);
    try {
      const response = await fetcher(
        "https://api.stripe.com/v1/checkout/sessions" + path,
        {
          method,
          headers: {
            Authorization: "Bearer " + key,
            "Stripe-Version": STRIPE_API_VERSION,
            ...(body
              ? { "Content-Type": "application/x-www-form-urlencoded" }
              : {}),
            ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
          },
          body: body?.toString(),
          cache: "no-store",
          redirect: "error",
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!response.ok) {
        const failure = await response.json().catch(() => null);
        if (
          path === "" &&
          method === "POST" &&
          [400, 401, 403].includes(response.status) &&
          /^req_[A-Za-z0-9]+$/.test(response.headers.get("request-id") || "") &&
          [
            "invalid_request_error",
            "authentication_error",
            "permission_error",
          ].includes(failure?.error?.type) &&
          !String(failure?.error?.code || "").startsWith("idempotency")
        )
          throw new CommerceError("PAYMENT_REJECTED");
        throw Error();
      }
      const session = validatePaymentSession(await response.json());
      if (session.livemode !== key.startsWith("sk_live_")) throw Error();
      return session;
    } catch (error) {
      if (error instanceof CommerceError) throw error;
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
  }
  async function create(order: PaymentOrder): Promise<PaymentSession> {
    const body = new URLSearchParams({
      mode: "payment",
      customer_email: order.email,
      client_reference_id: order.id,
      "metadata[order_id]": order.id,
      "metadata[prices_include_tax]": String(
        order.quote.pricesIncludeTax === true,
      ),
      "metadata[tax_minor]": String(order.quote.taxMinor),
      "payment_intent_data[metadata][order_id]": order.id,
      success_url: order.orderUrl,
      cancel_url: order.orderUrl,
      expires_at: String(Math.floor(order.reservedUntil.getTime() / 1000)),
      locale: order.locale === "en" ? "en" : "auto",
      "allowed_payment_method_types[0]": "card",
      "adaptive_pricing[enabled]": "false",
    });
    const lines = order.quote.lines.map((line) => ({
      name: (
        line.productName[order.locale] +
        " · " +
        line.variantLabel[order.locale]
      ).slice(0, 300),
      amount: line.unitPriceMinor,
      quantity: line.quantity,
    }));
    if (order.quote.shippingMinor)
      lines.push({
        name: order.locale === "ar" ? "التوصيل" : "Delivery",
        amount: order.quote.shippingMinor,
        quantity: 1,
      });
    if (order.quote.taxMinor && !order.quote.pricesIncludeTax)
      lines.push({
        name: order.locale === "ar" ? "الضريبة" : "Tax",
        amount: order.quote.taxMinor,
        quantity: 1,
      });
    lines.forEach((line, i) => {
      body.set(`line_items[${i}][price_data][currency]`, "aed");
      body.set(`line_items[${i}][price_data][product_data][name]`, line.name);
      body.set(
        `line_items[${i}][price_data][unit_amount]`,
        String(line.amount),
      );
      body.set(`line_items[${i}][quantity]`, String(line.quantity));
    });
    const address = order.input.shippingAddress;
    body.set("payment_intent_data[shipping][name]", order.input.customer.name);
    if (order.input.customer.phone)
      body.set(
        "payment_intent_data[shipping][phone]",
        order.input.customer.phone,
      );
    for (const [from, to] of [
      ["line1", "line1"],
      ["line2", "line2"],
      ["city", "city"],
      ["region", "state"],
      ["postalCode", "postal_code"],
      ["country", "country"],
    ] as const) {
      if (address[from])
        body.set(
          `payment_intent_data[shipping][address][${to}]`,
          address[from],
        );
    }
    return call("", "POST", body, "arabiansouq-order-" + order.id);
  }
  function sessionId(id: string) {
    if (!/^cs_(test_|live_)?[A-Za-z0-9]+$/.test(id))
      throw new CommerceError("INVALID_INPUT");
    return id;
  }
  async function getRefundState(
    chargeId: string,
  ): Promise<PaymentRefundState | null> {
    if (!/^(ch|py)_[A-Za-z0-9]+$/.test(chargeId))
      throw new CommerceError("INVALID_INPUT");
    const charge = await request("/charges/" + chargeId);
    const mode = paymentKey(env).startsWith("sk_live_");
    if (
      charge.id !== chargeId ||
      charge.livemode !== mode ||
      typeof charge.payment_intent !== "string" ||
      !/^pi_[A-Za-z0-9]+$/.test(charge.payment_intent) ||
      !Number.isSafeInteger(charge.amount) ||
      Number(charge.amount) <= 0 ||
      typeof charge.currency !== "string" ||
      charge.paid !== true ||
      charge.captured !== true
    )
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    const intent = await request("/payment_intents/" + charge.payment_intent);
    if (
      intent.id !== charge.payment_intent ||
      intent.livemode !== mode ||
      intent.currency !== charge.currency ||
      intent.amount !== charge.amount ||
      intent.status !== "succeeded"
    )
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    const metadata = intent.metadata as Record<string, unknown> | null;
    if (!metadata || typeof metadata.order_id !== "string") return null;
    let refundedMinor = 0,
      pendingMinor = 0,
      failed = false,
      after = "";
    const seen = new Set<string>(),
      started = Date.now();
    for (let page = 0; page < 5; page++) {
      if (Date.now() - started > 20000)
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      const params = new URLSearchParams({
        charge: chargeId,
        limit: "100",
        ...(after ? { starting_after: after } : {}),
      });
      const list = await request("/refunds?" + params);
      if (!Array.isArray(list.data) || typeof list.has_more !== "boolean")
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      for (const raw of list.data) {
        if (!raw || typeof raw !== "object")
          throw new CommerceError("PROVIDER_UNAVAILABLE");
        const refund = raw as Record<string, unknown>;
        if (
          typeof refund.id !== "string" ||
          !/^re_[A-Za-z0-9]+$/.test(refund.id) ||
          seen.has(refund.id) ||
          refund.charge !== chargeId ||
          refund.currency !== charge.currency ||
          !Number.isSafeInteger(refund.amount) ||
          Number(refund.amount) < 0 ||
          ![
            "succeeded",
            "pending",
            "requires_action",
            "failed",
            "canceled",
          ].includes(String(refund.status))
        )
          throw new CommerceError("PROVIDER_UNAVAILABLE");
        seen.add(refund.id);
        after = refund.id;
        if (refund.status === "succeeded")
          refundedMinor += Number(refund.amount);
        if (refund.status === "pending" || refund.status === "requires_action")
          pendingMinor += Number(refund.amount);
        if (refund.status === "failed") failed = true;
      }
      if (
        !Number.isSafeInteger(refundedMinor) ||
        !Number.isSafeInteger(pendingMinor) ||
        refundedMinor + pendingMinor > Number(charge.amount)
      )
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      if (!list.has_more)
        return {
          chargeId,
          paymentIntentId: charge.payment_intent,
          orderId: metadata.order_id,
          amountMinor: Number(charge.amount),
          refundedMinor,
          pendingMinor,
          failed,
          disputed: charge.disputed === true,
          currency: charge.currency,
          livemode: mode,
        };
      if (!list.data.length) throw new CommerceError("PROVIDER_UNAVAILABLE");
    }
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  }
  async function getRefundStateForIntent(
    paymentIntentId: string,
  ): Promise<PaymentRefundState> {
    if (!/^pi_[A-Za-z0-9]+$/.test(paymentIntentId))
      throw new CommerceError("INVALID_INPUT");
    const intent = await request("/payment_intents/" + paymentIntentId);
    if (
      intent.id !== paymentIntentId ||
      intent.livemode !== paymentKey(env).startsWith("sk_live_") ||
      intent.status !== "succeeded" ||
      typeof intent.latest_charge !== "string" ||
      !/^(ch|py)_[A-Za-z0-9]+$/.test(intent.latest_charge)
    )
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    const refund = await getRefundState(intent.latest_charge);
    if (!refund || refund.paymentIntentId !== paymentIntentId)
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    return refund;
  }
  return {
    create,
    get: (id: string) => call("/" + sessionId(id), "GET"),
    expire: (id: string) =>
      call(
        "/" + sessionId(id) + "/expire",
        "POST",
        new URLSearchParams(),
        "arabiansouq-expire-" + id,
      ),
    getRefundState,
    getRefundStateForIntent,
  };
}
export function verifyPaymentWebhook(
  raw: string,
  header: string | null,
  secret: string,
  now = Date.now(),
): PaymentEvent {
  try {
    if (!/^whsec_[A-Za-z0-9]+$/.test(secret) || !header || header.length > 2048)
      throw Error();
    const parts = header.split(",").map((part) => part.trim().split("="));
    const timestamps = parts.filter(([k]) => k === "t");
    if (timestamps.length !== 1 || !/^\d+$/.test(timestamps[0][1]))
      throw Error();
    const timestamp = Number(timestamps[0][1]);
    if (
      !Number.isSafeInteger(timestamp) ||
      Math.abs(Math.floor(now / 1000) - timestamp) > 300
    )
      throw Error();
    const expected = createHmac("sha256", secret)
      .update(timestamp + "." + raw)
      .digest();
    const valid = parts
      .filter(([key]) => key === "v1")
      .some(([, value]) => {
        if (!/^[a-f0-9]{64}$/i.test(value || "")) return false;
        const actual = Buffer.from(value, "hex");
        return (
          actual.length === expected.length && timingSafeEqual(actual, expected)
        );
      });
    if (!valid) throw Error();
    const event = JSON.parse(raw) as PaymentEvent;
    if (
      !/^evt_[A-Za-z0-9]+$/.test(event.id) ||
      typeof event.type !== "string" ||
      typeof event.livemode !== "boolean" ||
      !event.data?.object
    )
      throw Error();
    return event;
  } catch {
    throw new CommerceError("INVALID_SIGNATURE");
  }
}
