"use client";
import { useRef, useState } from "react";
import type { BagItem } from "@/lib/bag-state";
import { localize, type Locale } from "@/lib/catalog";
import { productVariantPath } from "@/lib/product-presentation";
export function BagRequest({
  items,
  locale,
  phone,
  disabled,
}: {
  items: BagItem[];
  locale: Locale;
  phone?: string;
  disabled: boolean;
}) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [ref, setRef] = useState("");
  const attempt = useRef({ key: "", id: "" });
  const total = items.reduce(
    (n, i) => n + Math.round(i.price * 100) * i.quantity,
    0,
  );
  const summary = items
    .map(
      (i) =>
        i.quantity +
        " × " +
        localize(i.name, locale) +
        " — " +
        localize(i.variantLabel, locale) +
        " · AED " +
        i.price.toFixed(2),
    )
    .join("\n");
  const chat = [
    t(
      "I'd like to order. Please confirm stock, delivery and total.",
      "أرغب في الطلب. يرجى تأكيد التوفر والتوصيل والإجمالي.",
    ),
    summary,
    t("Estimated subtotal", "المجموع التقديري") +
      " AED " +
      (total / 100).toFixed(2),
    t("Delivery city", "مدينة التوصيل") + " …",
  ].join("\n");
  const url =
    phone && /^\+[1-9]\d{7,14}$/.test(phone)
      ? "https://wa.me/" + phone.slice(1) + "?text="
      : undefined;
  const follow = ref
    ? t("Please follow up on request ", "يرجى متابعة الطلب ") + ref
    : chat +
      (items.length === 1
        ? "\nhttps://www.arabiansouq.online" +
          productVariantPath(items[0], items[0].variantId, locale)
        : "");
  return (
    <section className="bag-request">
      {ref ? (
        <p role="status">
          {t(
            "Request received. Keep this reference. We’ll confirm availability, delivery and payment before processing. No payment was taken.",
            "تم استلام طلبك. احتفظ بالمرجع. سنؤكد التوفر والتوصيل والدفع قبل التنفيذ. لم يتم تحصيل أي دفعة.",
          )}{" "}
          <strong dir="ltr">{ref}</strong>
        </p>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (disabled || busy) return;
            const data = Object.fromEntries(new FormData(e.currentTarget));
            data.phone = String(data.phone).replace(/[ ()-]/g, "");
            const body = {
              ...data,
              locale,
              lines: items.map((i) => ({
                variantId: i.variantId,
                priceMinor: Math.round(i.price * 100),
                quantity: i.quantity,
              })),
            };
            setBusy(true);
            setError("");
            try {
              const key = JSON.stringify(body);
              if (attempt.current.key !== key)
                attempt.current = { key, id: crypto.randomUUID() };
              const requestId = attempt.current.id;
              const response = await fetch("/api/commerce/requests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...body, requestId }),
              });
              const result = await response.json();
              if (response.ok && result.reference === requestId)
                setRef(requestId);
              else if (result.code === "CART_CHANGED")
                setError(
                  t(
                    "Price or availability changed. Refresh your bag and review the quantities.",
                    "تغيّر السعر أو التوفر. حدّث الحقيبة وراجع الكميات.",
                  ),
                );
              else if (response.status === 429)
                setError(
                  t(
                    "Please wait a few minutes before retrying.",
                    "يرجى الانتظار بضع دقائق قبل إعادة المحاولة.",
                  ),
                );
              else if (response.status === 413)
                setError(
                  t(
                    "Split this selection into smaller requests.",
                    "قسّم الاختيارات إلى طلبات أصغر.",
                  ),
                );
              else throw Error();
            } catch {
              setError(
                t(
                  "Could not confirm receipt. Retry with the same details or contact us on WhatsApp.",
                  "تعذّر تأكيد الاستلام. أعد المحاولة بنفس التفاصيل أو تواصل معنا عبر واتساب.",
                ),
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          <p>
            {t(
              "Send your order for confirmation. We’ll contact you about availability, delivery, tax and the final price. No payment or reservation yet.",
              "أرسل طلبك للتأكيد. سنتواصل معك لتأكيد التوفر والتوصيل والضريبة والسعر النهائي. لا دفع أو حجز الآن.",
            )}
          </p>
          <label>
            {t("Full name", "الاسم الكامل")}
            <input name="name" autoComplete="name" maxLength={80} required />
          </label>
          <label>
            {t("Email", "البريد الإلكتروني")}
            <input
              name="email"
              autoComplete="email"
              type="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            {t("Phone with country code", "الهاتف مع رمز الدولة")}
            <input
              name="phone"
              dir="ltr"
              autoComplete="tel"
              type="tel"
              pattern="[+]?[0-9 ]{7,22}"
              placeholder="+971501234567"
              required
            />
          </label>
          <label>
            {t("Delivery city and country", "مدينة ودولة التوصيل")}
            <input name="city" maxLength={80} required />
          </label>
          {error && <p role="alert">{error}</p>}
          <button
            type="submit"
            className="button dark"
            disabled={disabled || busy}
          >
            {busy
              ? t("Sending…", "جارٍ الإرسال…")
              : t("Submit order request", "إرسال طلب الشراء")}
          </button>
        </form>
      )}
      {url && !disabled && (
        <a
          className="button"
          style={{ background: "#12634e", color: "white" }}
          target="_blank"
          rel="noopener noreferrer"
          data-track="bag WhatsApp"
          href={url + encodeURIComponent(follow)}
        >
          {ref
            ? t("Follow up on WhatsApp", "متابعة عبر واتساب")
            : t("Order via WhatsApp", "اطلب عبر واتساب")}
        </a>
      )}
    </section>
  );
}
