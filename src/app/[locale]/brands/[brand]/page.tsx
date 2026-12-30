import {
  CatalogueInterruption,
  catalogueUnavailable,
  unavailableMetadata,
} from "@/components/catalogue-interruption";
import { CatalogueReferences } from "@/components/catalogue-references";
import { houseProfile } from "@/lib/house-profiles";
import { collectionGuides, guidePath } from "@/lib/collection-guides";
import { DiscoverySchema } from "@/components/discovery-schema";
import { isIndexableBrowse } from "@/lib/browse";
import {
  browseOptions,
  scopedBrowseHref,
  type BrowseParams,
} from "@/lib/browse";
import Image from "next/image";
import Link from "next/link";
import { getGiftGuide, giftGuidePath } from "@/lib/gift-guides";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getStoreBrand, getStoreBrands } from "@/lib/brands";
import { getBrowsePage } from "@/lib/catalogue-page";
import { catalogueMetadata } from "@/lib/catalogue-seo";
import { Catalogue } from "@/components/catalogue";
import { text } from "@/lib/site";
const loadBrand = cache(getStoreBrand);
const brandGuideSlugs = new Map([
  ["al-mutalib", "for-oud-lovers"],
  ["10-stone", "for-the-bride"],
  ["al-rida", "for-sister"],
  ["arabian-souq", "for-family"],
]);
type Props = {
  params: Promise<{ locale: string; brand: string }>;
  searchParams: Promise<BrowseParams>;
};
export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, brand } = await params;
  if (!isLocale(locale)) return {};
  const b = await loadBrand(brand).catch(catalogueUnavailable);
  if (b === null) return unavailableMetadata;
  if (!b) return {};
  const page = await getBrowsePage(locale, await searchParams, { brand }).catch(
    catalogueUnavailable,
  );
  if (!page) return unavailableMetadata;
  return catalogueMetadata(
    locale,
    localize(houseProfile(brand)?.title ?? b.name, locale),
    localize(houseProfile(brand)?.summary ?? b.description, locale),
    `/brands/${encodeURIComponent(b.id)}`,
    page,
    { brand },
    Boolean(houseProfile(brand)),
  );
}
export default async function Brand({ params, searchParams }: Props) {
  const { locale, brand } = await params;
  if (!isLocale(locale)) notFound();
  const data = await Promise.all([loadBrand(brand), getStoreBrands()]).catch(
    catalogueUnavailable,
  );
  if (!data) return <CatalogueInterruption locale={locale} />;
  const [b, brands] = data;
  if (!isLocale(locale) || !b) notFound();
  const search = await searchParams;
  const path = `/${locale}/brands/${encodeURIComponent(brand)}`;
  const fixed = { brand };
  if (search.apply === "filters")
    redirect(scopedBrowseHref(path, browseOptions(search, fixed), fixed));
  const browse = await getBrowsePage(locale, search, fixed).catch(
    catalogueUnavailable,
  );
  if (!browse) return <CatalogueInterruption locale={locale} />;
  const { options, result, resetCursor } = browse;
  if (resetCursor) redirect(scopedBrowseHref(path, options, fixed));
  const profile = houseProfile(brand);
  const landing = !options.after && isIndexableBrowse(options, fixed);
  const displayCatalogue = !profile || !landing || result.products.length > 0;
  const guide = getGiftGuide(brandGuideSlugs.get(b.id) ?? "");
  return (
    <>
      <section className="brand-hero retail-brand-hero">
        <div className="brand-hero-copy">
          <p className="eyebrow">
            {text(
              locale,
              "A HOUSE OF ARABIAN SOUQ",
              "إحدى علامات السوق العربي",
            )}
          </p>
          {brand === "al-mutalib" && (
            <Image
              className="approved-logo"
              src="/images/al-mutalib-logo.png"
              alt="Al Mutalib"
              width={100}
              height={66}
            />
          )}
          <h1>{localize(profile?.title ?? b.name, locale)}</h1>
          <p>{localize(profile?.summary ?? b.description, locale)}</p>
          {guide && (
            <Link
              className="text-link"
              href={`/${locale}${giftGuidePath(guide.slug)}`}
            >
              {guide.title[locale]}
            </Link>
          )}
        </div>
        <div className="brand-hero-image">
          <Image
            src={b.image}
            alt={localize(b.name, locale)}
            fill
            preload
            sizes="(max-width:600px) 100vw,50vw"
          />
        </div>
      </section>
      <section className="container section">
        {landing && (
          <DiscoverySchema
            locale={locale}
            path={"/brands/" + brand}
            title={(profile?.title ?? b.name)[locale]}
            description={(profile?.summary ?? b.description)[locale]}
            brand={b}
            products={displayCatalogue ? result.products : []}
          />
        )}
        {!displayCatalogue && (
          <CatalogueReferences products={result.products} locale={locale} />
        )}
        {displayCatalogue ? (
          <>
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {text(locale, "THE COLLECTION", "المجموعة")}
                </p>
                <h2>{text(locale, "Shop products", "تسوّق المنتجات")}</h2>
              </div>
            </div>
            <Catalogue
              key={JSON.stringify(options)}
              locale={locale}
              products={result.products}
              options={options}
              pageInfo={result.pageInfo}
              fixedBrand={brand}
              brands={brands.map(({ id, name }) => ({ id, name }))}
            />
          </>
        ) : (
          <p>
            <Link
              className="text-link"
              href={"/" + locale + "/contact?topic=gift-advice#gift-enquiry"}
            >
              {text(
                locale,
                "Ask about current options",
                "استفسر عن الخيارات الحالية",
              )}
            </Link>
            {" · "}
            <Link
              className="text-link"
              href={
                result.products.length
                  ? "/" + locale + "/shop?brand=" + encodeURIComponent(brand)
                  : "/" + locale + "/shop"
              }
            >
              {text(locale, "Browse catalogue details", "تصفّح تفاصيل الكتالوج")}
            </Link>
          </p>
        )}
        {profile && landing && (
          <section className="prose-card">
            {profile.sections.map((x) => (
              <div key={x.heading.en}>
                <h2>{x.heading[locale]}</h2>
                <p>{x.body[locale]}</p>
              </div>
            ))}
            <ul>
              {collectionGuides
                .filter((g) => profile.types.includes(g.type))
                .map((g) => (
                  <li key={g.type}>
                    <Link
                      className="text-link"
                      href={"/" + locale + guidePath(g)}
                    >
                      {g.title[locale]}
                    </Link>
                  </li>
                ))}
            </ul>
            <Link className="text-link" href={"/" + locale + "/brands"}>
              {text(locale, "Compare our houses", "قارن بين علاماتنا")}
            </Link>
          </section>
        )}
      </section>
    </>
  );
}
