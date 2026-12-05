import { Ideas } from "@/components/shopping";
import { briefText } from "@/lib/shopping";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, type Locale } from "@/lib/catalog";
import { getCatalogPage } from "@/lib/store-catalog";
import { GiftBuilder } from "@/components/gift-builder";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
const builderProducts = cache(async (locale: Locale) => {
  const groups = await Promise.all(
    ["fragrance", "oud", "jewellery", "fashion", "gifts"].map((category) =>
      getCatalogPage({
        locale,
        first: 12,
        query: `category:${category}`,
        availableOnly: true,
        includeVariants: true,
        excludeGiftSets: true,
      }),
    ),
  );
  return groups
    .flatMap((group) => group.products)
    .map((product) => ({
      ...product,
      variants: product.variants.filter(
        (variant) =>
          variant.inventoryMode !== "components" &&
          variant.available &&
          variant.price > 0,
      ),
    }))
    .filter(
      (product) =>
        !product.sample &&
        product.gifting?.productType !== "gift-set" &&
        product.variants.length > 0,
    );
});
type BuilderProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ params, searchParams }: BuilderProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const [commercialReady, products] = await Promise.all([
    isStoreIndexable(),
    builderProducts(locale),
  ]);
  const indexable =
    commercialReady &&
    products.length > 0 &&
    Object.keys(await searchParams).length === 0;
  return {
    ...pageMetadata(
      locale,
      text(locale, "Create your gift", "كوّن هديتك"),
      text(
        locale,
        "Choose individual fragrance, oud, jewellery, clothing and tasbih pieces for a personal gift selection.",
        "اختر قطعاً منفردة من العطور والعود والمجوهرات والأزياء والسبح لتشكيل هدية شخصية.",
      ),
      "/gift-builder",
    ),
    robots: { index: indexable, follow: launchReady() },
  };
}
export default async function Builder({ params, searchParams }: BuilderProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const products = (await isStoreIndexable())
    ? await builderProducts(locale)
    : [];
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
      {products.length > 0 && (
        <GiftBuilder locale={locale} products={products} />
      )}
      <Ideas locale={locale} />
      <GiftEnquiry
        locale={locale}
        service="gift-builder"
        initialMessage={briefText(locale, "box", await searchParams)}
        received={(await searchParams).enquiry === "received"}
      />
    </section>
  );
}
