"use client";
import type { SavedQuote } from "@/lib/admin/gift-quotes";
import { useState } from "react";
import type { Locale } from "@/lib/catalog";
import { plannedTotal } from "@/lib/shopping";
export function QuoteDraft({
  locale,
  requestId,
  enabled,
  saved,
}: {
  locale: Locale;
  requestId: string;
  enabled: boolean;
  saved?: SavedQuote;
}) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const reference = requestId.slice(0, 12);
  const [description, d] = useState(saved?.details.description ?? ""),
    [qty, q] = useState(saved?.details.qty ?? ""),
    [price, p] = useState(saved?.details.price ?? ""),
    [extra, x] = useState(saved?.details.extra ?? ""),
    [terms, s] = useState(saved?.details.terms ?? "");
  const [revision, setRevision] = useState(saved?.revision ?? 0),
    [stage, setStage] = useState<string>(saved?.details.stage ?? "draft"),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const [owner, setOwner] = useState(saved?.details.owner ?? "");
  const [approvalRef, setApprovalRef] = useState(
    saved?.details.approvalRef ?? "",
  );
  async function save() {
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/admin/gift-quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          revision,
          details: {
            description,
            qty,
            price,
            extra,
            terms,
            stage,
            owner,
            approvalRef,
          },
        }),
      });
      if (response.status === 409) {
        setNotice(
          t(
            "A newer revision exists. Download your draft before refreshing.",
            "يوجد إصدار أحدث. نزّل المسودة قبل تحديث الصفحة.",
          ),
        );
        return;
      }
      if (!response.ok) throw Error();
      const result = await response.json();
      setRevision(result.revision);
      setNotice(t("Revision saved.", "تم حفظ الإصدار."));
    } catch {
      setNotice(
        t(
          "Save failed. Keep this page open and retry.",
          "تعذّر الحفظ. أبقِ الصفحة مفتوحة وحاول مجدداً.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  const subtotal = plannedTotal(qty, price);
  const costs =
    extra === "0" || extra === "0.00" ? 0 : plannedTotal("1", extra);
  const money = (n: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "AED",
    }).format(n);
  const valid =
    subtotal !== null && costs !== null && description.trim() && terms.trim();
  const draft = valid
    ? [
        t("Arabian SouQ · Draft quotation", "السوق العربي · مسودة عرض سعر"),
        reference,
        description,
        qty + " × " + money(Number(price)),
        t("Other charges", "تكاليف إضافية") + " " + money(costs!),
        t("Total", "المجموع") +
          " " +
          money((Math.round(subtotal! * 100) + Math.round(costs! * 100)) / 100),
        terms,
      ].join("\n")
    : "";
  return (
    <details className="quote-draft" onChange={() => setNotice("")}>
      <summary>
        {t("Prepare quotation", "إعداد عرض سعر")}{" "}
        {revision > 0 && "#" + revision}
      </summary>
      {enabled && revision > 0 && (
        <a
          className="text-link"
          href={`/${locale}/admin/gift-enquiries/history?id=${requestId}`}
          target="_blank"
          rel="noreferrer"
        >
          {t(
            "View saved revisions in a new tab",
            "عرض الإصدارات المحفوظة في صفحة جديدة",
          )}
        </a>
      )}
      {enabled && (
        <>
          <label>
            {t("Assigned to (internal)", "المسؤول عن الطلب (داخلي)")}
            <input
              maxLength={100}
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />
          </label>
          <label>
            {t(
              "Approval record reference (internal, excluded from customer copies)",
              "مرجع الموافقة (داخلي، لا يظهر في نسخة العميل)",
            )}
            <input
              maxLength={240}
              value={approvalRef}
              onChange={(e) => setApprovalRef(e.target.value)}
            />
          </label>
        </>
      )}
      {enabled && (
        <label>
          {t("Internal status", "الحالة الداخلية")}
          <select value={stage} onChange={(e) => setStage(e.target.value)}>
            {[
              ["draft", "Draft", "مسودة"],
              ["quoted", "Quoted", "تم تقديم العرض"],
              ["accepted", "Accepted", "مقبول"],
              ["closed", "Closed", "مغلق"],
            ].map(([id, en, ar]) => (
              <option key={id} value={id}>
                {t(en, ar)}
              </option>
            ))}
          </select>
        </label>
      )}
      <p>
        {t(
          "Save or download before leaving. Status changes do not send email or reserve inventory.",
          "احفظ العرض أو نزّله قبل المغادرة. تغيير الحالة لا يرسل بريداً ولا يحجز المخزون.",
        )}
      </p>
      <label>
        {t("Items and packaging", "القطع والتغليف")}
        <textarea value={description} onChange={(e) => d(e.target.value)} />
      </label>
      <label>
        {t("Quantity", "العدد")}
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => q(e.target.value)}
        />
      </label>
      <label>
        {t("Unit price in AED", "سعر الوحدة بالدرهم")}
        <input
          type="number"
          step=".01"
          min=".01"
          value={price}
          onChange={(e) => p(e.target.value)}
        />
      </label>
      <label>
        {t(
          "Total additional charges in AED, enter 0 if none",
          "إجمالي التكاليف الإضافية بالدرهم، أدخل 0 إذا لم توجد",
        )}
        <input
          type="number"
          step=".01"
          min="0"
          value={extra}
          onChange={(e) => x(e.target.value)}
        />
      </label>
      <label>
        {t(
          "Tax treatment, delivery, approval and validity",
          "الضريبة والتوصيل والاعتماد والصلاحية",
        )}
        <textarea value={terms} onChange={(e) => s(e.target.value)} />
      </label>
      {enabled ? (
        <button
          className="button dark"
          type="button"
          disabled={!draft || busy}
          onClick={save}
        >
          {t("Save revision", "حفظ الإصدار")}
        </button>
      ) : (
        <p>
          {t(
            "Database saving unavailable. Download a local copy.",
            "الحفظ غير متاح. نزّل نسخة محلية.",
          )}
        </p>
      )}
      <p role="status">{notice}</p>
      {draft && (
        <>
          <p style={{ whiteSpace: "pre-wrap" }}>{draft}</p>
          <button
            type="button"
            className="button outline"
            onClick={() => {
              const tab = window.open("", "_blank");
              if (!tab) {
                setNotice(
                  t(
                    "Allow a print window or download the draft.",
                    "اسمح بفتح نافذة الطباعة أو نزّل المسودة.",
                  ),
                );
                return;
              }
              tab.opener = null;
              const doc = tab.document;
              doc.title = "Arabian SouQ " + reference;
              doc.documentElement.lang = locale;
              doc.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
              const sheet = doc.createElement("main");
              Object.assign(sheet.style, {
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                font: "16px/1.8 sans-serif",
                margin: "24mm auto",
                maxWidth: "160mm",
              });
              sheet.textContent = draft;
              doc.body.replaceChildren(sheet);
              tab.focus();
              tab.print();
            }}
          >
            {t(
              "Print draft or save as PDF",
              "طباعة المسودة أو حفظها بصيغة PDF",
            )}
          </button>
          <a
            className="text-link"
            download={`Arabian-Souq-${reference}.txt`}
            href={
              "data:text/plain;charset=utf-8," +
              encodeURIComponent(draft.toWellFormed())
            }
          >
            {t("Download draft", "تنزيل المسودة")}
          </a>
        </>
      )}
    </details>
  );
}
