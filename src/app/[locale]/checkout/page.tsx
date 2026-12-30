import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import { Checkout } from "@/components/checkout";
import { text, pageMetadata, getSiteUrl } from "@/lib/site";
export const dynamic = "force-dynamic";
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
          text(locale, "Checkout", "إتمام الطلب"),
          "",
          "/checkout",
        ),
        robots: { index: false, follow: false },
        referrer: "no-referrer" as const,
      }
    : {};
}
export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const configuration = await checkoutConfiguration().catch(() => {
    console.error(
      "Checkout configuration unavailable. Payment remains disabled.",
    );
    return { checkoutEnabled: false, countries: [] as string[] };
  });
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "A LITTLE CLOSER TO YOURS", "خطوة أقرب إليك")}
        </p>
        <h1>{text(locale, "Your checkout.", "إتمام طلبك.")}</h1>
      </div>
      <Checkout
        locale={locale}
        enabled={configuration.checkoutEnabled}
        countries={configuration.countries}
        orderOrigin={getSiteUrl()}
      />
    </section>
  );
}
