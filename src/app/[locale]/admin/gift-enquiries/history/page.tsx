import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentAdminSession } from "@/lib/admin";
import { quoteHistory } from "@/lib/admin/gift-quotes";
import { giftEnquiryUuid } from "@/lib/gift-enquiries";
import { isLocale } from "@/lib/catalog";
export const dynamic = "force-dynamic";
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default async function History({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ id?: string | string[]; before?: string | string[] }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect("/" + locale + "/admin");
  const q = await searchParams,
    id = giftEnquiryUuid.safeParse(q.id);
  if (
    !id.success ||
    (q.before !== undefined &&
      (typeof q.before !== "string" ||
        !/^\d{1,10}$/.test(q.before) ||
        Number(q.before) < 1 ||
        Number(q.before) > 2147483647))
  )
    notFound();
  const page = await quoteHistory(
    id.data,
    q.before ? Number(q.before) : undefined,
  );
  if (!page.rows.length) notFound();
  const t = (en: string, ar: string) => (locale === "ar" ? ar : en);
  const base = "/" + locale + "/admin/gift-enquiries";
  const date = new Intl.DateTimeFormat(locale, {
    timeZone: "Asia/Dubai",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "AED",
  });
  return (
    <section className="container page-section">
      <Link href={base}>{t("Back to enquiries", "العودة للاستفسارات")}</Link>
      <h1>
        {t("Quotation history", "سجل عروض الأسعار")} · {id.data.slice(0, 12)}
      </h1>
      <p>
        {t(
          "Internal status recorded in UAE time. A saved revision does not confirm customer approval.",
          "حالة داخلية بتوقيت الإمارات. حفظ الإصدار لا يثبت موافقة العميل.",
        )}
      </p>
      {page.rows.map(({ revision, created, details: v }) => (
        <article
          key={revision}
          style={{
            paddingBlock: 24,
            borderBottom: "1px solid var(--line)",
            overflowWrap: "anywhere",
          }}
        >
          <h2>
            #{revision} · {date.format(new Date(created))}
          </h2>
          <p>
            {
              {
                draft: t("Draft", "مسودة"),
                quoted: t("Quoted", "تم تقديم العرض"),
                accepted: t("Accepted", "مقبول"),
                closed: t("Closed", "مغلق"),
              }[v.stage]
            }
          </p>
          {v.owner && (
            <p>
              {t("Assigned to", "المسؤول")} · <bdi>{v.owner}</bdi>
            </p>
          )}
          {v.approvalRef && (
            <p>
              {t("Approval record", "مرجع الموافقة")} ·{" "}
              <bdi>{v.approvalRef}</bdi>
            </p>
          )}
          <p dir="auto" style={{ whiteSpace: "pre-wrap" }}>
            {v.description}
          </p>
          <p>
            {v.qty} × {money.format(+v.price)} + {money.format(+v.extra)} ={" "}
            <strong>
              {money.format(
                (+v.qty * Math.round(+v.price * 100) +
                  Math.round(+v.extra * 100)) /
                  100,
              )}
            </strong>
          </p>
          <p dir="auto" style={{ whiteSpace: "pre-wrap" }}>
            {v.terms}
          </p>
        </article>
      ))}
      {page.next && (
        <Link href={base + "/history?id=" + id.data + "&before=" + page.next}>
          {t("Older revisions", "إصدارات أقدم")}
        </Link>
      )}
    </section>
  );
}
