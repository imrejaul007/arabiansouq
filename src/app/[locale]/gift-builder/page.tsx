import { Ideas } from "@/components/shopping";
import { briefText } from "@/lib/shopping";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, type Locale } from "@/lib/catalog";
import { builderPage, builderCategories } from "@/lib/builder-page";
import { GiftBuilder } from "@/components/gift-builder";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
const builderProducts = cache(async (locale: Locale) => {
  const groups = await Promise.all(
    builderCategories.map((category) => builderPage(locale, category)),
  );
  return {
    products: groups.flatMap((g) => g.products),
    cursors: Object.fromEntries(groups.map((g) => [g.category, g.next])),
  };
});
type BuilderProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ params, searchParams }: BuilderProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const [commercialReady, inventory] = await Promise.all([
    isStoreIndexable(),
    builderProducts(locale),
  ]);
  const indexable =
    commercialReady &&
    inventory.products.length > 0 &&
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
  const inventory = (await isStoreIndexable())
    ? await builderProducts(locale)
    : null;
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
      {inventory &&
        (inventory.products.length > 0 ||
          Object.values(inventory.cursors).some(Boolean)) && (
          <GiftBuilder locale={locale} {...inventory} />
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
