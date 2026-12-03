"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import {
  giftPlanningMargin,
  giftReviewStages,
  type GiftReviewStage,
  type GiftReviewInput,
} from "@/lib/admin/gift-review-input";
import type { GiftReview } from "@/lib/admin/gift-review-store";

const stageNames: Record<GiftReviewStage, { en: string; ar: string }> = {
  planning: { en: "Planning", ar: "التخطيط" },
  supplier_review: { en: "Supplier verification", ar: "مراجعة المورد" },
  costing: { en: "Cost and price review", ar: "مراجعة التكاليف والأسعار" },
  signoff_pending: {
    en: "Awaiting final signoff (not approved)",
    ar: "بانتظار الاعتماد النهائي (غير معتمد)",
  },
};

export function moneyText(value: string | number | null): string {
  if (value === null) return "";
  const n = Number(value);
  return Number.isSafeInteger(n) && n >= 0 ? (n / 100).toFixed(2) : "";
}
export function moneyMinor(input: string): number | null {
  const value = input.trim();
  if (!value) return null;
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(value))
    throw Error("Enter an AED amount with up to two decimal places.");
  const [whole, fraction = ""] = value.split(".");
  const minor = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(minor) || minor > 100_000_000)
    throw Error("Amount is outside the permitted range.");
  return minor;
}

