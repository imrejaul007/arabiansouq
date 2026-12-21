import { chatNumber } from "@/lib/enquiry-chat";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCatalog } from "@/lib/store-catalog";
import { Wishlist } from "@/components/bag";
import { pageMetadata, text } from "@/lib/site";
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
          text(locale, "Your favourites", "مفضّلاتك"),
          "",
          "/wishlist",
        ),
        robots: { index: false, follow: false },
      }
    : {};
}
export default async function WishlistPage({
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
          {text(locale, "SAVED FOR A LITTLE LATER", "لوقتٍ آخر")}
        </p>
        <h1>{text(locale, "The pieces you love.", "القطع التي تحبّها.")}</h1>
      </div>
      <Wishlist
        whatsapp={chatNumber(process.env.PUBLIC_WHATSAPP_NUMBER)}
        locale={locale}
        products={await getCatalog(locale, 50)}
      />
    </section>
  );
}
