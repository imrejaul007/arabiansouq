import {
  CatalogueInterruption,
  catalogueUnavailable,
  unavailableMetadata,
} from "@/components/catalogue-interruption";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getStoreBrands } from "@/lib/brands";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
import { editorialHousePaths, houseProfile } from "@/lib/house-profiles";
import { DiscoverySchema } from "@/components/discovery-schema";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const brands = await getStoreBrands().catch(catalogueUnavailable);
  if (!brands) return unavailableMetadata;
  const indexable =
    launchReady() &&
    (editorialHousePaths(brands).length > 0 ||
      (brands.some((b) => b.id !== "arabian-souq") &&
        (await isStoreIndexable().catch(catalogueUnavailable))));
  return {
    ...pageMetadata(
      locale,
      text(
        locale,
        "Arabian SouQ brands in fragrance, clothing and jewellery",
        "علامات السوق العربي للعطور والأزياء والمجوهرات",
      ),
      text(
        locale,
        "Compare our fragrance, clothing and jewellery houses and find guidance on choosing a gift.",
        "تعرّف إلى علاماتنا للعطور والأزياء والمجوهرات واختر هدية تناسب ذوق المستلم.",
      ),
      "/brands",
    ),
    robots: { index: indexable, follow: launchReady() },
  };
}
export default async function Brands({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const brands = await getStoreBrands().catch(catalogueUnavailable);
  if (!brands) return <CatalogueInterruption locale={locale} />;
  return (
    <section className="container page-section">
      <div className="collection-intro">
        <div className="collection-art">
          <Image
            src="/images/departments/courtyard.webp"
            fill
            preload
            sizes="(max-width:700px) 92vw,35vw"
            alt=""
          />
        </div>
        <div>
          <p className="eyebrow">
            {text(
              locale,
              "INDIVIDUAL STORIES. A SHARED SPIRIT.",
              "حكايات مختلفة. روحٌ واحدة.",
            )}
          </p>
          <h1>{text(locale, "Our family of houses.", "عائلة علاماتنا.")}</h1>
          <p>
            {text(
              locale,
              "Fragrance, jewellery and style. Distinct perspectives, brought together through an appreciation for beautiful everyday living.",
              "عطور ومجوهرات وأناقة. رؤى مميّزة يجمعها تقدير جمال التفاصيل اليومية.",
            )}
          </p>
        </div>
      </div>
      <DiscoverySchema
        locale={locale}
        path="/brands"
        title={text(locale, "Our family of houses.", "عائلة علاماتنا.")}
        description={text(
          locale,
          "Fragrance, jewellery and style.",
          "عطور ومجوهرات وأناقة.",
        )}
        houses={brands.filter((b) => b.id !== "arabian-souq")}
      />
      <div className="brand-grid">
        {brands
          .filter((b) => b.id !== "arabian-souq")
          .map((b) => (
            <Link
              className="brand-card"
              href={`/${locale}/brands/${encodeURIComponent(b.id)}`}
              key={b.id}
            >
              <div className="brand-card-image">
                <Image
                  src={b.image}
                  alt={localize(b.name, locale)}
                  fill
                  sizes="(max-width:720px) 90vw,33vw"
                />
              </div>
              <div className="brand-card-body">
                <span className="brand-wordmark">{b.wordmark}</span>
                <p>
                  {localize(houseProfile(b.id)?.summary ?? b.tagline, locale)}
                </p>
                <span className="text-link">
                  {text(locale, "Discover the house", "اكتشف العلامة")}
                </span>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
