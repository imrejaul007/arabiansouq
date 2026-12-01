import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { OrderTracking } from "@/components/order-tracking";
import { text, pageMetadata } from "@/lib/site";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return isLocale(locale)
    ? {
        ...pageMetadata(
          locale,
          text(locale, "Track your order", "تتبّع طلبك"),
          "",
          "/orders/track",
        ),
        robots: { index: false, follow: false },
        referrer: "no-referrer" as const,
      }
    : {};
}
export default async function TrackPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "HERE FOR YOUR ORDER", "هنا لمتابعة طلبك")}
        </p>
        <h1>{text(locale, "Track your order.", "تتبّع طلبك.")}</h1>
      </div>
      <OrderTracking locale={locale} />
    </section>
  );
}
