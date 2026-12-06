import { GuideLinks } from "@/components/collection-guide-links";
import Link from "next/link";
import { giftBuyingChapters, giftBuyingBase } from "@/lib/content/gift-buying";
import { collectionGiftCopy } from "@/lib/content/gift-collections";
import { getGiftGuide, giftGuidePath } from "@/lib/gift-guides";
import { BuyingGuides } from "@/components/buying-guides";
import {
  browseOptions,
  scopedBrowseHref,
  isIndexableBrowse,
  type BrowseParams,
} from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { categories, isLocale } from "@/lib/catalog";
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
    collectionGiftCopy[c.id].title[locale],
    collectionGiftCopy[c.id].description[locale],
    `/collections/${category}`,
    page,
    { category },
  );
}
export default async function Collection({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) notFound();
  const search = await searchParams;
  const path = `/${locale}/collections/${category}`;
  const fixed = { category };
  if (search.apply === "filters")
    redirect(scopedBrowseHref(path, browseOptions(search, fixed), fixed));
  const { options, result, resetCursor } = await getBrowsePage(
    locale,
    search,
    fixed,
  );
  if (resetCursor) redirect(scopedBrowseHref(path, options, fixed));
  const copy = collectionGiftCopy[c.id];
  const guidebookChapter = giftBuyingChapters.find(
    (chapter) =>
      chapter.slug ===
      (
        {
          fashion: "clothing",
          fragrance: "fragrance",
          oud: "fragrance",
          jewellery: "jewellery",
          gifts: "presentation",
        } as const
      )[c.id],
  );
  return (
    <section className="container page-section">
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "EXPLORE THE COLLECTION", "اكتشف المجموعة")}
        </p>
        <h1>{copy.title[locale]}</h1>
        <p>{copy.description[locale]}</p>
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
      {!options.after && isIndexableBrowse(options, { category }) && (
        <section
          className="prose-card"
          id="gift-buying-advice"
          aria-labelledby="collection-gift-heading"
        >
          <h2 id="collection-gift-heading">{copy.heading[locale]}</h2>
          {copy.sections.map((section) => (
            <div key={section.title.en}>
              <h3>{section.title[locale]}</h3>
              <p>{section.body[locale]}</p>
            </div>
          ))}
          <ul>
            {guidebookChapter && (
              <li>
                <Link
                  href={`/${locale}${giftBuyingBase}/${guidebookChapter.slug}`}
                >
                  {guidebookChapter.title[locale]}
                </Link>
              </li>
            )}
            {copy.guides
              .map(getGiftGuide)
              .filter((guide) => !!guide)
              .map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/${locale}${giftGuidePath(guide.slug)}`}>
                    {guide.title[locale]}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      )}
      <GuideLinks locale={locale} category={c.id} />
      <BuyingGuides category={c.id} locale={locale} />
    </section>
  );
}
