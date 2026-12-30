import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { Bag } from "@/components/bag";
import { checkoutConfiguration } from "@/lib/commerce/settings";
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
          text(locale, "Your bag", "حقيبتك"),
          "",
          "/cart",
        ),
        robots: { index: false, follow: false },
      }
    : {};
}
export default async function CartPage({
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
          {text(locale, "A COLLECTION OF YOUR OWN", "مجموعة تخصّك")}
        </p>
        <h1>{text(locale, "Your shopping bag.", "حقيبة تسوّقك.")}</h1>
      </div>
      <Bag
        phone={process.env.PUBLIC_WHATSAPP_NUMBER || "+971503764345"}
        locale={locale}
        checkoutEnabled={await checkoutConfiguration()
          .then((status) => status.checkoutEnabled)
          .catch(() => false)}
      />
    </section>
  );
}
