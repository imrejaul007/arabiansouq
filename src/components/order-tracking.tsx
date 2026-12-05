"use client";
import { measure } from "./measurement";
import { VariantAttributes } from "./variant-attributes";
import { useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { formatPrice, localize, type Locale } from "@/lib/catalog";
import type { PublicOrder } from "@/lib/commerce/types";
import { text } from "@/lib/site";
import { isTerminalOrder, observeCheckoutOrder } from "@/lib/checkout-attempt";
import { OrderAccess } from "./order-access";
import { useCart } from "./cart-provider";
import styles from "./checkout.module.css";
const states = {
  pending_payment: { en: "Awaiting payment", ar: "بانتظار الدفع" },
  paid: { en: "Payment confirmed", ar: "تمّ تأكيد الدفع" },
  cancelled: { en: "Order cancelled", ar: "أُلغي الطلب" },
  expired: { en: "Payment window expired", ar: "انتهت مهلة الدفع" },
  refunded: { en: "Payment refunded", ar: "استُردّت الدفعة" },
  payment_review: { en: "Payment under review", ar: "الدفعة قيد المراجعة" },
};
const fulfillment = {
  unfulfilled: { en: "Awaiting preparation", ar: "بانتظار التجهيز" },
  processing: { en: "Being prepared", ar: "قيد التجهيز" },
  fulfilled: { en: "Fulfilled", ar: "تمّ تنفيذ الطلب" },
  cancelled: { en: "Cancelled", ar: "ملغى" },
};
export function OrderTracking({
  locale,
  initialIdentifier = "",
  initialToken = "",
}: {
  locale: Locale;
  initialIdentifier?: string;
  initialToken?: string;
}) {
  const [identifier, setIdentifier] = useState(initialIdentifier),
    [token, setToken] = useState(initialToken);
  const [target, setTarget] = useState<{
    identifier: string;
    token: string;
  } | null>(
    initialIdentifier && initialToken
      ? { identifier: initialIdentifier, token: initialToken }
      : null,
  );
  const [order, setOrder] = useState<PublicOrder | null>(null),
    [loading, setLoading] = useState(false),
    [error, setError] = useState(""),
    [refresh, setRefresh] = useState(0);
  const [origin, setOrigin] = useState("");
  const cart = useCart();
  useEffect(() => {
    setOrigin(window.location.origin);
    const value = new URLSearchParams(window.location.hash.slice(1)).get(
      "token",
    );
    if (initialIdentifier && value) {
      setToken(value);
      setTarget({ identifier: initialIdentifier, token: value });
    }
  }, [initialIdentifier]);
  useEffect(() => {
    if (!target) return;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetch("/api/commerce/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier: target.identifier,
        accessToken: target.token,
      }),
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = await response.json();
        if (
          !response.ok ||
          !data.order ||
          !states[data.order.status as keyof typeof states]
        )
          throw new Error(data.code || "");
        if (!controller.signal.aborted) setOrder(data.order);
      })
      .catch((failure) => {
        if (controller.signal.aborted) return;
        const code = failure instanceof Error ? failure.message : "";
        setError(
          code === "ORDER_NOT_FOUND"
            ? text(
                locale,
                "The order number and access code did not match. Check your saved link or details.",
                "رقم الطلب ورمز الوصول غير متطابقين. راجع الرابط أو التفاصيل المحفوظة.",
              )
            : code === "RATE_LIMITED"
              ? text(
                  locale,
                  "Please wait a few minutes before refreshing again.",
                  "يُرجى الانتظار بضع دقائق قبل التحديث مجدّدًا.",
                )
              : text(
                  locale,
                  "Order status could not be loaded. Keep your private link and try again shortly.",
                  "تعذّر تحميل حالة الطلب. احتفظ بالرابط الخاص وحاول مجدّدًا بعد قليل.",
                ),
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [target, refresh, locale]);
  useEffect(() => {
    if (order?.status !== "pending_payment" || refresh >= 12) return;
    const timer = setTimeout(() => setRefresh((value) => value + 1), 15000);
    return () => clearTimeout(timer);
  }, [order, refresh]);
  useEffect(() => {
    if (order) {
      try {
        observeCheckoutOrder(sessionStorage, order.id, order.status);
      } catch {
        /* Private order tracking also works without browser storage. */
      }
    }
    if (order?.status === "paid" && cart.hydrated) {
      measure("purchase", {
        transaction_id: order.id,
        value: order.totalMinor / 100,
        items: order.lines.map((l) => ({
          item_id: l.variantId,
          quantity: l.quantity,
          price: l.unitPriceMinor / 100,
        })),
      });
      cart.completeOrder(order.id, order.lines);
    }
  }, [order, cart.hydrated, cart.completeOrder]);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOrder(null);
    setRefresh(0);
    setTarget({ identifier: identifier.trim(), token: token.trim() });
  }
  const orderUrl =
    order && origin
      ? `${origin}/${locale}/orders/${order.id}#token=${encodeURIComponent(target?.token || "")}`
      : "";
  return (
    <div className={styles.tracking}>
      {!order && (
        <form className={styles.trackingForm} onSubmit={submit}>
          <p>
            {text(
              locale,
              "Use the private link you saved at checkout, or enter your order number and access code.",
              "استخدم الرابط الخاص الذي حفظته عند الطلب، أو أدخل رقم الطلب ورمز الوصول.",
            )}
          </p>
          <label className="field-label">
            {text(locale, "Order number", "رقم الطلب")}
            <input
              required
              dir="ltr"
              value={identifier}
              onChange={(event) => setIdentifier(event.target.value)}
              autoComplete="off"
              maxLength={50}
              placeholder="ASQ-100001"
            />
          </label>
          <label className="field-label">
            {text(locale, "Access code", "رمز الوصول")}
            <input
              required
              dir="ltr"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              autoComplete="off"
              maxLength={100}
            />
          </label>
          <button type="submit" className="button dark" disabled={loading}>
            {loading
              ? text(locale, "Checking…", "جارٍ التحقّق…")
              : text(locale, "Find my order", "اعثر على طلبي")}
          </button>
        </form>
      )}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      {order && (
        <>
          <p className="eyebrow">{order.orderNumber}</p>
          <h2>{localize(states[order.status], locale)}</h2>
          <section className={styles.status} role="status">
            <strong>
              {text(locale, "Order status", "حالة الطلب")}:{" "}
              {localize(states[order.status], locale)}
            </strong>
            {order.status === "paid" && (
              <p>
                {text(locale, "Preparation", "التجهيز")}:{" "}
                {localize(fulfillment[order.fulfillmentStatus], locale)}
              </p>
            )}
            {order.status === "pending_payment" && (
              <p>
                {text(
                  locale,
                  "Payment is confirmed only after the payment service verifies it. If you just paid, refresh this page shortly.",
                  "لا يُؤكّد الدفع إلا بعد تحقّق خدمة الدفع منه. إذا دفعت للتوّ، حدّث هذه الصفحة بعد قليل.",
                )}
              </p>
            )}
            {order.status === "payment_review" && (
              <p>
                {text(
                  locale,
                  "Your payment or payment session needs to be checked. Keep this order number and contact the store before attempting another payment.",
                  "تحتاج دفعتك أو جلسة الدفع إلى التحقّق. احتفظ برقم الطلب وتواصل مع المتجر قبل محاولة دفع أخرى.",
                )}
              </p>
            )}
            {order.status === "expired" && (
              <p>
                {text(
                  locale,
                  "This payment session is closed. Review current availability in your bag before creating a new order.",
                  "أُغلقت جلسة الدفع هذه. راجع التوفّر الحالي في حقيبتك قبل إنشاء طلب جديد.",
                )}
              </p>
            )}
          </section>
          <div className={styles.lines}>
            {order.lines.map((line, index) => (
              <div className={styles.line} key={index}>
                <div>
                  <strong>{localize(line.productName, locale)}</strong>
                  <p>
                    {localize(line.variantLabel, locale)} · {line.quantity}
                  </p>
                  <VariantAttributes
                    attributes={line.attributes}
                    locale={locale}
                  />
                  {line.components?.length ? (
                    <ul>
                      {line.components.map((component) => (
                        <li key={component.variantId}>
                          {component.quantity * line.quantity} ×{" "}
                          {localize(component.productName, locale)} ·{" "}
                          {localize(component.variantLabel, locale)}
                          <VariantAttributes
                            attributes={component.attributes}
                            locale={locale}
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <span>
                  {formatPrice(
                    (line.unitPriceMinor * line.quantity) / 100,
                    locale,
                  )}
                </span>
              </div>
            ))}
          </div>
          <div className="bag-summary-line">
            <span>{text(locale, "Subtotal", "المجموع الفرعي")}</span>
            <span>{formatPrice(order.subtotalMinor / 100, locale)}</span>
          </div>
          <div className="bag-summary-line">
            <span>{text(locale, "Delivery", "التوصيل")}</span>
            <span>{formatPrice(order.shippingMinor / 100, locale)}</span>
          </div>
          <div className="bag-summary-line">
            <span>
              {order.pricesIncludeTax
                ? text(locale, "VAT included", "ضريبة القيمة المضافة المشمولة")
                : text(locale, "Tax", "الضريبة")}
            </span>
            <span>{formatPrice(order.taxMinor / 100, locale)}</span>
          </div>
          <div className="summary-total">
            <strong>{text(locale, "Order total", "مجموع الطلب")}</strong>
            <strong>{formatPrice(order.totalMinor / 100, locale)}</strong>
          </div>
          {order.refundedMinor > 0 && (
            <div className="bag-summary-line">
              <span>{text(locale, "Refunded", "المبلغ المستردّ")}</span>
              <strong>{formatPrice(order.refundedMinor / 100, locale)}</strong>
            </div>
          )}
          {order.refundPendingMinor > 0 && (
            <div className="bag-summary-line">
              <span>
                {text(locale, "Refund pending", "استرداد قيد المعالجة")}
              </span>
              <strong>
                {formatPrice(order.refundPendingMinor / 100, locale)}
              </strong>
            </div>
          )}
          <div className={styles.actions}>
            {order.checkoutUrl && (
              <a
                className="button dark"
                href={order.checkoutUrl}
                referrerPolicy="no-referrer"
              >
                {text(locale, "Resume payment", "استأنف الدفع")}
              </a>
            )}
            <button
              className="button outline"
              type="button"
              disabled={loading}
              onClick={() => setRefresh((value) => value + 1)}
            >
              <RefreshCw size={16} />
              {loading
                ? text(locale, "Checking…", "جارٍ التحقّق…")
                : text(locale, "Refresh status", "حدّث الحالة")}
            </button>
            {isTerminalOrder(order.status) && (
              <Link className="button outline" href={`/${locale}/cart`}>
                {text(
                  locale,
                  "Review bag for a new order",
                  "راجع الحقيبة لطلب جديد",
                )}
              </Link>
            )}
          </div>
          {orderUrl && (
            <OrderAccess
              locale={locale}
              orderNumber={order.orderNumber}
              accessToken={target!.token}
              orderUrl={orderUrl}
            />
          )}
          <div className={styles.links}>
            <Link href={`/${locale}/contact`}>
              {text(locale, "Contact the store", "تواصل مع المتجر")}
            </Link>
            <Link href={`/${locale}/shop`}>
              {text(locale, "Continue shopping", "تابع التسوّق")}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
