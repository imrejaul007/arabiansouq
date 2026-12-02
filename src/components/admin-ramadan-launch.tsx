"use client";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { text } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export type RamadanReadiness = {
  sampleGiftConcepts: number;
  draftGiftConcepts: number;
  realGiftSets: number;
  ramadanProducts: number;
  availableGiftOptions: number;
  publishedGuides: number;
  draftRecipientPages: number;
  policiesPublished: boolean;
  deliveryAEConfigured: boolean;
  checkoutConfigured: boolean;
  editorialIndexingEnabled: boolean;
};

export function RamadanLaunchReadiness({
  locale,
  data,
  onProducts,
  onPolicies,
  onSettings,
}: {
  locale: Locale;
  data: RamadanReadiness;
  onProducts: () => void;
  onPolicies: () => void;
  onSettings: () => void;
}) {
  const checks = [
    {
      id: "guides",
      en: "Published bilingual buying guides",
      ar: "أدلة الشراء المنشورة باللغتين",
      count: data.publishedGuides,
      ready: data.publishedGuides > 0 && data.editorialIndexingEnabled,
    },
    {
      id: "products",
      en: "Actual Ramadan products",
      ar: "منتجات رمضان الفعلية",
      count: data.ramadanProducts,
      ready: data.ramadanProducts > 0,
    },
    {
      id: "sets",
      en: "Approved active gift sets",
      ar: "أطقم الهدايا الفعلية النشطة",
      count: data.realGiftSets,
      ready: data.realGiftSets > 0,
    },
    {
      id: "stock",
      en: "Available gift-set options",
      ar: "خيارات أطقم الهدايا المتوفرة",
      count: data.availableGiftOptions,
      ready: data.availableGiftOptions > 0,
    },
    {
      id: "policies",
      en: "Published customer policies",
      ar: "سياسات العملاء المنشورة",
      ready: data.policiesPublished,
    },
    {
      id: "delivery",
      en: "United Arab Emirates delivery configured",
      ar: "إعداد التوصيل داخل الإمارات",
      ready: data.deliveryAEConfigured,
    },
    {
      id: "checkout",
      en: "Verified checkout configuration",
      ar: "اكتمال إعداد الدفع",
      ready: data.checkoutConfigured,
    },
  ];
  const ready = checks.filter((item) => item.ready).length;
  return (
    <section className="admin-panel" aria-labelledby="ramadan-launch-heading">
      <div className="admin-panel-heading">
        <h2 id="ramadan-launch-heading">
          {text(
            locale,
            "Ramadan 2027 launch checklist",
            "قائمة جاهزية رمضان ٢٠٢٧",
          )}
        </h2>
      </div>
      <div className="admin-panel-body">
        <p>
          {text(
            locale,
            `${ready} of ${checks.length} technical indicators present. These checks do not certify product claims, photographs, prices, delivery promises or payment-provider acceptance.`,
            `${ready} من ${checks.length} مؤشرات تقنية مكتملة. لا تثبت هذه الفحوصات صحة بيانات المنتجات أو الصور أو الأسعار أو مواعيد التوصيل أو قبول مزود الدفع.`,
          )}
        </p>
        <div className="readiness-grid">
          {checks.map((item) => (
            <div className="readiness-item" key={item.id}>
              <ShieldCheck aria-hidden="true" />
              <div>
                <h3>{text(locale, item.en, item.ar)}</h3>
                <p>
                  {"count" in item && typeof item.count === "number"
                    ? new Intl.NumberFormat(locale).format(item.count)
                    : item.ready
                      ? text(locale, "Configured", "مضبوط")
                      : text(locale, "Not configured", "غير مضبوط")}
                  {" · "}
                  {item.ready
                    ? text(locale, "Present", "متوفر")
                    : text(locale, "Pending", "قيد الإعداد")}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="preview-note">
          {text(
            locale,
            `${data.draftGiftConcepts} gift drafts (out of ${data.sampleGiftConcepts} sample gift listings) and ${data.draftRecipientPages} draft recipient pages remain excluded from commercial indexing. Sample products do not count as live stock.`,
            `${data.draftGiftConcepts} مسودة هدايا من أصل ${data.sampleGiftConcepts} نموذج هدايا و${data.draftRecipientPages} صفحات مستلمين قيد المسودة مستبعدة من الفهرسة التجارية. النماذج التجريبية ليست مخزوناً للبيع.`,
          )}
        </p>
        <div
          style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 18 }}
        >
          <Link className="button dark" href={"/" + locale + "/admin/gifts"}>
            {text(locale, "Review draft gift boxes", "مراجعة صناديق الهدايا")}
          </Link>
          <button type="button" className="button outline" onClick={onProducts}>
            {text(
              locale,
              "Prepare real gift products",
              "تجهيز منتجات الهدايا الفعلية",
            )}
          </button>
          <button type="button" className="button outline" onClick={onPolicies}>
            {text(locale, "Review customer policies", "مراجعة سياسات العملاء")}
          </button>
          <button type="button" className="button outline" onClick={onSettings}>
            {text(locale, "Review delivery & payment", "مراجعة التوصيل والدفع")}
          </button>
        </div>
      </div>
    </section>
  );
}
