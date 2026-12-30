import {
  CatalogueInterruption,
  catalogueUnavailable,
  unavailableMetadata,
} from "@/components/catalogue-interruption";
import Image from "next/image";
import { CatalogueReferences } from "@/components/catalogue-references";
import { DiscoverySchema } from "@/components/discovery-schema";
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
import {
  giftProductTypeLabels,
  giftProductTypes,
  giftTypeCategory,
} from "@/lib/gifting";
type Props = {
  params: Promise<{ locale: string; category: string }>;
  searchParams: Promise<BrowseParams>;
};
export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const c = categories.find((c) => c.id === category);
  if (!isLocale(locale) || !c) return {};
  const page = await getBrowsePage(locale, await searchParams, {
    category,
  }).catch(catalogueUnavailable);
  if (!page) return unavailableMetadata;
  return catalogueMetadata(
    locale,
    collectionGiftCopy[c.id].title[locale],
    collectionGiftCopy[c.id].description[locale],
    `/collections/${category}`,
    page,
    { category },
    true,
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
  const browse = await getBrowsePage(locale, search, fixed).catch(
    catalogueUnavailable,
  );
  if (!browse) return <CatalogueInterruption locale={locale} />;
  const { options, result, resetCursor } = browse;
  if (resetCursor) redirect(scopedBrowseHref(path, options, fixed));
  const landing = !options.after && isIndexableBrowse(options, fixed);
  const displayCatalogue = !landing || result.products.length > 0;
  const brands = displayCatalogue
    ? await getStoreBrands().catch(catalogueUnavailable)
    : [];
  if (!brands) return <CatalogueInterruption locale={locale} />;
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
      <div className={landing ? "collection-intro" : "page-intro"}>
        {landing && (
          <div className="collection-art">
            <Image
              src={c.image}
              alt=""
              fill
              preload
              sizes="(max-width:700px) 92vw,35vw"
            />
          </div>
        )}
        <div>
          <p className="eyebrow">
            {text(locale, "SHOP THE COLLECTION", "تسوّق المجموعة")}
          </p>
          <h1>{copy.title[locale]}</h1>
          <p>{copy.description[locale]}</p>
          {landing && !displayCatalogue && (
            <Link
              className="text-link"
              href={`/${locale}/contact?topic=gift-advice#gift-enquiry`}
            >
              {text(locale, "Ask about availability", "استفسر عن التوفّر")}
            </Link>
          )}
        </div>
      </div>
      {landing && (
        <DiscoverySchema
          locale={locale}
          path={"/collections/" + category}
          title={copy.title[locale]}
          description={copy.description[locale]}
          products={displayCatalogue ? result.products : []}
        />
      )}
      {landing && (
        <nav
          className="retail-quick-filters"
          aria-label={text(
            locale,
            "Shop by product type",
            "تسوّق حسب نوع المنتج",
          )}
        >
          {giftProductTypes
            .filter((type) => giftTypeCategory[type] === c.id)
            .map((type) => (
              <Link key={type} href={path + "?type=" + type}>
                {giftProductTypeLabels[type][locale]}
              </Link>
            ))}
        </nav>
      )}
      {displayCatalogue ? (
        <Catalogue
          key={JSON.stringify(options)}
          locale={locale}
          brands={brands}
          products={result.products}
          options={options}
          pageInfo={result.pageInfo}
          fixedCategory={category}
        />
      ) : (
        <CatalogueReferences locale={locale} products={result.products} />
      )}
      {landing && !result.products.length && (
        <nav className="collection-options">
          <p>
            {text(
              locale,
              "No items in this collection are currently listed for sale.",
              "لا توجد قطع معروضة للبيع في هذه المجموعة حالياً.",
            )}
          </p>
          <Link
            className="text-link"
            href={`/${locale}/ramadan-gifts#gift-concepts`}
          >
            {text(
              locale,
              "Explore gift box ideas",
              "تصفّح أفكار صناديق الهدايا",
            )}
          </Link>
          <Link className="text-link" href={`/${locale}/shop`}>
            {text(locale, "Browse the catalogue", "تصفّح الكتالوج")}
          </Link>
        </nav>
      )}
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
      {landing && (
        <p className="prose-card">
          <Link className="text-link" href={"/" + locale + "/international"}>
            {text(
              locale,
              "International shopping and country-specific buying advice",
              "دليل التسوق الدولي ونصائح الشراء حسب البلد",
            )}
          </Link>
        </p>
      )}
      {landing && (
        <p className="prose-card">
          <Link href={`/${locale}/answers#gift-decisions`}>
            {text(
              locale,
              "What to check before requesting a gift quote",
              "ما الذي تتأكد منه قبل طلب عرض سعر للهدايا؟",
            )}
          </Link>
        </p>
      )}
      <GuideLinks locale={locale} category={c.id} />
      <BuyingGuides category={c.id} locale={locale} />
    </section>
  );
}
