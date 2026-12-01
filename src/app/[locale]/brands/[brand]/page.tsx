import {
  browseOptions,
  browseQuery,
  browseSort,
  type BrowseParams,
} from "@/lib/browse";
import Image from "next/image";
import { cache } from "react";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getStoreBrand, getStoreBrands } from "@/lib/brands";
import { getCatalogPage } from "@/lib/store-catalog";
import { Catalogue } from "@/components/catalogue";
import { text, pageMetadata } from "@/lib/site";
const loadBrand = cache(getStoreBrand);
type Props = {
  params: Promise<{ locale: string; brand: string }>;
  searchParams: Promise<BrowseParams>;
};
export async function generateMetadata({ params }: Props) {
  const { locale, brand } = await params;
  if (!isLocale(locale)) return {};
  const b = await loadBrand(brand);
  return isLocale(locale) && b
    ? pageMetadata(
        locale,
        localize(b.name, locale),
        localize(b.description, locale),
        `/brands/${encodeURIComponent(b.id)}`,
      )
    : {};
}
export default async function Brand({ params, searchParams }: Props) {
  const { locale, brand } = await params;
  if (!isLocale(locale)) notFound();
  const [b, brands] = await Promise.all([loadBrand(brand), getStoreBrands()]);
  if (!isLocale(locale) || !b) notFound();
  const options = browseOptions(await searchParams, { brand });
  const result = await getCatalogPage({
    locale,
    first: 24,
    query: browseQuery(options),
    after: options.after,
    ...browseSort(options),
  });
  return (
    <>
      <section className="brand-hero">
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
          <h1>{localize(b.name, locale)}</h1>
          <p>{localize(b.description, locale)}</p>
        </div>
        <div className="brand-hero-image">
          <Image
            src={b.image}
            alt={localize(b.name, locale)}
            fill
            priority
            sizes="(max-width:600px) 100vw,50vw"
          />
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(locale, "THE COLLECTION", "المجموعة")}
            </p>
            <h2>{localize(b.tagline, locale)}</h2>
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
      </section>
    </>
  );
}
