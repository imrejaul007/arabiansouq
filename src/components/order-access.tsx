"use client";
import { useState } from "react";
import { Download, Copy } from "lucide-react";
import type { Locale } from "@/lib/catalog";
import { text } from "@/lib/site";
import styles from "./checkout.module.css";
export function OrderAccess({
  locale,
  orderNumber,
  accessToken,
  orderUrl,
}: {
  locale: Locale;
  orderNumber: string;
  accessToken: string;
  orderUrl: string;
}) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(orderUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  function download() {
    const body = [
      "Arabian SouQ",
      orderNumber,
      "",
      text(
        locale,
        "Private order link — keep this for tracking:",
        "رابط طلبك الخاص — احتفظ به للمتابعة:",
      ),
      orderUrl,
      "",
      text(locale, "Access code:", "رمز الوصول:"),
      accessToken,
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([body], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "arabian-souq-" + orderNumber + ".txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section className={styles.access} aria-labelledby="save-order-heading">
      <h3 id="save-order-heading">
        {text(locale, "Save your private order link", "احتفظ برابط طلبك الخاص")}
      </h3>
      <p>
        {text(
          locale,
          "Keep this link or download the order details before continuing. Anyone with the link can view the order summary. An email confirmation is not currently sent.",
          "احتفظ بهذا الرابط أو حمّل تفاصيل الطلب قبل المتابعة. يمكن لأي شخص لديه الرابط الاطّلاع على ملخّص الطلب. لا تُرسل رسالة تأكيد بالبريد الإلكتروني حاليًا.",
        )}
      </p>
      <label className="field-label">
        {text(locale, "Private tracking link", "رابط المتابعة الخاص")}
        <input
          dir="ltr"
          readOnly
          value={orderUrl}
          onFocus={(event) => event.target.select()}
        />
      </label>
      <label className="field-label">
        {text(locale, "Access code", "رمز الوصول")}
        <input
          dir="ltr"
          readOnly
          value={accessToken}
          onFocus={(event) => event.target.select()}
        />
      </label>
      <div className={styles.actions}>
        <button type="button" className="button outline" onClick={copy}>
          <Copy size={15} />
          {copied
            ? text(locale, "Copied", "تمّ النسخ")
            : text(locale, "Copy link", "انسخ الرابط")}
        </button>
        <button type="button" className="button outline" onClick={download}>
          <Download size={15} />
          {text(locale, "Save details", "احفظ التفاصيل")}
        </button>
      </div>
    </section>
  );
}
