import {
  activeMarkets,
  marketName,
  marketPath,
  readMarkets,
} from "@/lib/international-coverage";
import { getStoreProduct } from "@/lib/store-catalog";
import { inspectFeedProduct, type FeedIssue } from "@/lib/google-feed";
import {
  activeCoverage,
  readCoverage,
  uaeDate,
} from "@/lib/destination-coverage";
import { cities } from "@/lib/shopping";
import { getCommerceStatus } from "@/lib/commerce";
import { launchChecks } from "@/lib/admin/launch-checks";
import { checkoutDetails } from "@/lib/commerce/settings";
import { merchantFeedBlockers } from "@/lib/google-feed";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCurrentAdminSession } from "@/lib/admin";
import { auditPage, getOwnerSeoReadiness } from "@/lib/admin/seo-readiness";
import { text } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Search Readiness | Arabian SouQ",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

export default async function SeoReadinessPage({
  params,
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    inspect?: string | string[];
  }>;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect(`/${locale}/admin`);
  const page = auditPage((await searchParams).page);
  if (page === null) notFound();
  const report = await getOwnerSeoReadiness(page, locale);
  if (page > report.totalPages) notFound();
  const t = (en: string, ar: string) => text(locale, en, ar);

  const inspect = (await searchParams).inspect;
  const selected =
    typeof inspect === "string" &&
    report.products.some((p) => p.slug === inspect)
      ? await getStoreProduct(inspect, locale)
      : null;
  const reasons: Record<FeedIssue, string> = {
    sample: t("Sample excluded", "عينة مستبعدة"),
    copy: t(
      "Complete the translated name and description",
      "أكمل الاسم والوصف المترجمين",
    ),
    options: t(
      "Check the group ID and distinguish every option by label or attributes",
      "راجع معرّف المجموعة وميّز الخيارات بالأسماء أو المواصفات",
    ),
    photo: t(
      "Add a genuine product or option photograph",
      "أضف صورة فعلية للمنتج أو الخيار",
    ),
    sku: t("Add the merchant SKU", "أضف رمز الصنف"),
    identity: t("Check the variant identifier", "راجع معرّف الخيار"),
    price: t("Check the positive AED price", "راجع السعر بالدرهم"),
    empty: t("No eligible variants", "لا توجد خيارات مؤهلة"),
  };
  const { configuration, settings } = await checkoutDetails();
  const checks = launchChecks({
    provider: getCommerceStatus().checkoutEnabled,
    settings,
    policyCount: report.missingPolicies.length,
    stock: report.counts?.availableVariants ?? 0,
    checkout: configuration.checkoutEnabled,
  });
  const blockers = merchantFeedBlockers({
    indexable: report.commercialIndexReady,
    checkoutEnabled: configuration.checkoutEnabled,
    taxRateBps: settings?.taxRateBps ?? NaN,
    pricesIncludeTax: settings?.pricesIncludeTax,
    shippingFeeMinor: settings?.shippingZones.find((z) => z.country === "AE")
      ?.feeMinor,
  });
  const steps = {
    catalogue: t(
      "Resolve the catalogue and policy checks above.",
      "أكمل متطلبات الكتالوج والسياسات أعلاه.",
    ),
    checkout: t(
      "Verify payment configuration, approved policies and enabled checkout.",
      "راجع إعدادات الدفع واعتماد السياسات وتفعيل إتمام الطلب.",
    ),
    tax: t(
      "Check the actual tax rate and confirm that displayed prices include applicable tax.",
      "راجع معدل الضريبة الفعلي وتأكد من شمول الأسعار المعروضة للضريبة المستحقة.",
    ),
    shipping: t(
      "Configure the actual UAE shipping fee.",
      "حدّد رسوم الشحن الفعلية داخل الإمارات.",
    ),
  };
  const approvedCities = readCoverage(process.env.UAE_CITY_COVERAGE, uaeDate());
  const liveCities = await activeCoverage();
  const reviewBy = uaeDate(Date.now() + 7 * 86400000);
  const exportZones =
    settings?.shippingZones.filter((z) => z.country !== "AE") ?? [];
  const terms = readMarkets(
    process.env.INTERNATIONAL_GIFT_COVERAGE,
    uaeDate(),
    exportZones,
  );
  const liveMarkets = await activeMarkets();
  const metrics = [
    {
      label: t("Real active products", "المنتجات الفعلية النشطة"),
      value: report.counts?.realActiveProducts ?? 0,
    },
    {
      label: t("Stocked variants", "الخيارات المتوفرة"),
      value: report.counts?.availableVariants ?? 0,
    },
    {
      label: t("Product drafts", "مسودات المنتجات"),
      value: report.counts?.draftProducts ?? 0,
    },
    {
      label: t("Sample products", "المنتجات التجريبية"),
      value: report.counts?.samples ?? 0,
    },
    {
      label: t("Published buying guides", "أدلة الشراء المنشورة"),
      value: report.counts?.publishedGuides ?? 0,
    },
    {
      label: t("Unreviewed research", "أبحاث بانتظار المراجعة"),
      value: report.review.unreviewedResearch,
    },
  ];

  return (
    <section className="container page-section">
      <header className="page-intro">
        <p className="eyebrow">
          {t("OWNER SEARCH AUDIT", "تدقيق البحث للمالك")}
        </p>
        <h1>{t("Search & product readiness", "جاهزية البحث والمنتجات")}</h1>
        <p>
          {t(
            "Live read-only diagnostics. Drafts, samples, unverified stock and unpublished legal policies are never treated as purchasable inventory.",
            "فحص مباشر للقراءة فقط. المسودات والعينات والمخزون غير المعتمد والسياسات غير المنشورة لا تُعد منتجات جاهزة للبيع.",
          )}
        </p>
        <Link className="text-link" href={`/${locale}/admin`}>
          {t("Return to Commerce Studio", "العودة إلى لوحة إدارة المتجر")}
        </Link>
        {" · "}
        <Link className="text-link" href={`/${locale}/admin/gifts`}>
          {t("Prepare the 20 Ramadan gift sets", "تجهيز أطقم رمضان العشرين")}
        </Link>
      </header>
      <div className="admin-metrics">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label}>
            <span className="metric-label">{metric.label}</span>
            <strong>
              {new Intl.NumberFormat(locale).format(metric.value)}
            </strong>
          </div>
        ))}
      </div>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>
            {t("Indexing and customer policies", "الفهرسة وسياسات العملاء")}
          </h2>
          <p>
            {t("Canonical website:", "الموقع الأساسي:")}{" "}
            <bdi>{report.canonical}</bdi>
          </p>
          <p>
            {report.launchReady
              ? t(
                  "Editorial indexing flag is enabled.",
                  "إعداد فهرسة المحتوى مفعّل.",
                )
              : t(
                  "Editorial indexing is disabled.",
                  "فهرسة المحتوى غير مفعّلة.",
                )}
          </p>
          <p>
            {report.commercialIndexReady
              ? t(
                  "Commercial indexing requirements are satisfied.",
                  "متطلبات فهرسة المنتجات مستوفاة.",
                )
              : t(
                  "Commercial pages remain protected from indexing until their launch requirements are satisfied.",
                  "صفحات البيع محمية من الفهرسة إلى حين استيفاء متطلبات الإطلاق.",
                )}
          </p>
          <h3>{t("Order readiness", "جاهزية الطلبات")}</h3>
          <ul>
            {checks.map((check) => (
              <li key={check.en}>
                <strong>
                  {check.ok ? t("Ready", "جاهز") : t("Pending", "قيد المراجعة")}
                </strong>
                {" · "}
                {check[locale]}
              </li>
            ))}
          </ul>
          {!checks.every((c) => c.ok) && (
            <p>
              {t(
                "An indexed item may still be unavailable. Complete the pending steps before advertising sales.",
                "قد يظهر منتج غير متوفر في نتائج البحث. أكمل الخطوات المعلّقة قبل الإعلان عن البيع.",
              )}
            </p>
          )}
          <p>
            {report.eligibleProduct
              ? t(
                  "At least one product meets the catalogue indexing criteria.",
                  "يوجد منتج واحد على الأقل يستوفي شروط فهرسة الكتالوج.",
                )
              : t(
                  "Activate a real product under an active brand, add both language titles and enable a separately sold variant with a positive price.",
                  "فعّل منتجاً فعلياً لعلامة نشطة، وأدخل اسمه باللغتين وفعّل خياراً يُباع منفرداً بسعر أكبر من صفر.",
                )}
          </p>
          <p>
            {t(
              "Sold-out items can remain indexed. Check inventory and checkout separately before taking orders.",
              "يمكن أن تبقى المنتجات النافدة مفهرسة. تأكّد من المخزون وإتمام الدفع قبل استقبال الطلبات.",
            )}
          </p>
          <h3>
            {t(
              "Required policy pages still unpublished",
              "صفحات السياسات المطلوبة وغير المنشورة",
            )}
          </h3>
          {report.missingPolicies.length ? (
            <ul>
              {report.missingPolicies.map((slug) => (
                <li key={slug}>
                  <Link href={`/${locale}/admin?tab=content&policy=${slug}`}>
                    {t("Edit", "تحرير")} <bdi>{slug}</bdi>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              {t(
                "All required pages published.",
                "جميع الصفحات المطلوبة منشورة.",
              )}
            </p>
          )}
          <p>
            {t(
              "Review seller identity, delivery, returns, privacy and terms with the merchant before publication.",
              "يجب مراجعة هوية البائع والتوصيل والإرجاع والخصوصية والشروط قبل النشر.",
            )}
          </p>
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>{t("Google product feeds", "خلاصات المنتجات في Google")}</h2>
          <p>
            <Link className="text-link" href={`/${locale}/admin?tab=settings`}>
              {t(
                "Review checkout and delivery settings",
                "راجع إعدادات الدفع والتوصيل",
              )}
            </Link>
          </p>
          {report.counts?.availableVariants === 0 && (
            <p>
              {t(
                "No genuine variants have available stock. Confirm physical counts and reservations before accepting orders.",
                "لا توجد خيارات فعلية بمخزون متاح. راجع الكميات الفعلية والمحجوزة قبل قبول الطلبات.",
              )}
            </p>
          )}
          {blockers.length ? (
            <ul>
              {blockers.map((k) => (
                <li key={k}>{steps[k]}</li>
              ))}
            </ul>
          ) : (
            <p>
              {t(
                "Configuration checks passed. Open both exports to verify real items, prices and availability. A 503 can also mean missing eligible photos or variants, an export limit or a temporary database error. Check approval separately in Merchant Center.",
                "اجتازت الإعدادات الفحص. افتح الخلاصتين وراجع المنتجات والأسعار والتوفر. قد يعني الخطأ 503 نقص الصور أو الخيارات المؤهلة أو تجاوز حدود التصدير أو خطأ مؤقتاً في قاعدة البيانات. راجع الاعتماد في Merchant Center بشكل مستقل.",
              )}
            </p>
          )}
          <p>
            <a className="text-link" href="/feeds/google/ar">
              العربية XML
            </a>
            {" · "}
            <a className="text-link" href="/feeds/google/en">
              English XML
            </a>
          </p>
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>
            {t("UAE city coverage and renewal", "تغطية المدن وتجديد الموافقة")}
          </h2>
          <ul>
            {cities.map(([id, en, ar]) => {
              const approval = approvedCities.get(id);
              return (
                <li key={id}>
                  {t(en, ar)} —{" "}
                  {approval ? (
                    <>
                      {liveCities.has(id)
                        ? t("Eligible", "مؤهلة")
                        : t(
                            "Check checkout, policies, UAE rates and inventory",
                            "راجع الدفع والسياسات ورسوم التوصيل والمخزون",
                          )}{" "}
                      · {approval.until}{" "}
                      {approval.until <= reviewBy && (
                        <strong>
                          {t("Review within seven days", "راجع خلال سبعة أيام")}
                        </strong>
                      )}
                    </>
                  ) : (
                    t(
                      "No current bilingual approval",
                      "لا توجد موافقة سارية باللغتين",
                    )
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>{t("International delivery pages", "صفحات التوصيل الدولي")}</h2>
          <p>
            {t(
              "Each checkout destination needs current bilingual terms covering eligible items, timing, duties and returns. Check carrier acceptance for each item before enabling the route.",
              "تحتاج كل وجهة دفع إلى شروط سارية باللغتين تشمل القطع والمدة والجمارك والإرجاع. راجع قبول الناقل لكل قطعة قبل تفعيل الوجهة.",
            )}
          </p>
          {exportZones.length ? (
            <ul>
              {exportZones.map(({ country }) => {
                const approval = terms.find((x) => x.country === country),
                  live = liveMarkets.some((x) => x.country === country);
                return (
                  <li key={country}>
                    {marketName(country, locale)} —{" "}
                    {live ? (
                      <Link
                        className="text-link"
                        href={"/" + locale + marketPath(country)}
                      >
                        {t("View eligible page", "عرض الصفحة المؤهلة")}
                      </Link>
                    ) : approval ? (
                      t(
                        "Check checkout, tax and available stock",
                        "راجع الدفع والضريبة والمخزون المتوفر",
                      )
                    ) : (
                      t(
                        "Missing, expired or incomplete terms",
                        "الشروط غير مكتملة أو منتهية أو مفقودة",
                      )
                    )}{" "}
                    {approval && (
                      <time dateTime={approval.until}>{approval.until}</time>
                    )}{" "}
                    {approval && approval.until <= reviewBy && (
                      <strong>
                        {t("Review within seven days", "راجع خلال سبعة أيام")}
                      </strong>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>
              {t(
                "No international checkout zones configured.",
                "لم تُضبط وجهات دولية للدفع.",
              )}
            </p>
          )}
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>{t("Editorial publication queue", "قائمة نشر المحتوى")}</h2>
          <p>
            {t("CMS guide drafts:", "مسودات الأدلة:")}{" "}
            {report.counts?.draftGuides ?? 0}
            {" · "}
            {t("Recipient landing drafts:", "مسودات صفحات المستلمين:")}{" "}
            {report.counts?.draftLandings ?? 0}
            {" · "}
            {t("Reviewed research:", "الأبحاث المراجعة:")}{" "}
            {report.review.reviewedResearch}
          </p>
          <p>
            {t(
              "CMS drafts duplicating research slugs:",
              "مسودات المقالات ذات الموضوعات المتكررة:",
            )}{" "}
            {report.review.duplicateCmsDrafts}
          </p>
          {report.review.overlaps.length > 0 && (
            <details>
              <summary>
                {t(
                  "Compare matching research pages",
                  "قارن صفحات البحث المتطابقة",
                )}
              </summary>
              <ul>
                {report.review.overlaps.map((slug) => (
                  <li key={slug}>
                    <Link href={"/" + locale + "/research/" + slug}>
                      {slug}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <p>
            {t(
              "Deduplicate article topics and review sources and UAE Arabic before changing any publication status.",
              "راجع التكرار والمصادر والصياغة الإماراتية قبل تعديل حالة أي مقال.",
            )}
          </p>
        </div>
      </section>
      <section className="admin-panel">
        <div className="admin-panel-body">
          <h2>{t("Real product-page gaps", "ثغرات صفحات المنتجات الفعلية")}</h2>
          {report.products.length ? (
            <ul>
              {report.products.map((product) => (
                <li key={product.slug}>
                  <strong>{product.name}</strong>{" "}
                  <span>({product.category})</span>
                  <div>
                    <bdi>{product.slug}</bdi>{" "}
                    <Link
                      className="text-link"
                      href={`/${locale}/admin?tab=products&q=${encodeURIComponent(product.slug)}`}
                    >
                      {t("Review stock and pricing", "مراجعة المخزون والأسعار")}
                    </Link>
                    {" · "}
                    <Link
                      prefetch={false}
                      className="text-link"
                      href={
                        "?page=" +
                        page +
                        "&inspect=" +
                        encodeURIComponent(product.slug) +
                        "#feed-check"
                      }
                    >
                      {t("Check both feed languages", "فحص الخلاصة باللغتين")}
                    </Link>
                    {inspect === product.slug && (
                      <section id="feed-check">
                        <h3>
                          {t(
                            "Item checks before store approval",
                            "فحص الأصناف قبل اعتماد المتجر",
                          )}
                        </h3>
                        {selected ? (
                          ["en", "ar"].map((lang) => {
                            const result = inspectFeedProduct(
                              selected,
                              lang === "ar" ? "ar" : "en",
                              report.canonical,
                            );
                            return (
                              <div key={lang}>
                                <strong>
                                  {lang.toUpperCase()} · {result.count}{" "}
                                  {t(
                                    "eligible item rows before store checks",
                                    "صفوف مؤهلة قبل فحص المتجر",
                                  )}
                                </strong>
                                <ul>
                                  {result.excluded.map((x, i) => (
                                    <li key={i}>
                                      <bdi>{x.variant}</bdi> {reasons[x.issue]}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })
                        ) : (
                          <p>
                            {t(
                              "Check the active brand, product and priced variants.",
                              "راجع تفعيل العلامة والمنتج والخيارات المسعّرة.",
                            )}
                          </p>
                        )}
                      </section>
                    )}
                  </div>
                  {product.blocking.length > 0 && (
                    <p>
                      {t("Review before release", "راجع قبل النشر")}{" "}
                      {product.blocking.join("; ")}
                    </p>
                  )}
                  {product.improvements.length > 0 && (
                    <p>
                      {t("Improve:", "يحتاج تحسيناً:")}{" "}
                      {product.improvements.join("; ")}
                    </p>
                  )}
                  {!product.blocking.length && !product.improvements.length && (
                    <p>
                      {t(
                        "No automatic metadata gaps found.",
                        "لا توجد نواقص تلقائية في البيانات.",
                      )}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              {t(
                "No real active products yet.",
                "لا توجد منتجات فعلية نشطة بعد.",
              )}
            </p>
          )}
          {report.totalPages > 1 && (
            <nav
              className="search-suggestions"
              aria-label={t("Product audit pages", "صفحات تدقيق المنتجات")}
            >
              {page > 1 && (
                <Link href={"?page=" + (page - 1)}>
                  {t("Previous", "السابق")}
                </Link>
              )}
              <span>
                {page} / {report.totalPages}
              </span>
              {page < report.totalPages && (
                <Link href={"?page=" + (page + 1)}>{t("Next", "التالي")}</Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </section>
  );
}
