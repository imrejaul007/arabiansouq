import { currentQuotes } from "@/lib/admin/gift-quotes";
import { QuoteDraft } from "@/components/quote-draft";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/lib/admin";
import { isLocale } from "@/lib/catalog";
import {
  giftEnquiryUuid,
  listGiftEnquiries,
  inboxOrders,
  giftEnquiryPeriods,
  type InboxCursor,
} from "@/lib/gift-enquiries";
import { readGiftEnquiryTopic } from "@/lib/gift-enquiry-topics";
import { text } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Gift enquiries | Arabian SouQ",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

export default async function GiftEnquiriesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    older?: string | string[];
    newer?: string | string[];
    report?: string | string[];
  }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect(`/${locale}/admin`);
  const { older, newer, report } = await searchParams;
  let cursor: InboxCursor | undefined;
  if (older !== undefined || newer !== undefined) {
    const id = giftEnquiryUuid.safeParse(older ?? newer);
    if (!id.success || (older !== undefined && newer !== undefined)) notFound();
    cursor = {
      direction: older === undefined ? "newer" : "older",
      id: id.data,
    };
  }
  const showReport = report === "28d";
  const [page, periods] = await Promise.all([
    listGiftEnquiries(cursor),
    showReport ? giftEnquiryPeriods().catch(() => null) : null,
  ]);

  const orders = await inboxOrders(page.rows.map((row) => row.requestId));
  const quotes = await currentQuotes(page.rows.map((r) => r.requestId)).catch(
    () => null,
  );
  const inbox = `/${locale}/admin/gift-enquiries`;
  const t = (en: string, ar: string) => text(locale, en, ar);
  const dates = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dubai",
  });
  const day = new Intl.DateTimeFormat(locale + "-AE", {
    dateStyle: "medium",
    timeZone: "Asia/Dubai",
  });
  const range = (from: Date, to: Date) =>
    day.format(from) + " – " + day.format(new Date(to.getTime() - 1));
  return (
    <section className="container page-section">
      <div className="page-intro">
        <Link className="text-link" href={`/${locale}/admin`}>
          {t("Back to admin", "العودة إلى لوحة الإدارة")}
        </Link>
        <h1>{t("Gift availability enquiries", "استفسارات توفّر الهدايا")}</h1>
      </div>
      <p>
        <Link
          className="text-link"
          href={showReport ? inbox : inbox + "?report=28d#gift-report"}
        >
          {showReport
            ? t("Back to latest enquiries", "العودة إلى أحدث الاستفسارات")
            : t(
                "Compare enquiries over two 28-day periods",
                "قارن الاستفسارات خلال فترتين من 28 يوماً",
              )}
        </Link>
      </p>
      {showReport && (
        <section id="gift-report" aria-labelledby="gift-report-title">
          <h2 id="gift-report-title">
            {t(
              "Enquiries by topic and language",
              "الاستفسارات حسب الموضوع واللغة",
            )}
          </h2>
          {periods ? (
            <>
              <p>
                {t(
                  "Counts cover two complete 28-day periods in UAE time.",
                  "تشمل الأعداد فترتين كاملتين من 28 يوماً بتوقيت الإمارات.",
                )}
              </p>
              <div className="table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">{t("Topic", "الموضوع")}</th>
                      <th scope="col">{t("Language", "اللغة")}</th>
                      <th scope="col">{range(periods.start, periods.end)}</th>
                      <th scope="col">
                        {range(periods.previous, periods.start)}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {periods.rows.map((r) => (
                      <tr key={r.topicKey + "-" + r.locale}>
                        <th scope="row">
                          {readGiftEnquiryTopic(r.topicKey)?.label[locale] ??
                            r.topicKey}
                        </th>
                        <td>
                          {r.locale === "ar"
                            ? t("Arabic", "العربية")
                            : t("English", "الإنجليزية")}
                        </td>
                        <td>{r.recent}</td>
                        <td>{r.prior}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={2}>
                        {t("All enquiries", "جميع الاستفسارات")}
                      </th>
                      <td>{periods.rows.reduce((n, r) => n + r.recent, 0)}</td>
                      <td>{periods.rows.reduce((n, r) => n + r.prior, 0)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </>
          ) : (
            <p>
              {t(
                "The enquiry totals could not be loaded. Please try again.",
                "تعذّر تحميل أعداد الاستفسارات. يُرجى المحاولة مجدداً.",
              )}
            </p>
          )}
        </section>
      )}
      {page.rows.length ? (
        <div className="table-scroll">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">
                  {t("Received (UAE time)", "وقت الاستلام بتوقيت الإمارات")}
                </th>
                <th scope="col">
                  {t(
                    "Gift guide, buying question, design or service",
                    "الدليل أو سؤال الشراء أو التصميم أو خدمة الهدايا",
                  )}
                </th>
                <th scope="col">{t("Reply address", "بريد الرد")}</th>
                <th scope="col">{t("Message", "الرسالة")}</th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map((row) => {
                const topic = readGiftEnquiryTopic(row.topicKey);
                return (
                  <tr key={row.requestId}>
                    <td>
                      <time dateTime={row.createdAt.toISOString()}>
                        {dates.format(row.createdAt)}
                      </time>
                    </td>
                    <td>
                      {orders
                        .filter((o) => o.id === row.requestId)
                        .map((o) => (
                          <div key={o.id}>
                            <strong>
                              {t(
                                "Online order · awaiting confirmation",
                                "طلب إلكتروني بانتظار التأكيد",
                              )}
                            </strong>
                            <p>
                              <bdi>ASQ-{o.id.toUpperCase()}</bdi>
                            </p>
                            <p>
                              {o.product} · {o.option} × {o.quantity} · {o.city}
                            </p>
                            <p>
                              {t("Estimated items", "قيمة القطع التقديرية")}{" "}
                              <bdi>
                                AED{" "}
                                {((Number(o.unit) * o.quantity) / 100).toFixed(
                                  2,
                                )}
                              </bdi>
                            </p>
                            {o.design && (
                              <p>
                                {t(
                                  "Confirm design and contents before quoting.",
                                  "أكّد التصميم والمحتويات قبل التسعير.",
                                )}
                              </p>
                            )}
                          </div>
                        ))}
                      {topic ? (
                        <>
                          <Link
                            href={`/${row.locale}${topic.sourcePath ?? topic.path}`}
                          >
                            {topic.label[locale]}
                          </Link>
                          {topic.design && (
                            <>
                              {" "}
                              · <bdi>{topic.design.sku}</bdi>
                            </>
                          )}
                        </>
                      ) : (
                        row.topicKey
                      )}{" "}
                      · {row.locale.toUpperCase()}
                    </td>
                    <td>
                      <a
                        dir="ltr"
                        href={`mailto:${encodeURIComponent(row.email).replace("%40", "@")}`}
                      >
                        {row.email}
                      </a>
                    </td>
                    <td
                      dir="auto"
                      style={{
                        whiteSpace: "pre-wrap",
                        overflowWrap: "anywhere",
                      }}
                    >
                      <div>
                        <bdi>{row.requestId}</bdi>
                      </div>
                      {row.message || t("No message", "دون رسالة")}
                      <QuoteDraft
                        locale={row.locale}
                        requestId={row.requestId}
                        enabled={quotes !== null}
                        saved={quotes?.find(
                          (q) => q.requestId === row.requestId,
                        )}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p>
          {t("No enquiries on this page.", "لا توجد استفسارات في هذه الصفحة.")}
        </p>
      )}
      <nav
        className="admin-panel-body"
        aria-label={t("Inbox pages", "صفحات الاستفسارات")}
      >
        {page.newer && (
          <Link className="text-link" href={`${inbox}?newer=${page.newer}`}>
            {t("Newer enquiries", "استفسارات أحدث")}
          </Link>
        )}{" "}
        {page.older && (
          <Link className="text-link" href={`${inbox}?older=${page.older}`}>
            {t("Older enquiries", "استفسارات أقدم")}
          </Link>
        )}
        {!page.rows.length && cursor && (
          <Link className="text-link" href={inbox}>
            {t("Latest enquiries", "أحدث الاستفسارات")}
          </Link>
        )}
      </nav>
    </section>
  );
}
