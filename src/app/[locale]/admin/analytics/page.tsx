import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentAdminSession } from "@/lib/admin";
import { query } from "@/lib/db";
import { destinations } from "@/lib/pixels";
import { PixelSettings } from "@/components/pixel-settings";
import styles from "./report.module.css";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Store analytics",
  robots: { index: false, follow: false },
};
const since = "now()-($1::int * interval '1 day')";
const groups = [
  [
    "Daily activity · Dubai",
    "النشاط اليومي · دبي",
    "to_char(recorded at time zone 'Asia/Dubai','YYYY-MM-DD') as day",
  ],
  ["Actions", "الإجراءات", "event"],
  ["Products and variants", "المنتجات والخيارات", "product,variant,event"],
  [
    "Buttons and links",
    "الأزرار والروابط",
    "control,page,destination,product,event",
  ],
  ["Pages", "الصفحات", "page"],
  ["Campaigns and devices", "الحملات والأجهزة", "source,campaign,device"],
] as const;
export default async function Analytics({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ days?: string; product?: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "ar") notFound();
  if (!(await getCurrentAdminSession())) redirect("/" + locale + "/admin");
  const ar = locale === "ar",
    t = (en: string, arabic: string) => (ar ? arabic : en);
  const filters = await searchParams,
    days = [1, 7, 30, 90].includes(Number(filters.days))
      ? Number(filters.days)
      : 7;
  const product = String(filters.product || "").slice(0, 120);
  const where = `recorded>=${since} and ($2='' or product=$2)`;
  const args = [days, product];
  const result = await Promise.all([
    query(
      `select count(distinct visit) visits,count(*) filter(where event='page_view') views,count(*) filter(where event='whatsapp') chats,coalesce(sum(quantity) filter(where event='add_to_cart'),0) adds,count(*) filter(where event='begin_checkout') starts from store_events where ${where}`,
      args,
    ),
    query(
      `select count(*) orders,coalesce(sum(total_minor),0)/100.0 gross from orders where paid_at>=${since} and status in ('paid','refunded')`,
      [days],
    ),
    ...groups.map(([, , fields], i) =>
      query(
        `select ${fields},count(*) events,count(distinct visit) sessions from store_events where ${where} ${i === 2 ? "and product<>''" : i === 3 ? "and control<>''" : i === 4 ? "and event='page_view'" : ""} group by ${(i ===
        0
          ? ["day"]
          : fields.split(",")
        )
          .map((_, j) => j + 1)
          .join(",")} order by ${i === 0 ? "day" : "events"} desc limit 100`,
        args,
      ),
    ),
    query(
      `select p.slug product,i.sku,sum(i.quantity) units,count(distinct o.id) paid_orders,sum(i.quantity*i.unit_price_minor)/100.0 gross_items_aed from order_items i join orders o on o.id=i.order_id join products p on p.id=i.product_id where o.paid_at>=${since} and o.status in ('paid','refunded') and ($2='' or p.slug=$2) group by p.slug,i.sku order by units desc limit 100`,
      args,
    ),
    query(
      `select to_char(recorded at time zone 'Asia/Dubai','MM-DD HH24:MI:SS') as dubai,event,page,product,control,quantity,amount_minor/100.0 as aed from store_events where ${where} order by recorded desc limit 50`,
      args,
    ),
  ]).catch(() => null);
  if (!result)
    return (
      <main className={styles.report}>
        <Link href={"/" + locale + "/admin"}>← Studio</Link>
        <p role="alert">
          {t(
            "Reports unavailable. Check the analytics migration and database permissions.",
            "التقارير غير متاحة. تحقّق من قاعدة البيانات والصلاحيات.",
          )}
        </p>
      </main>
    );
  const [activity, sales, ...tables] = result,
    a = activity.rows[0],
    s = sales.rows[0];
  return (
    <main className={styles.report}>
      <Link href={"/" + locale + "/admin"}>← Commerce Studio</Link>
      <h1>{t("Store analytics", "تحليلات المتجر")}</h1>
      <form>
        <label>
          {t("Last days", "آخر أيام")}{" "}
          <select name="days" defaultValue={days}>
            {[1, 7, 30, 90].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>{" "}
        <input
          aria-label="Product slug"
          name="product"
          placeholder={t("Exact product slug", "رابط المنتج المختصر")}
          defaultValue={product}
        />
        <button>{t("Update report", "تحديث التقرير")}</button>
      </form>
      <div className={styles.cards}>
        {[
          [t("Sessions", "الجلسات"), a.visits],
          [t("Page views", "المشاهدات"), a.views],
          [t("WhatsApp taps", "نقرات واتساب"), a.chats],
          [t("Units added", "القطع المضافة"), a.adds],
          [t("Checkout views", "زيارات الدفع"), a.starts],
          [t("Paid orders · storewide", "الطلبات المدفوعة للمتجر"), s.orders],
          [
            t("Gross AED · storewide", "الإجمالي بالدرهم للمتجر"),
            Number(s.gross).toFixed(2),
          ],
        ].map(([label, n]) => (
          <div key={label}>
            {label}
            <strong>{n}</strong>
          </div>
        ))}
      </div>
      <p>
        {t(
          "Activity covers consenting sessions. WhatsApp counts taps only. Sales include all verified payments before refunds, regardless of consent or product filter. Refresh for new events. Ranked reports show up to 100 rows.",
          "النشاط للجلسات الموافقة فقط. واتساب يحسب النقرات. تشمل المبيعات كل المدفوعات المؤكدة قبل الاسترداد بغض النظر عن فلتر المنتج. حدّث لعرض أحدث البيانات. تظهر حتى ١٠٠ نتيجة.",
        )}
      </p>
      <h2>{t("Pixel configuration", "إعدادات التتبّع")}</h2>
      <PixelSettings values={await destinations()} ar={ar} />
      <small>
        {t(
          "IDs indicate configuration only. Verify delivery in each platform.",
          "المعرّفات تعرض الإعداد فقط. تحقّق من وصول الأحداث في كل منصة.",
        )}
      </small>
      {tables.map(({ rows }, i) => (
        <section key={i}>
          <h2>
            {groups[i]?.[ar ? 1 : 0] ||
              (i === groups.length
                ? t(
                    "Paid products before refunds",
                    "المنتجات المدفوعة قبل الاسترداد",
                  )
                : t("Latest 50 events", "آخر ٥٠ حدثاً"))}
          </h2>
          {!rows.length ? (
            <p>{t("No matching events yet.", "لا توجد أحداث مطابقة بعد.")}</p>
          ) : (
            <div className={styles.scroll}>
              <table>
                <thead>
                  <tr>
                    {Object.keys(rows[0]).map((k) => (
                      <th key={k}>{k}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, j) => (
                    <tr key={j}>
                      {Object.entries(row).map(([k, v]) => (
                        <td key={k}>
                          {k === "product" && v ? (
                            <Link
                              href={
                                "?days=" +
                                days +
                                "&product=" +
                                encodeURIComponent(String(v))
                              }
                            >
                              {String(v)}
                            </Link>
                          ) : (
                            String(v || "—")
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </main>
  );
}
