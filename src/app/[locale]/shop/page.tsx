import { browseOptions, type BrowseParams } from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getStorefrontCatalogPage } from "@/lib/storefront-catalog";
import { getStoreBrands } from "@/lib/brands";
import { text, pageMetadata } from "@/lib/site";
import { Catalogue } from "@/components/catalogue";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(
    locale,
    text(locale, "The collection", "المجموعة"),
    text(
      locale,
      "Explore Arabian fragrance, fashion, jewellery and meaningful gifts.",
      "اكتشف العطور والأزياء والمجوهرات والهدايا العربية.",
    ),
    "/shop",
  );
}
export default async function Shop({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<BrowseParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const options = browseOptions(await searchParams);
  const { q } = options;
  const result = await getStorefrontCatalogPage(
    `/${locale}/shop`,
    locale,
    options,
    redirect,
  );
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "THE ARABIAN SOUQ COLLECTION", "مجموعة السوق العربي")}
        </p>
        <h1>
          {q
            ? text(locale, "Find your next favourite.", "اكتشف مفضّلتك القادمة.")
            : text(
                locale,
                "Beautiful things. Thoughtfully chosen.",
                "أشياء جميلة. اختيرت بعناية.",
              )}
        </h1>
        <p>
          {text(
            locale,
            "Fragrance, fashion, jewellery and gifts — explore the pieces that speak to you.",
            "عطور وأزياء ومجوهرات وهدايا — اكتشف القطع التي تعبّر عنك.",
          )}
        </p>
      </div>
      <Catalogue
        key={JSON.stringify(options)}
        locale={locale}
        brands={await getStoreBrands()}
        products={result.products}
        options={options}
        pageInfo={result.pageInfo}
      />
    </section>
  );
}
