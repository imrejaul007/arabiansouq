import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCatalog } from "@/lib/store-catalog";
import { getCommerceStatus } from "@/lib/commerce";
import { getStoreProduct } from "@/lib/store-catalog";
import { GiftBuilder } from "@/components/gift-builder";
import { text, pageMetadata } from "@/lib/site";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return isLocale(locale)
    ? pageMetadata(
        locale,
        text(locale, "Create your gift", "كوّن هديتك"),
        text(
          locale,
          "Bring fragrance, jewellery and fashion together in a personal selection.",
          "اجمع العطر والمجوهرات والأزياء في اختيارات شخصيّة.",
        ),
        "/gift-builder",
      )
    : {};
}
export default async function Builder({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [fragrance, oud, jewellery, fashion] = await Promise.all(
    ["fragrance", "oud", "jewellery", "fashion"].map((category) =>
      getCatalog(locale, 6, `product_type:${category}`),
    ),
  );
  // The fragrance step supports oud as well. Balance both categories, and fill
  // spare places from the other when one category has fewer available pieces.
  const scentChoices = [...fragrance.slice(0, 3), ...oud.slice(0, 3)];
  for (const product of [...fragrance.slice(3), ...oud.slice(3)]) {
    if (scentChoices.length === 6) break;
    scentChoices.push(product);
  }
  let products = [...scentChoices, ...jewellery, ...fashion];
  if (getCommerceStatus().configured) {
    const detailed = await Promise.all(
      products.slice(0, 18).map((p) => getStoreProduct(p.slug, locale)),
    );
    products = detailed.filter((p) => p !== null);
  }
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "THE PERSONAL GIFT EDIT", "هدية بلمستك")}
        </p>
        <h1>
          {text(locale, "Only you could choose this.", "اختيارات تحمل بصمتك.")}
        </h1>
        <p>
          {text(
            locale,
            "Start with something they love. Add a little of you. Create a thoughtful selection from our houses.",
            "ابدأ بما يحبّون، وأضف شيئًا منك. كوّن اختيارات مميّزة من علاماتنا.",
          )}
        </p>
      </div>
      <GiftBuilder locale={locale} products={products} />
    </section>
  );
}
