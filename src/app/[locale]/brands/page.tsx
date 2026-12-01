import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, localize } from "@/lib/catalog";
import { getStoreBrands } from "@/lib/brands";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const hasBrands = (await getStoreBrands()).some(
    (brand) => brand.id !== "arabian-souq",
  );
  const indexable = hasBrands && (await isStoreIndexable());
  return {
    ...pageMetadata(
      locale,
      text(locale, "Our houses", "علاماتنا"),
      text(
        locale,
        "Meet Al Mutalib, 10 Stone and Al Rida.",
        "تعرّف إلى المطالب و10 ستون والرضا.",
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
  const brands = await getStoreBrands();
  return (
    <section className="container page-section">
      <div className="page-intro">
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
                <p>{localize(b.tagline, locale)}</p>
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
