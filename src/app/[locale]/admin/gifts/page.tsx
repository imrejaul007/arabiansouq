import {
  giftBuyingChapters,
  researchGiftLink,
} from "@/lib/content/gift-buying";
import Link from "next/link";
import Image from "next/image";
import { GiftReviewEditor } from "@/components/gift-review-editor";
import { listGiftMerchandisingReviews } from "@/lib/admin/gift-review-store";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCurrentAdminSession } from "@/lib/admin";
import {
  getOwnerGiftDrafts,
  getOwnerGiftDraftComponents,
  giftComponentNeedsReview,
  inspectGiftDraft,
  type GiftDraftGap,
} from "@/lib/admin/gift-drafts";
import { text } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Ramadan Gift Preparation | Arabian SouQ",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

const gapLabels: Record<GiftDraftGap, { en: string; ar: string }> = {
  title: {
    en: "Complete both product titles",
    ar: "أكمل اسم المنتج باللغتين",
  },
  description: {
    en: "Verify both descriptions",
    ar: "تحقق من الوصف باللغتين",
  },
  image: {
    en: "Upload a photograph of the actual box",
    ar: "ارفع صورة للصندوق الفعلي",
  },
  variant: {
    en: "Define the final variant",
    ar: "حدد خيار المنتج النهائي",
  },
  price: {
    en: "Approve the real AED price",
    ar: "اعتمد السعر الفعلي بالدرهم",
  },
  stock: {
    en: "Verify physical stock or linked component availability",
    ar: "تحقق من المخزون الفعلي أو توفر مكونات الطقم",
  },
  components: {
    en: "Confirm exact included SKUs, or verify prepacked standalone contents",
    ar: "حدد المنتجات المضمنة أو تحقق من محتويات الطقم الجاهز",
  },
  approval: {
    en: "Replace preview or unavailable components with approved, stocked SKUs",
    ar: "استبدل المكونات التجريبية أو غير المتوفرة بمنتجات معتمدة ومخزونة",
  },
};