export function GiftReviewEditor({
  slug,
  locale,
  initial,
}: {
  slug: string;
  locale: Locale;
  initial?: GiftReview;
}) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const [revision, setRevision] = useState(initial?.revision ?? 0);
  const [sourceChanged, setSourceChanged] = useState(
    Boolean(initial?.sourceChanged),
  );
  const [stage, setStage] = useState<GiftReviewStage>(
    initial?.stage ?? "planning",
  );
  const [componentCost, setComponentCost] = useState(
    moneyText(initial?.componentCostMinor ?? null),
  );
  const [packagingCost, setPackagingCost] = useState(
    moneyText(initial?.packagingCostMinor ?? null),
  );
  const [laborCost, setLaborCost] = useState(
    moneyText(initial?.laborCostMinor ?? null),
  );
  const [proposedPrice, setProposedPrice] = useState(
    moneyText(initial?.proposedPriceMinor ?? null),
  );
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  let margin: ReturnType<typeof giftPlanningMargin> = null;
  try {
    margin = giftPlanningMargin({
      componentCostMinor: moneyMinor(componentCost),
      packagingCostMinor: moneyMinor(packagingCost),
      laborCostMinor: moneyMinor(laborCost),
      proposedPriceMinor: moneyMinor(proposedPrice),
    });
  } catch {
    margin = null;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const form = new FormData(event.currentTarget);
      const read = (key: string) => String(form.get(key) ?? "");
      const days = read("leadTimeDays").trim();
      if (days && !/^\d{1,3}$/.test(days))
        throw Error(
          t(
            "Lead time must be a whole number of days.",
            "يجب كتابة مدة التجهيز بعدد صحيح من الأيام.",
          ),
        );
      const payload: GiftReviewInput = {
        slug,
        expectedRevision: revision,
        stage,
        packagingPlan: { en: read("packagingEn"), ar: read("packagingAr") },
        ownerNotes: { en: read("notesEn"), ar: read("notesAr") },
        componentCostMinor: moneyMinor(componentCost),
        packagingCostMinor: moneyMinor(packagingCost),
        laborCostMinor: moneyMinor(laborCost),
        proposedPriceMinor: moneyMinor(proposedPrice),
        leadTimeDays: days ? Number(days) : null,
      };
      const response = await fetch("/api/admin/gifts/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok)
        throw Error(
          response.status === 409
            ? t(
                "This review changed elsewhere. Reload before saving.",
                "تغيّرت المراجعة من جهة أخرى. أعد تحميل الصفحة قبل الحفظ.",
              )
            : body.error ||
                t("Unable to save merchant review.", "تعذّر حفظ مراجعة التاجر."),
        );
      setRevision(body.review.revision);
      setSourceChanged(false);
      setNotice(
        t(
          "Saved privately. No product, inventory, checkout or public price was changed.",
          "حُفظت المراجعة بشكل خاص. لم يتغير المنتج أو المخزون أو الدفع أو سعر البيع.",
        ),
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : t("Unable to save.", "تعذّر الحفظ."),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <details>
      <summary>
        {t("Merchant review & cost scenario", "مراجعة التاجر وتقدير التكاليف")}
      </summary>
      <form
        onSubmit={submit}
        style={{ display: "grid", gap: 12, marginTop: 12, minWidth: 240 }}
      >
        {sourceChanged && (
          <p role="status">
            {t(
              "Product or variant details changed after this review. Recheck the exact components and save a fresh review before signoff.",
              "تغيّرت بيانات المنتج أو خياراته بعد المراجعة. تحقّق من المكونات واحفظ مراجعة جديدة قبل الاعتماد.",
            )}
          </p>
        )}
        <p className="preview-note">
          {t(
            "Private planning only. These numbers never update the selling price, component stock or checkout. Do not use unverified catalogue reference prices as real costs.",
            "للتحضير الداخلي فقط. هذه القيم لا تغيّر سعر البيع أو المخزون أو الدفع. لا تستخدم أسعار الكتالوج التجريبية كتلكفة حقيقية.",
          )}
        </p>
        <label className="field-label">
          {t("Review stage", "مرحلة المراجعة")}
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as GiftReviewStage)}
          >
            {giftReviewStages.map((value) => (
              <option key={value} value={value}>
                {stageNames[value][locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="field-label">
          {t(
            "Box / packaging specification (English)",
            "مواصفات الصندوق والتغليف (الإنجليزية)",
          )}
          <textarea
            name="packagingEn"
            rows={2}
            maxLength={1200}
            defaultValue={initial?.packagingPlan.en ?? ""}
          />
        </label>
        <label className="field-label">
          {t(
            "Box / packaging specification (Arabic)",
            "مواصفات الصندوق والتغليف (العربية)",
          )}
          <textarea
            name="packagingAr"
            rows={2}
            maxLength={1200}
            defaultValue={initial?.packagingPlan.ar ?? ""}
            dir="auto"
          />
        </label>
        <label className="field-label">
          {t(
            "Merchant review notes (English)",
            "ملاحظات المراجعة (الإنجليزية)",
          )}
          <textarea
            name="notesEn"
            rows={2}
            maxLength={2500}
            defaultValue={initial?.ownerNotes.en ?? ""}
          />
        </label>
        <label className="field-label">
          {t("Merchant review notes (Arabic)", "ملاحظات المراجعة (العربية)")}
          <textarea
            name="notesAr"
            rows={2}
            maxLength={2500}
            defaultValue={initial?.ownerNotes.ar ?? ""}
            dir="auto"
          />
        </label>
        {(
          [
            [
              "componentCost",
              t(
                "Estimated complete component cost (AED)",
                "التكلفة التقديرية للمكونات (درهم)",
              ),
              componentCost,
              setComponentCost,
            ],
            [
              "packagingCost",
              t(
                "Estimated packaging cost (AED)",
                "التكلفة التقديرية للتغليف (درهم)",
              ),
              packagingCost,
              setPackagingCost,
            ],
            [
              "laborCost",
              t(
                "Estimated assembly labour (AED)",
                "التكلفة التقديرية للتجميع (درهم)",
              ),
              laborCost,
              setLaborCost,
            ],
            [
              "proposedPrice",
              t(
                "Proposed selling price (AED, NOT LIVE)",
                "سعر البيع المقترح (درهم، غير منشور)",
              ),
              proposedPrice,
              setProposedPrice,
            ],
          ] as const
        ).map(([key, label, value, update]) => (
          <label className="field-label" key={key}>
            {label}
            <input
              inputMode="decimal"
              type="text"
              value={value}
              onChange={(e) => update(e.target.value)}
              placeholder="0.00"
              maxLength={11}
              autoComplete="off"
            />
          </label>
        ))}
        <label className="field-label">
          {t(
            "Estimated preparation lead time (days)",
            "المدة التقديرية للتجهيز (أيام)",
          )}
          <input
            name="leadTimeDays"
            type="number"
            min="0"
            max="120"
            step="1"
            defaultValue={initial?.leadTimeDays ?? ""}
            autoComplete="off"
          />
        </label>
        {margin && (
          <p>
            {t(
              "Planning gross profit (excluding tax, delivery and fees):",
              "الربح الإجمالي المقترح (باستثناء الضريبة والتوصيل والرسوم):",
            )}{" "}
            {new Intl.NumberFormat(locale, {
              style: "currency",
              currency: "AED",
            }).format(margin.profitMinor / 100)}
            {" · "}
            {margin.marginPct.toFixed(1)}%
          </p>
        )}
        {stage === "signoff_pending" && (
          <p className="preview-note">
            {t(
              "This stage requires costs, proposed price, packaging notes in both languages and lead time. It does NOT approve real stock or open sales.",
              "تتطلب هذه المرحلة التكاليف والسعر المقترح وتفاصيل التغليف باللغتين ومدة التجهيز. لا تعني اعتماد المخزون أو فتح البيع.",
            )}
          </p>
        )}
        <button className="button dark small" type="submit" disabled={busy}>
          {busy
            ? t("Saving…", "جارٍ الحفظ…")
            : t("Save private review", "حفظ المراجعة الخاصة")}
        </button>
        {error && <p role="alert">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        <small>
          {t("Review revision:", "نسخة المراجعة:")} {revision}
        </small>
      </form>
    </details>
  );
}
