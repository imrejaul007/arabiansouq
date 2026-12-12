"use client";
import { useState } from "react";
import { formatPrice, type Locale } from "@/lib/catalog";
import { allowance } from "@/lib/gift-allowance";
export function GiftAllowance({
  locale,
  limit,
}: {
  locale: Locale;
  limit?: number;
}) {
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const [total, setTotal] = useState(limit?.toString() ?? ""),
    [extra, setExtra] = useState(""),
    [count, setCount] = useState("1");
  const amount = allowance(total, extra, count, limit !== undefined);
  return (
    <section className="prose-card">
      <h2>
        {limit
          ? t(
              "Keep the whole gift under budget",
              "احسب تكلفة الهدية كاملة ضمن الميزانية",
            )
          : t("Plan a company gift order", "احسب ميزانية هدايا الشركة")}
      </h2>
      <p>
        {limit
          ? t(
              "The product filter covers the item price. Enter your estimate for all wrapping and delivery charges, or zero if included.",
              "التصفية حسب سعر القطعة. أدخل تقديرك لإجمالي التغليف والتوصيل أو صفراً إذا كانت التكلفة مشمولة.",
            )
          : t(
              "For 100 filled boxes, request separate prices for contents, packing, logo setup, tax and delivery to each address. Confirm a sample and the artwork deadline before approving the run.",
              "لطلب ١٠٠ علبة هدايا، اطلب تفصيل تكلفة المحتويات والتغليف وتجهيز الشعار والضريبة والتوصيل لكل عنوان. اعتمد العينة وحدد موعد تسليم التصميم قبل بدء التنفيذ.",
            )}
      </p>
      <div className="allowance-fields">
        <label>
          {limit
            ? t("Stay strictly below (AED)", "أقل من هذا المبلغ (درهم)")
            : t("Total budget (AED)", "الميزانية الإجمالية (درهم)")}
          <input
            inputMode="decimal"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />
        </label>
        <label>
          {t(
            "All extra costs combined (AED)",
            "مجموع التكاليف الإضافية (درهم)",
          )}
          <input
            inputMode="decimal"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
          />
        </label>
        <label>
          {t("Number of gifts", "عدد الهدايا")}
          <input
            inputMode="numeric"
            value={count}
            onChange={(e) => setCount(e.target.value)}
          />
        </label>
      </div>
      <p aria-live="polite">
        {amount === null
          ? t(
              "Enter amounts without thousands separators and a whole number of gifts.",
              "أدخل المبالغ دون فواصل الآلاف وعدداً صحيحاً للهدايا.",
            )
          : amount <= 0
            ? t(
                "There is no room for the contents at this budget.",
                "لا يتبقى مبلغ للمحتويات ضمن هذه الميزانية.",
              )
            : t(
                "Estimated maximum per gift for contents",
                "الحد التقديري لمحتويات كل هدية",
              ) +
              " — " +
              formatPrice(amount / 100, locale)}
      </p>
      <small>
        {t(
          "Planning estimate only. Confirm the final quote and availability.",
          "تقدير للتخطيط فقط. تأكد من السعر النهائي والتوفر.",
        )}
      </small>
    </section>
  );
}
