import { currentQuotes } from "@/lib/admin/gift-quotes";
import { QuoteDraft } from "@/components/quote-draft";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/lib/admin";
import { isLocale } from "@/lib/catalog";
import {
  giftEnquiryUuid,
  listGiftEnquiries,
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
  }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect(`/${locale}/admin`);
  const { older, newer } = await searchParams;
  let cursor: InboxCursor | undefined;
  if (older !== undefined || newer !== undefined) {
    const id = giftEnquiryUuid.safeParse(older ?? newer);
    if (!id.success || (older !== undefined && newer !== undefined)) notFound();
    cursor = {
      direction: older === undefined ? "newer" : "older",
      id: id.data,
    };
  }
  const page = await listGiftEnquiries(cursor);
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
  return (
    <section className="container page-section">
      <div className="page-intro">
        <Link className="text-link" href={`/${locale}/admin`}>
          {t("Back to admin", "العودة إلى لوحة الإدارة")}
        </Link>
        <h1>{t("Gift availability enquiries", "استفسارات توفّر الهدايا")}</h1>
      </div>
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
                    "Gift guide, design or service",
                    "الدليل أو التصميم أو خدمة الهدايا",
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
                      {topic ? (
                        <>
                          <Link href={`/${row.locale}${topic.path}`}>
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
