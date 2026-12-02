import { browseCanonicalPath, type BrowseParams } from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getBrowsePage } from "@/lib/catalogue-page";
import { catalogueMetadata } from "@/lib/catalogue-seo";
import { getStoreBrands } from "@/lib/brands";
import { text } from "@/lib/site";
import { Catalogue } from "@/components/catalogue";
export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<BrowseParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = await getBrowsePage(locale, await searchParams);
  return catalogueMetadata(
    locale,
    text(
      locale,
      "Shop Arabian fragrances, oud, fashion and gifts",
      "تسوّق العطور العربية والعود والأزياء والهدايا",
    ),
    text(
      locale,
      "Explore Arabian fragrance, fashion, jewellery and meaningful gifts.",
      "اكتشف العطور والأزياء والمجوهرات والهدايا العربية.",
    ),
    "/shop",
    page,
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
  const { options, result, resetCursor } = await getBrowsePage(
    locale,
    await searchParams,
  );
  if (resetCursor) redirect(browseCanonicalPath(`/${locale}/shop`, options));
  const { q } = options;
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
                "Shop Arabian fragrances, oud, fashion and gifts",
                "تسوّق العطور العربية والعود والأزياء والهدايا",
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
