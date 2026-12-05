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
  const b = await loadBrand(brand);
  if (!b) return {};
  const page = await getBrowsePage(locale, await searchParams, { brand });
  return catalogueMetadata(
    locale,
    localize(b.name, locale),
    localize(b.description, locale),
    `/brands/${encodeURIComponent(b.id)}`,
    page,
    { brand },
  );
}
export default async function Brand({ params, searchParams }: Props) {
  const { locale, brand } = await params;
  if (!isLocale(locale)) notFound();
  const [b, brands] = await Promise.all([loadBrand(brand), getStoreBrands()]);
  if (!isLocale(locale) || !b) notFound();
  const search = await searchParams;
  const path = `/${locale}/brands/${encodeURIComponent(brand)}`;
  const fixed = { brand };
  if (search.apply === "filters")
    redirect(scopedBrowseHref(path, browseOptions(search, fixed), fixed));
  const { options, result, resetCursor } = await getBrowsePage(
    locale,
    search,
    fixed,
  );
  if (resetCursor) redirect(scopedBrowseHref(path, options, fixed));
  const guide = getGiftGuide(brandGuideSlugs.get(b.id) ?? "");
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