export default async function GiftDraftsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect("/" + locale + "/admin");

  const [drafts, components, reviews] = await Promise.all([
    getOwnerGiftDrafts(),
    getOwnerGiftDraftComponents(),
    listGiftMerchandisingReviews(),
  ]);
  const reviewBySlug = new Map(reviews.map((review) => [review.slug, review]));
  const t = (en: string, ar: string) => text(locale, en, ar);
  const draftCount = drafts.filter(
    (gift) => gift.status === "DRAFT" || gift.isSample,
  ).length;

  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {t("OWNER MERCHANDISING", "إدارة الهدايا للمالك")}
        </p>
        <h1>
          {t("Prepare the Ramadan gift collection", "تجهيز مجموعة هدايا رمضان")}
        </h1>
        <p>
          {t(
            "Private reference-SKU checks for both sets of 20 Ramadan gift concepts. Linking a sample SKU does not certify inventory, packaging, pricing or safety. The page does not activate sales or payment.",
            "فحوصات مرجعية خاصة لمنتجات مجموعتي هدايا رمضان، عشرين صندوقاً في كل مجموعة. ربط منتج تجريبي لا يثبت المخزون أو التغليف أو السعر أو السلامة، ولا تُفعّل هذه الصفحة البيع أو الدفع.",
          )}
        </p>
        <p>
          <Link className="text-link" href={`/${locale}/admin/gift-enquiries`}>
            {t("Customer gift enquiries", "استفسارات العملاء عن الهدايا")}
          </Link>
          {" · "}
          <Link className="text-link" href={"/" + locale + "/admin/seo"}>
            {t("Back to search readiness", "العودة إلى جاهزية البحث")}
          </Link>
        </p>
        <details>
          <summary>
            {t(
              "Product claims that need evidence",
              "معلومات تحتاج إلى إثبات قبل النشر",
            )}
          </summary>
          <p>
            {t(
              "For each applicable claim, record the SKU or order, dated supplier document, reviewer and expiry in your approval records. These links explain what to check. Opening a guide leaves publication unchanged.",
              "سجّل رمز المنتج أو الطلب ومستند المورّد المؤرخ واسم المراجع وتاريخ الصلاحية لكل معلومة معنية. الروابط توضّح ما يجب التحقق منه. فتح الدليل لا يغيّر حالة النشر.",
            )}
          </p>
          {giftBuyingChapters.map((c) => {
            const topics = c.topics.filter(
              (q) => researchGiftLink(q.slug)?.itemEvidence,
            );
            return topics.length ? (
              <section key={c.slug}>
                <h2>{c.title[locale]}</h2>
                <ul>
                  {topics.map((q) => (
                    <li key={q.slug}>
                      <Link
                        className="text-link"
                        href={"/" + locale + researchGiftLink(q.slug)!.target}
                      >
                        {q.question[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null;
          })}
        </details>
        <p>
          <a
            className="button outline"
            href="/api/admin/gifts/export?kind=components"
          >
            {t(
              "Download component approval worksheet (CSV)",
              "تنزيل جدول مراجعة مكونات الهدايا (CSV)",
            )}
          </a>{" "}
          <a
            className="button outline"
            href="/api/admin/gifts/export?kind=boxes"
          >
            {t(
              "Download final gift-box approval worksheet (CSV)",
              "تنزيل جدول اعتماد صناديق الهدايا (CSV)",
            )}
          </a>
        </p>
      </div>
      <div className="admin-metrics">
        <div className="metric">
          <span className="metric-label">
            {t("Tracked concepts", "الأفكار المسجلة")}
          </span>
          <strong>{drafts.length}</strong>
        </div>
        <div className="metric">
          <span className="metric-label">
            {t("Still in preview", "ما زال قيد المعاينة")}
          </span>
          <strong>{draftCount}</strong>
        </div>
        <div className="metric">
          <span className="metric-label">
            {t("Linked component lines", "أسطر المكونات المرتبطة")}
          </span>
          <strong>{components.length}</strong>
        </div>
        <div className="metric">
          <span className="metric-label">
            {t("Component lines needing approval", "المكونات بانتظار الاعتماد")}
          </span>
          <strong>{components.filter(giftComponentNeedsReview).length}</strong>
        </div>
        <div className="metric">
          <span className="metric-label">
            {t("Owner review records saved", "مراجعات المالك المحفوظة")}
          </span>
          <strong>
            {reviews.filter((review) => review.revision > 0).length}
          </strong>
        </div>
      </div>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>{t("Gift preparation queue", "قائمة تجهيز أطقم الهدايا")}</h2>
          <p>
            {t(
              "A missing checklist item needs merchant verification; passing automated checks never proves real product claims or payment readiness.",
              "عناصر القائمة الناقصة تتطلب تأكيد التاجر. واجتياز الفحص الآلي لا يثبت صحة معلومات المنتجات أو جاهزية الدفع.",
            )}
          </p>
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{t("Gift idea", "فكرة الهدية")}</th>
                  <th>{t("Current status", "الحالة الحالية")}</th>
                  <th>{t("Preparation checks", "متطلبات التجهيز")}</th>
                  <th>{t("Edit", "تعديل")}</th>
                </tr>
              </thead>
              <tbody>
                {drafts.map((gift) => {
                  const gaps = inspectGiftDraft(gift);
                  const giftComponents = components.filter(
                    (item) => item.giftSlug === gift.slug,
                  );
                  const target =
                    "/" +
                    locale +
                    "/admin?tab=products&q=" +
                    encodeURIComponent(gift.slug);
                  return (
                    <tr key={gift.slug}>
                      <td>
                        <div
                          style={{
                            display: "flex",
                            gap: 12,
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: 76,
                              height: 76,
                              flexShrink: 0,
                              borderRadius: 8,
                              overflow: "hidden",
                            }}
                          >
                            <Image
                              src={gift.image}
                              alt={t(
                                "Illustrative gift-box concept, not an actual product photograph",
                                "تصور توضيحي للصندوق وليس صورة للمنتج الفعلي",
                              )}
                              fill
                              sizes="76px"
                            />
                          </div>
                          <div>
                            <strong>{gift.name[locale]}</strong>
                            <div>{gift.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {gift.status}
                        {gift.isSample ? " · " + t("Sample", "تجريبي") : ""}
                      </td>
                      <td>
                        {gaps.length ? (
                          <ul>
                            {gaps.map((gap) => (
                              <li key={gap}>{gapLabels[gap][locale]}</li>
                            ))}
                          </ul>
                        ) : (
                          <span>
                            {t(
                              "Automated fields complete; merchant approval still required",
                              "الحقول مكتملة آلياً؛ تبقى موافقة التاجر مطلوبة",
                            )}
                          </span>
                        )}
                      </td>
                      <td>
                        {giftComponents.length > 0 && (
                          <details>
                            <summary>
                              {t(
                                `View ${giftComponents.length} referenced components`,
                                `عرض ${giftComponents.length} مكونات مرجعية`,
                              )}
                            </summary>
                            <ul>
                              {giftComponents.map((component) => (
                                <li key={component.componentSku}>
                                  <strong>
                                    {component.componentName[locale]}
                                  </strong>
                                  {" · "}
                                  {component.componentLabel[locale]}
                                  {" · "}
                                  {t("Quantity", "الكمية")}:{" "}
                                  {component.quantity}
                                  <div>
                                    <code>{component.componentSku}</code>
                                  </div>
                                  <div>
                                    {giftComponentNeedsReview(component)
                                      ? t(
                                          "Requires real-SKU, price and stock verification",
                                          "يتطلب اعتماد المنتج والسعر والمخزون الفعلي",
                                        )
                                      : t(
                                          "Technical catalogue checks passed; merchant approval still required",
                                          "اجتاز الفحص التقني؛ موافقة التاجر ما زالت مطلوبة",
                                        )}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </details>
                        )}
                        {Number(gift.referenceSubtotalMinor) > 0 && (
                          <p>
                            {t(
                              "Unapproved component reference subtotal:",
                              "مجموع القيم المرجعية غير المعتمدة للمكونات:",
                            )}{" "}
                            {new Intl.NumberFormat(locale, {
                              style: "currency",
                              currency: "AED",
                            }).format(
                              Number(gift.referenceSubtotalMinor) / 100,
                            )}
                            {gift.unpricedComponents > 0 && (
                              <span>
                                {" "}
                                {t(
                                  "(incomplete; excludes unpriced placeholder items)",
                                  "(غير مكتمل؛ لا يشمل المكونات دون سعر)",
                                )}
                              </span>
                            )}
                          </p>
                        )}
                        <p className="preview-note">
                          {t(
                            "Planning values are not a selling price, and exclude packaging, labour, taxes and delivery.",
                            "القيم المرجعية ليست سعر بيع ولا تشمل التغليف والعمل والضريبة والتوصيل.",
                          )}
                        </p>
                        <Link className="text-link" href={target}>
                          {t("Open product editor", "افتح محرر المنتج")}
                        </Link>
                        {gift.isSample && (
                          <GiftReviewEditor
                            slug={gift.slug}
                            locale={locale}
                            initial={reviewBySlug.get(gift.slug)}
                          />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!drafts.length && (
            <p>
              {t(
                "No Ramadan draft concepts are stored.",
                "لا توجد أفكار هدايا لرمضان في قاعدة البيانات.",
              )}
            </p>
          )}
        </div>
      </section>
    </section>
  );
}
