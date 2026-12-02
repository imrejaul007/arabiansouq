import { BuyingGuides } from "@/components/buying-guides";
import { browseCanonicalPath, type BrowseParams } from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { categories, isLocale, localize } from "@/lib/catalog";
import { getBrowsePage } from "@/lib/catalogue-page";
import { catalogueMetadata } from "@/lib/catalogue-seo";
import { getStoreBrands } from "@/lib/brands";
import { Catalogue } from "@/components/catalogue";
import { text } from "@/lib/site";
type Props = {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<BrowseParams>;
};
export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) return {};
  const page = await getBrowsePage(locale, await searchParams, { category });
  return catalogueMetadata(
    locale,
    localize(c.name, locale),
    localize(c.description, locale),
    `/collections/${category}`,
    page,
    { category },
  );
}
export default async function Collection({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) notFound();
  const { options, result, resetCursor } = await getBrowsePage(
    locale,
    await searchParams,
    { category },
  );
  if (resetCursor)
    redirect(
      browseCanonicalPath(`/${locale}/collections/${category}`, options, {
        category,
      }),
    );
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "EXPLORE THE COLLECTION", "اكتشف المجموعة")}
        </p>
        <h1>{localize(c.name, locale)}</h1>
        <p>{localize(c.description, locale)}</p>
      </div>
      <Catalogue
        key={JSON.stringify(options)}
        locale={locale}
        brands={await getStoreBrands()}
        products={result.products}
        options={options}
        pageInfo={result.pageInfo}
        fixedCategory={category}
      />
      <BuyingGuides category={c.id} locale={locale} />
    </section>
  );
}
