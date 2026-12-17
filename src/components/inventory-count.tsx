"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import type { StockRow } from "@/lib/admin/inventory";
import { formatPrice, type Locale } from "@/lib/catalog";
import { safeCsvCell } from "@/lib/admin/gift-review-csv";
import styles from "./inventory-count.module.css";
export function InventoryCount({
  rows,
  locale,
}: {
  rows: StockRow[];
  locale: Locale;
}) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const [filter, setFilter] = useState("count");
  const [query, setQuery] = useState("");
  const [reference, setReference] = useState("");
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const edit = (r: StockRow) =>
    r.sample ? isListed(r) : !r.derived && r.active;
  const isListed = (r: StockRow) =>
    r.status === "ACTIVE" &&
    r.brandActive &&
    r.active &&
    r.individual &&
    r.price > 0 &&
    (!r.sample || r.listed);
  const changes = rows.filter((r) => edit(r) && draft[r.id]);
  const invalid = (r: StockRow) =>
    !/^\d{1,7}$/.test(draft[r.id]) ||
    +draft[r.id] > 1000000 ||
    +draft[r.id] < r.reserved;
  const filters: [string, string, (r: StockRow) => boolean][] = [
    ["count", t("Physical stock", "المخزون الفعلي"), edit],
    ["listed", t("Shop options", "خيارات المتجر"), isListed],
    [
      "sample",
      t("Enquiries only", "للاستفسار فقط"),
      (r) => r.sample && isListed(r),
    ],
    [
      "photo",
      t("Needs photo review", "مراجعة الصور"),
      (r) => isListed(r) && (r.sample || !r.photo),
    ],
    ["sets", t("Component sets", "الأطقم"), (r) => r.derived],
    ["all", t("All records", "كل السجلات"), () => true],
    [
      "review",
      t("Review counts", "مراجعة الجرد"),
      (r) => edit(r) && !!draft[r.id],
    ],
  ];
  const view = rows.filter(
    (r) =>
      filters.find(([key]) => key === filter)![2](r) &&
      [r.sku, r.slug, r.title.en, r.title.ar, r.option.en, r.option.ar]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  function download() {
    const lines = [
      [
        "SKU",
        "Product",
        "المنتج",
        "Option",
        "الخيار",
        "AED",
        "On hand",
        "Reserved",
        "Free",
        "Inventory type",
        "Visible in shop",
        "Counted units",
        "Batch reference",
      ],
      ...view.map((r) => [
        r.sku,
        r.title.en,
        r.title.ar,
        r.option.en,
        r.option.ar,
        (r.price / 100).toFixed(2),
        r.counted,
        r.reserved,
        r.free,
        r.sample
          ? r.derived
            ? "Enquiry / finished boxes"
            : "Enquiry / single"
          : r.derived
            ? "Components"
            : "Physical",
        isListed(r),
        draft[r.id] || "",
        reference,
      ]),
    ];
    const url = URL.createObjectURL(
      new Blob(
        [
          "\uFEFF" +
            lines.map((line) => line.map(safeCsvCell).join(",")).join("\r\n"),
        ],
        { type: "text/csv;charset=utf-8" },
      ),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "Arabian-SouQ-inventory.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function submit() {
    if (
      lock.current ||
      !reference.trim() ||
      !changes.length ||
      changes.some(invalid) ||
      changes.length > 250
    )
      return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/inventory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reference,
          changes: changes.map(
            ({ id, revision, productRevision, sku, sample }) => ({
              enquiry: sample,
              id,
              revision,
              productRevision,
              sku,
              count: Number(draft[id]),
            }),
          ),
        }),
      });
      const result = await response.json();
      if (response.ok && result.count === changes.length) {
        location.replace(location.pathname + "?counted=" + result.count);
        return;
      }
      setError(
        response.status === 409
          ? t(
              "Stock or reservations changed. Reload and check the counts before saving.",
              "تغير المخزون أو الحجوزات. حدّث الصفحة وراجع الكميات.",
            )
          : t(
              "Check your session and count details.",
              "تحقق من تسجيل الدخول والكميات.",
            ),
      );
    } catch {
      setError(
        t(
          "Could not confirm the update. Check the audit log before retrying.",
          "تعذر تأكيد التحديث. راجع سجل النشاط قبل المحاولة مجدداً.",
        ),
      );
    }
    lock.current = false;
    setBusy(false);
  }
  return (
    <section className={styles.sheet}>
      <div className={styles.controls}>
        <select
          aria-label={t("View", "عرض")}
          value={filter}
          disabled={busy}
          onChange={(e) => {
            setFilter(e.target.value);
            setQuery("");
          }}
        >
          {filters.map(([key, label, predicate]) => (
            <option key={key} value={key}>
              {label} ({rows.filter(predicate).length})
            </option>
          ))}
        </select>
        <input
          type="search"
          aria-label={t("Find SKU or product", "البحث عن رمز أو منتج")}
          placeholder={t("Find SKU or product", "البحث عن رمز أو منتج")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="button outline" onClick={download}>
          {t("Export view", "تصدير العرض")} · {view.length}
        </button>
      </div>
      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              {[
                t("Product and SKU", "المنتج والرمز"),
                t("Option", "الخيار"),
                t("Price", "السعر"),
                t("On hand", "المخزون"),
                t("Reserved", "المحجوز"),
                t("Checkout units", "المتاح للدفع"),
                t("Physical count", "العدد الفعلي"),
              ].map((label) => (
                <th key={label}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {view.map((r) => (
              <tr key={r.id}>
                <td>
                  <Link
                    className="text-link"
                    prefetch={false}
                    href={
                      "/" +
                      locale +
                      "/admin?tab=products&q=" +
                      encodeURIComponent(r.slug)
                    }
                  >
                    {r.title[locale]}
                  </Link>
                  <br />
                  <bdi>{r.sku}</bdi>
                </td>
                <td>{r.option[locale]}</td>
                <td>{formatPrice(r.price / 100, locale)}</td>
                <td>{r.derived && !r.sample ? "—" : r.counted}</td>
                <td>{r.reserved}</td>
                <td>{r.free}</td>
                <td>
                  {edit(r) ? (
                    <input
                      type="number"
                      min={r.reserved}
                      max={1000000}
                      step={1}
                      disabled={busy}
                      aria-label={r.sku}
                      aria-invalid={!!draft[r.id] && invalid(r)}
                      value={draft[r.id] ?? ""}
                      onChange={(e) =>
                        setDraft({ ...draft, [r.id]: e.target.value })
                      }
                    />
                  ) : r.sample ? (
                    t("Sample", "نموذج")
                  ) : r.derived ? (
                    t("Calculated", "محسوب")
                  ) : (
                    t("Inactive", "غير نشط")
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {error && <p role="alert">{error}</p>}
      {changes.some(invalid) && (
        <p role="alert">
          {t(
            "Use whole counts at least equal to reservations and up to 1,000,000.",
            "أدخل عدداً صحيحاً لا يقل عن المحجوز ولا يتجاوز مليوناً.",
          )}
        </p>
      )}
      {changes.length > 250 && (
        <p role="alert">
          {t(
            "Save up to 250 counts per batch.",
            "احفظ حتى ٢٥٠ خياراً في كل دفعة.",
          )}
        </p>
      )}
      <div className={styles.controls}>
        {filter === "review" && !query ? (
          <>
            <input
              maxLength={120}
              aria-label={t("Batch or count reference", "مرجع الدفعة أو الجرد")}
              placeholder={t(
                "Batch or count reference",
                "مرجع الدفعة أو الجرد",
              )}
              value={reference}
              onChange={(e) => setReference(e.target.value)}
            />
            <button
              className="button dark"
              disabled={
                !reference.trim() ||
                busy ||
                !changes.length ||
                changes.some(invalid) ||
                changes.length > 250
              }
              onClick={submit}
            >
              {t("Save verified counts", "حفظ الكميات المؤكدة")} ·{" "}
              {changes.length}
            </button>
          </>
        ) : (
          <button
            className="button dark"
            disabled={!changes.length || busy}
            onClick={() => {
              setQuery("");
              setFilter("review");
            }}
          >
            {t("Review counts", "مراجعة الجرد")} · {changes.length}
          </button>
        )}
      </div>
    </section>
  );
}
