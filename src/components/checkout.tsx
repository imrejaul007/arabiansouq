"use client";
import { bagContact } from "@/lib/bag-contact";
import { measure } from "./measurement";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { useCart } from "./cart-provider";
import { OrderAccess } from "./order-access";
import { formatPrice, localize, type Locale } from "@/lib/catalog";
import type {
  CheckoutInput,
  CheckoutQuote,
  CheckoutResult,
} from "@/lib/commerce/types";
import { text } from "@/lib/site";
import {
  beginCheckoutAttempt,
  isTerminalOrder,
  readCheckoutAttempt,
  recordCheckoutOrder,
  releaseRejectedCheckoutAttempt,
  saveCheckoutAttempt,
  type CheckoutAttempt,
} from "@/lib/checkout-attempt";
import { validatedCheckoutResult } from "@/lib/checkout-session";
import styles from "./checkout.module.css";

type FormFields = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  giftNote: string;
};
const initialForm: FormFields = {
  name: "",
  email: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "",
  giftNote: "",
};
export function commerceMessage(code: string, locale: Locale) {
  if (code === "PAYMENT_REJECTED")
    return text(
      locale,
      "Payment could not be started and this attempt was cancelled. Review the total to create a new order.",
      "تعذّر بدء الدفع وأُلغيت هذه المحاولة. راجع المجموع لإنشاء طلب جديد.",
    );
  if (code === "CART_CHANGED")
    return text(
      locale,
      "Prices or availability changed. Refresh your bag and review a new total before ordering.",
      "تغيّرت الأسعار أو التوفّر. حدّث حقيبتك وراجع المجموع الجديد قبل الطلب.",
    );
  if (code === "SHIPPING_UNAVAILABLE")
    return text(
      locale,
      "Delivery is not available to this destination. Choose a listed destination.",
      "التوصيل غير متاح إلى هذه الوجهة. اختر إحدى الوجهات المدرجة.",
    );
  if (code === "RATE_LIMITED")
    return text(
      locale,
      "Too many attempts. Your selection is saved; please wait before retrying.",
      "محاولات كثيرة. اختياراتك محفوظة؛ يُرجى الانتظار قبل المحاولة مجدّدًا.",
    );
  if (code === "INVALID_INPUT")
    return text(
      locale,
      "Please check your details and selection, then try again.",
      "يُرجى مراجعة بياناتك واختياراتك ثم المحاولة مجدّدًا.",
    );
  if (code === "IDEMPOTENCY_CONFLICT")
    return text(
      locale,
      "This order attempt has different details. Refresh the page and review your selection.",
      "تختلف بيانات محاولة الطلب هذه. حدّث الصفحة وراجع اختياراتك.",
    );
  return text(
    locale,
    "Checkout could not be completed. Your bag is saved. Retry with the same details to safely resume this attempt.",
    "تعذّر إكمال الدفع. حقيبتك محفوظة. أعد المحاولة بالبيانات نفسها لاستئناف هذه المحاولة بأمان.",
  );
}
export function QuoteSummary({
  quote,
  locale,
}: {
  quote: CheckoutQuote;
  locale: Locale;
}) {
  return (
    <>
      <div className={styles.lines}>
        {quote.lines.map((line) => (
          <div key={line.variantId} className={styles.line}>
            <div>
              <strong>{localize(line.productName, locale)}</strong>
              <p>
                {localize(line.variantLabel, locale)} · {line.quantity}
              </p>
            </div>
            <span>
              {formatPrice((line.unitPriceMinor * line.quantity) / 100, locale)}
            </span>
          </div>
        ))}
      </div>
      <div className="bag-summary-line">
        <span>{text(locale, "Subtotal", "المجموع الفرعي")}</span>
        <span>{formatPrice(quote.subtotalMinor / 100, locale)}</span>
      </div>
      <div className="bag-summary-line">
        <span>{text(locale, "Delivery", "التوصيل")}</span>
        <span>{formatPrice(quote.shippingMinor / 100, locale)}</span>
      </div>
      <div className="bag-summary-line">
        <span>
          {quote.pricesIncludeTax
            ? text(locale, "VAT included", "ضريبة القيمة المضافة المشمولة")
            : text(locale, "Tax", "الضريبة")}
        </span>
        <span>{formatPrice(quote.taxMinor / 100, locale)}</span>
      </div>
      <div className="summary-total">
        <strong>{text(locale, "Total", "المجموع")}</strong>
        <strong>{formatPrice(quote.totalMinor / 100, locale)}</strong>
      </div>
    </>
  );
}
export function Checkout({
  locale,
  enabled,
  countries,
  orderOrigin,
}: {
  locale: Locale;
  enabled: boolean;
  countries: string[];
  orderOrigin: string;
}) {
  const cart = useCart();
  const [fields, setFields] = useState<FormFields>(initialForm);
  const [priced, setPriced] = useState<{
    quote: CheckoutQuote;
    quoteToken: string;
    key: string;
  } | null>(null);
  const [loading, setLoading] = useState(false),
    [error, setError] = useState("");
  const [created, setCreated] = useState<CheckoutResult | null>(null);
  const attempted = useRef<CheckoutAttempt | null>(null);
  const [unresolved, setUnresolved] = useState(true);
  useEffect(() => {
    try {
      const saved = readCheckoutAttempt(sessionStorage);
      setUnresolved(Boolean(saved && !isTerminalOrder(saved.status)));
    } catch {
      setUnresolved(false);
    }
  }, []);
  const lines = cart.items
    .map((item) => ({
      variantId: item.commerceVariantId || "",
      quantity: item.quantity,
    }))
    .sort((a, b) => a.variantId.localeCompare(b.variantId));
  const selectionKey = JSON.stringify({
    lines,
    country: fields.country,
    locale,
  });
  const quote = priced?.key === selectionKey ? priced : null;
  const validBag =
    cart.items.length > 0 &&
    !cart.limitError &&
    !cart.refreshing &&
    !cart.refreshError &&
    cart.items.every(
      (item) =>
        !item.sample && item.available === true && item.commerceVariantId,
    );
  const displayNames = new Intl.DisplayNames([locale], { type: "region" });
  function change(key: keyof FormFields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setError("");
  }
  async function attemptKey(input: unknown) {
    const bytes = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(JSON.stringify(input)),
    );
    const fingerprint = Array.from(new Uint8Array(bytes), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    let previous = attempted.current;
    try {
      const saved = readCheckoutAttempt(sessionStorage);
      if (
        saved &&
        (!previous ||
          saved.key === previous.key ||
          saved.fingerprint === fingerprint)
      )
        previous = saved;
    } catch {
      /* Optional browser persistence. */
    }
    const value = beginCheckoutAttempt(fingerprint, previous, () =>
      crypto.randomUUID(),
    );
    attempted.current = value;
    try {
      saveCheckoutAttempt(sessionStorage, value);
    } catch {
      /* The current attempt still persists in memory. */
    }
    return value.key;
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !enabled || !validBag || created) return;
    setLoading(true);
    setError("");
    let submittedKey: string | null = null;
    try {
      if (!quote) {
        const response = await fetch("/api/commerce/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lines, locale, country: fields.country }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.code || "");
        if (
          !data.quote ||
          typeof data.quoteToken !== "string" ||
          !Number.isSafeInteger(data.quote.totalMinor)
        )
          throw new Error();
        setPriced({
          quote: data.quote,
          quoteToken: data.quoteToken,
          key: selectionKey,
        });
        return;
      }
      const details = {
        lines,
        locale,
        customer: {
          name: fields.name.trim(),
          email: fields.email.trim().toLowerCase(),
          ...(fields.phone.trim() ? { phone: fields.phone.trim() } : {}),
        },
        shippingAddress: {
          line1: fields.line1.trim(),
          city: fields.city.trim(),
          country: fields.country,
          ...(fields.line2.trim() ? { line2: fields.line2.trim() } : {}),
          ...(fields.region.trim() ? { region: fields.region.trim() } : {}),
          ...(fields.postalCode.trim()
            ? { postalCode: fields.postalCode.trim() }
            : {}),
        },
        ...(fields.giftNote.trim() ? { giftNote: fields.giftNote.trim() } : {}),
      };
      const input: CheckoutInput = {
        ...details,
        quoteToken: quote.quoteToken,
        idempotencyKey: await attemptKey(details),
      };
      setUnresolved(true);
      submittedKey = input.idempotencyKey;
      const response = await fetch("/api/commerce/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.code || "");
      const data = validatedCheckoutResult(
        payload,
        locale,
        window.location.origin,
        orderOrigin,
      );
      if (attempted.current?.key === submittedKey) {
        attempted.current = recordCheckoutOrder(
          attempted.current,
          data.orderId,
          data.status,
        );
        try {
          saveCheckoutAttempt(sessionStorage, attempted.current);
        } catch {
          /* Keep the verified outcome in memory when browser storage is disabled. */
        }
      }
      measure("order_created");
      cart.rememberOrder(data.orderId);
      setCreated(data);
    } catch (failure) {
      const code = failure instanceof Error ? failure.message : "";
      setError(commerceMessage(code, locale));
      if (code === "PAYMENT_REJECTED" && submittedKey) {
        try {
          releaseRejectedCheckoutAttempt(sessionStorage, submittedKey);
        } catch {
          // Also release the matching in-memory attempt below.
        }
        if (attempted.current?.key === submittedKey) attempted.current = null;
        setUnresolved(false);
        setPriced(null);
      }
      if (code === "CART_CHANGED") {
        setPriced(null);
        cart.refreshItems();
      }
    } finally {
      setLoading(false);
    }
  }
  if (!cart.hydrated)
    return (
      <p role="status">
        {text(locale, "Opening checkout…", "جارٍ فتح صفحة الدفع…")}
      </p>
    );
  const draft = bagContact(cart.items, locale, fields.country);
  const contact = draft && !loading && !created && !unresolved && (
    <div className={styles.contact}>
      <p>
        {text(
          locale,
          "Review your list in WhatsApp. Send it to request confirmation of stock and delivery. No order is placed here.",
          "راجع القائمة في واتساب وأرسلها لتأكيد التوفر والتوصيل. لا يتم تسجيل طلب هنا.",
        )}
      </p>
      {draft.copy && (
        <label>
          {text(
            locale,
            "Copy your list and paste it in WhatsApp",
            "انسخ القائمة والصقها في واتساب",
          )}
          <textarea
            readOnly
            rows={5}
            onFocus={(e) => e.currentTarget.select()}
            value={draft.message}
          />
        </label>
      )}
      <a
        className="text-link"
        href={draft.url}
        target="_blank"
        rel="noopener noreferrer"
        data-track="checkout WhatsApp"
      >
        {text(locale, "Review bag in WhatsApp", "مراجعة الحقيبة في واتساب")}
      </a>
    </div>
  );
  if (!enabled)
    return (
      <div className="empty-state">
        <LockKeyhole size={34} />
        <h2>
          {text(
            locale,
            "Checkout is not available yet.",
            "الشراء غير متاح بعد.",
          )}
        </h2>
        <p>
          {text(
            locale,
            "Your selection is saved. Orders open when products, payments and delivery details are ready.",
            "اختياراتك محفوظة. يتاح الطلب عندما تكتمل جاهزية المنتجات والدفع وتفاصيل التوصيل.",
          )}
        </p>
        {contact}
        <Link className="button dark" href={`/${locale}/cart`}>
          {text(locale, "Return to your bag", "عُد إلى حقيبتك")}
        </Link>
      </div>
    );
  if (created)
    return (
      <div className={styles.created}>
        <p className="eyebrow">
          {created.status === "pending_payment"
            ? text(
                locale,
                "ORDER CREATED · PAYMENT PENDING",
                "تمّ إنشاء الطلب · بانتظار الدفع",
              )
            : text(locale, "YOUR ORDER", "طلبك")}
        </p>
        <h2>{created.orderNumber}</h2>
        {isTerminalOrder(created.status) && (
          <p className="bag-status" role="status">
            {created.status === "paid"
              ? text(
                  locale,
                  "This order is already paid. Start a new order only if you want to purchase your current selection again.",
                  "هذا الطلب مدفوع بالفعل. ابدأ طلبًا جديدًا فقط إذا أردت شراء اختياراتك الحالية مرة أخرى.",
                )
              : text(
                  locale,
                  "This order is closed. Review your current selection and total to start a new order.",
                  "أُغلق هذا الطلب. راجع اختياراتك الحالية والمجموع لبدء طلب جديد.",
                )}
          </p>
        )}
        <OrderAccess
          locale={locale}
          orderNumber={created.orderNumber}
          accessToken={created.accessToken}
          orderUrl={created.orderUrl}
        />
        <a
          className="button dark"
          href={created.checkoutUrl}
          referrerPolicy="no-referrer"
        >
          <LockKeyhole size={16} />
          {created.status === "pending_payment"
            ? text(locale, "Continue to secure payment", "تابع إلى الدفع الآمن")
            : text(locale, "View order status", "عرض حالة الطلب")}
        </a>
        <a className="text-link" href={created.orderUrl}>
          {text(locale, "View order status", "عرض حالة الطلب")}
        </a>
        {isTerminalOrder(created.status) && (
          <button
            className="button outline"
            type="button"
            onClick={() => {
              setCreated(null);
              setPriced(null);
              cart.refreshItems();
            }}
          >
            {text(locale, "Start a new order", "ابدأ طلبًا جديدًا")}
          </button>
        )}
      </div>
    );
  if (!validBag)
    return (
      <div className="empty-state">
        <h2>{text(locale, "Review your bag first.", "راجع حقيبتك أولًا.")}</h2>
        <p>
          {text(
            locale,
            "Only available, confirmed products can be ordered. Refresh your selection or remove unavailable pieces.",
            "يمكن طلب المنتجات المتوفّرة والمؤكّدة فقط. حدّث اختياراتك أو أزل القطع غير المتوفّرة.",
          )}
        </p>
        <Link className="button dark" href={`/${locale}/cart`}>
          {text(locale, "Review bag", "راجع الحقيبة")}
        </Link>
      </div>
    );
  const input = (
    key: keyof FormFields,
    label: string,
    autoComplete: string,
    required = false,
    type = "text",
    maxLength = 200,
  ) => (
    <label className="field-label">
      {label}
      <input
        name={key}
        value={fields[key]}
        onChange={(event) => change(key, event.target.value)}
        autoComplete={autoComplete}
        required={required}
        type={type}
        maxLength={maxLength}
      />
    </label>
  );
  return (
    <form onSubmit={submit} className={styles.layout}>
      <fieldset className={styles.form} disabled={loading}>
        <legend>
          {text(locale, "Your contact details", "بيانات التواصل")}
        </legend>
        {input(
          "name",
          text(locale, "Full name", "الاسم الكامل"),
          "name",
          true,
          "text",
          150,
        )}
        <div className={styles.twoColumns}>
          {input(
            "email",
            text(locale, "Email", "البريد الإلكتروني"),
            "email",
            true,
            "email",
            254,
          )}
          {input(
            "phone",
            text(locale, "Phone (optional)", "رقم الهاتف (اختياري)"),
            "tel",
            false,
            "tel",
            40,
          )}
        </div>
        <h2>{text(locale, "Delivery address", "عنوان التوصيل")}</h2>
        <label className="field-label">
          {text(locale, "Country or region", "الدولة أو المنطقة")}
          <select
            name="country"
            required
            autoComplete="country"
            value={fields.country}
            onChange={(event) => change("country", event.target.value)}
          >
            <option value="">
              {text(locale, "Choose a destination", "اختر وجهة")}
            </option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {displayNames.of(country) || country}
              </option>
            ))}
          </select>
        </label>
        {input(
          "line1",
          text(locale, "Street address", "عنوان الشارع"),
          "address-line1",
          true,
        )}
        {input(
          "line2",
          text(
            locale,
            "Apartment, building or unit (optional)",
            "الشقة أو المبنى أو الوحدة (اختياري)",
          ),
          "address-line2",
        )}
        <div className={styles.twoColumns}>
          {input(
            "city",
            text(locale, "City", "المدينة"),
            "address-level2",
            true,
            "text",
            120,
          )}
          {input(
            "region",
            text(
              locale,
              "State, province or emirate (optional)",
              "الولاية أو المحافظة أو الإمارة (اختياري)",
            ),
            "address-level1",
            false,
            "text",
            120,
          )}
        </div>
        {input(
          "postalCode",
          text(locale, "Postal code (if used)", "الرمز البريدي (إن وجد)"),
          "postal-code",
          false,
          "text",
          30,
        )}
        <label className="field-label">
          {text(locale, "Gift note (optional)", "رسالة هدية (اختياري)")}
          <textarea
            name="giftNote"
            value={fields.giftNote}
            onChange={(event) => change("giftNote", event.target.value)}
            maxLength={500}
            rows={3}
          />
        </label>
      </fieldset>
      <aside className={styles.summary}>
        <p className="eyebrow">{text(locale, "YOUR ORDER", "طلبك")}</p>
        <h2>{text(locale, "Review every detail.", "راجع كلّ التفاصيل.")}</h2>
        {quote ? (
          <QuoteSummary quote={quote.quote} locale={locale} />
        ) : (
          <>
            <div className={styles.lines}>
              {cart.items.map((item) => (
                <div className={styles.line} key={item.key}>
                  <div>
                    {localize(item.name, locale)}
                    <p>
                      {localize(item.variantLabel, locale)} · {item.quantity}
                    </p>
                  </div>
                  <span>{formatPrice(item.price * item.quantity, locale)}</span>
                </div>
              ))}
            </div>
            <p className="bag-status">
              {text(
                locale,
                "Choose your destination to review the final delivery, tax and order total.",
                "اختر وجهتك لمراجعة رسوم التوصيل والضريبة والمجموع النهائي للطلب.",
              )}
            </p>
          </>
        )}
        {quote && (
          <label className={styles.consent}>
            <input type="checkbox" required />
            <span>
              {text(locale, "I have reviewed the ", "راجعت ")}
              <Link
                href={`/${locale}/terms`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {text(locale, "terms", "الشروط")}
              </Link>
              {text(locale, " and ", " و")}
              <Link
                href={`/${locale}/privacy`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {text(locale, "privacy policy", "سياسة الخصوصية")}
              </Link>
              .
            </span>
          </label>
        )}
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        <button className="button dark" disabled={loading} type="submit">
          <LockKeyhole size={16} />
          {loading
            ? text(locale, "Please wait…", "يرجى الانتظار…")
            : quote
              ? text(locale, "Create order & continue", "أنشئ الطلب وتابع")
              : text(locale, "Review final total", "راجع المجموع النهائي")}
          <ArrowRight size={16} />
        </button>
        <p className="bag-status">
          {text(
            locale,
            "Payment is completed on a secure payment page after you review and save your order link.",
            "تُكمل الدفع في صفحة دفع آمنة بعد مراجعة طلبك وحفظ رابطه.",
          )}
        </p>
        {contact}
        <div className={styles.links}>
          <Link href={`/${locale}/delivery`}>
            {text(locale, "Delivery details", "تفاصيل التوصيل")}
          </Link>
          <Link href={`/${locale}/returns`}>
            {text(locale, "Returns", "الإرجاع")}
          </Link>
          <Link href={`/${locale}/cart`}>
            {text(locale, "Edit your bag", "عدّل حقيبتك")}
          </Link>
        </div>
      </aside>
    </form>
  );
}
