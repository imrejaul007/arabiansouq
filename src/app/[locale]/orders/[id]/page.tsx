import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { OrderTracking } from "@/components/order-tracking";
import { text } from "@/lib/site";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Order | Arabian SouQ",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};
export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, id } = await params,
    query = await searchParams;
  if (
    !isLocale(locale) ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-[1-8][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(
      id,
    )
  )
    notFound();
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "YOUR ARABIAN SOUQ ORDER", "طلبك من السوق العربي")}
        </p>
        <h1>{text(locale, "Your order.", "طلبك.")}</h1>
      </div>
      <OrderTracking
        locale={locale}
        initialIdentifier={id}
        initialToken={typeof query.token === "string" ? query.token : ""}
      />
    </section>
  );
}
