import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCurrentAdminSession } from "@/lib/admin";
import { inventoryRows } from "@/lib/admin/inventory";
import { InventoryCount } from "@/components/inventory-count";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Inventory | Arabian SouQ",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default async function Inventory({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (!(await getCurrentAdminSession())) redirect("/" + locale + "/admin");
  const ar = locale === "ar";
  return (
    <main className="container page-section">
      <Link className="text-link" href={"/" + locale + "/admin"}>
        {ar ? "إدارة المتجر" : "Commerce Studio"}
      </Link>
      <h1>
        {ar ? "الجرد ومراجعة المنتجات" : "Inventory and catalogue review"}
      </h1>
      <p>
        {ar
          ? "أدخل العدد شاملاً الوحدات المحجوزة. لأطقم الاستفسار، احسب الصناديق الجاهزة فقط وافصلها عن القطع المفردة. لا يفعّل الجرد الدفع. تُحتسب الأطقم المباعة بالمكونات حسب مخزون القطع."
          : "Include reserved units in each count. For enquiry sets, count only finished boxes. Record loose pieces separately. Enquiry counts do not enable checkout. Published component sets draw from their individual pieces."}
      </p>
      <InventoryCount locale={locale} rows={await inventoryRows()} />
    </main>
  );
}
