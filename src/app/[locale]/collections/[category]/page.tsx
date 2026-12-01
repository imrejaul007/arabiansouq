import {
  browseOptions,
  browseQuery,
  browseSort,
  type BrowseParams,
} from "@/lib/browse";
import { notFound } from "next/navigation";
import { categories, isLocale, localize } from "@/lib/catalog";
import { getCatalogPage } from "@/lib/store-catalog";
import { getStoreBrands } from "@/lib/brands";
import { Catalogue } from "@/components/catalogue";
import { pageMetadata, text } from "@/lib/site";
type Props = {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<BrowseParams>;
};
export async function generateMetadata({ params }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) return {};
  return pageMetadata(
    locale,
    localize(c.name, locale),
    localize(c.description, locale),
    `/collections/${category}`,
  );
}
export default async function Collection({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) notFound();
  const options = browseOptions(await searchParams, { category });
  const result = await getCatalogPage({
    locale,
    first: 24,
    query: browseQuery(options),
    after: options.after,
    ...browseSort(options),
  });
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
    </section>
  );
}
