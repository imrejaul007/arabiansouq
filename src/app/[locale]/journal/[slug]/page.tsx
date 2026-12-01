import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  categories,
  getProduct,
  isLocale,
  localize,
  type Product,
} from "@/lib/catalog";
import { getCommerceStatus } from "@/lib/commerce";
import { getStoreBrand } from "@/lib/brands";
import { getCatalog } from "@/lib/store-catalog";
import { getGuide, getGuideStructuredData, guides } from "@/lib/editorial";
import { getSiteUrl, pageMetadata, safeJsonLd, text } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return ["ar", "en"].flatMap((locale) =>
    guides.map((guide) => ({ locale, slug: guide.slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(locale) || !guide) return {};
  return pageMetadata(
    locale,
    localize(guide.title, locale),
    localize(guide.excerpt, locale),
    `/journal/${guide.slug}`,
    {
      image: guide.image,
      imageAlt: localize(guide.title, locale),
      type: "article",
    },
  );
}

export default async function JournalArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(locale) || !guide) notFound();
  const category = categories.find((item) => item.id === guide.category)!;
  const brandId =
    guide.category === "fashion"
      ? "al-rida"
      : guide.category === "jewellery"
        ? "10-stone"
        : guide.category === "gifts"
          ? "arabian-souq"
          : "al-mutalib";
  const preview = !getCommerceStatus().configured;
  // Optional recommendations must not hide editorial content during a database outage.
  const [brand, relatedProducts] = await Promise.all([
    getStoreBrand(brandId).catch(() => undefined),
    preview
      ? Promise.resolve(
          guide.relatedProducts.flatMap((handle) => {
            const product = getProduct(handle);
            return product ? [product] : [];
          }),
        )
      : getCatalog(locale, 4, `category:${guide.category}`).catch(
          (): Product[] => [],
        ),
  ]);

  return (
    <article className="container prose-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            getGuideStructuredData(guide, locale, getSiteUrl()),
          ),
        }}
      />
      <nav
        className="breadcrumbs"
        aria-label={text(locale, "Breadcrumb", "مسار التصفّح")}
      >
        <Link href={`/${locale}`}>{text(locale, "Home", "الرئيسية")}</Link>
        <span>/</span>
        <Link href={`/${locale}/journal`}>
          {text(locale, "The journal", "المجلّة")}
        </Link>
      </nav>
      <header className="page-intro">
        <p className="eyebrow">
          {localize(category.name, locale)} · {guide.readingMinutes}{" "}
          {text(locale, "MIN READ", "دقائق للقراءة")}
        </p>
        <h1>{localize(guide.title, locale)}</h1>
        <p>{localize(guide.excerpt, locale)}</p>
      </header>
      <div className="article-cover">
        <Image
          src={guide.image}
          alt={localize(category.name, locale)}
          fill
          sizes="(max-width: 850px) 100vw, 800px"
        />
      </div>
      {guide.sections.map((section, index) => (
        <section
          key={section.heading.en}
          aria-labelledby={`guide-section-${index}`}
        >
          <h2 id={`guide-section-${index}`}>
            {localize(section.heading, locale)}
          </h2>
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{localize(paragraph, locale)}</p>
          ))}
        </section>
      ))}
      <aside className="prose-card" aria-labelledby="related-collection-title">
        <p className="eyebrow">
          {text(locale, "CONTINUE EXPLORING", "واصل الاستكشاف")}
        </p>
        <h2 id="related-collection-title">
          {text(locale, "From our collection", "من مجموعتنا")}
        </h2>
        <p>
          <Link
            className="text-link"
            href={`/${locale}/collections/${category.id}`}
          >
            {localize(category.name, locale)}
          </Link>
          {" · "}
          <Link
            className="text-link"
            href={
              brandId === "arabian-souq" || !brand
                ? `/${locale}/brands`
                : `/${locale}/brands/${encodeURIComponent(brand.id)}`
            }
          >
            {brandId === "arabian-souq" || !brand
              ? text(locale, "Meet our houses", "تعرّف إلى علاماتنا")
              : localize(brand.name, locale)}
          </Link>
        </p>
        {relatedProducts.length > 0 && (
          <>
            {preview && (
              <p>
                {text(
                  locale,
                  "These design previews illustrate the collection. Their prices, images and specifications are not final offers.",
                  "توضّح هذه المعاينات التصميمية المجموعة المقترحة. أسعارها وصورها ومواصفاتها ليست عروضاً نهائية.",
                )}
              </p>
            )}
            <ul>
              {relatedProducts.map((product) => (
                <li key={product.id}>
                  <Link
                    className="text-link"
                    href={`/${locale}/products/${encodeURIComponent(product.slug)}`}
                  >
                    {localize(product.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
      <Link className="text-link" href={`/${locale}/journal`}>
        {text(locale, "Back to the journal", "العودة إلى المجلّة")}
      </Link>
    </article>
  );
}
