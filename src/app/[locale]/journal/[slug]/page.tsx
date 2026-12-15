import { ramadanGuides } from "@/lib/content/ramadan-guides";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { categories, isLocale, localize } from "@/lib/catalog";
import { getStoreProduct } from "@/lib/store-catalog";
import { getGuideStructuredData } from "@/lib/editorial";
import { getPublishedGuides } from "@/lib/editorial-store";
import { getSiteUrl, pageMetadata, safeJsonLd, text } from "@/lib/site";
import { resolveJournalArticle } from "@/lib/journal-route";
import { GuideContent } from "@/components/guide-content";
import { ProductCard } from "@/components/product-card";

type Props = { params: Promise<{ locale: string; slug: string }> };
async function loadArticle(locale: string, slug: string) {
  const route = await resolveJournalArticle(slug);
  if (!route) notFound();
  if (route.type === "redirect") redirect(`/${locale}${route.destination}`);
  return route.guide;
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const guide = await loadArticle(locale, slug);
  return pageMetadata(
    locale,
    localize(guide.seoTitle ?? guide.title, locale),
    localize(guide.seoDescription ?? guide.excerpt, locale),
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
  if (!isLocale(locale)) notFound();
  const guide = await loadArticle(locale, slug);
  const category = categories.find((item) => item.id === guide.category)!;
  const [allGuides, productResults] = await Promise.all([
    getPublishedGuides(),
    // Optional recommendations cannot take the published article offline.
    Promise.all(
      guide.relatedProducts.map((handle) =>
        getStoreProduct(handle, locale).catch(() => null),
      ),
    ),
  ]);
  const products = productResults.filter(
    (product) => product && !product.sample,
  );
  const relatedGuides = allGuides.filter((item) =>
    guide.relatedGuides?.includes(item.slug),
  );
  // Only the store's original manuscripts carry a house byline.
  const byline = ramadanGuides.some(
    (g) =>
      g.slug === guide.slug &&
      JSON.stringify(g.sections) === JSON.stringify(guide.sections),
  )
    ? "Arabian SouQ"
    : undefined;
  return (
    <article className="container prose-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            getGuideStructuredData(guide, locale, getSiteUrl(), byline),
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
        {byline && (
          <p>
            <Link href={`/${locale}/about`}>
              {text(locale, "By Arabian SouQ", "إعداد السوق العربي")}
            </Link>
          </p>
        )}
        <p>{localize(guide.excerpt, locale)}</p>
        {guide.updatedAt && (
          <p className="article-date">
            {text(locale, "Updated", "آخر تحديث")}{" "}
            <time dateTime={guide.updatedAt}>
              {new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Dubai",
              }).format(new Date(guide.updatedAt))}
            </time>
          </p>
        )}
      </header>
      <div className="article-cover">
        <Image
          src={guide.image}
          alt=""
          fill
          sizes="(max-width: 850px) 100vw, 800px"
          priority
        />
      </div>
      {(guide.sections.length > 1 || Boolean(guide.sources?.length)) && (
        <nav
          className="prose-card article-contents"
          aria-label={text(locale, "In this guide", "في هذا الدليل")}
        >
          <strong>{text(locale, "In this guide", "في هذا الدليل")}</strong>
          <ol>
            {guide.sections.map((section, index) => (
              <li key={index}>
                <a href={"#guide-section-" + index}>
                  {localize(section.heading, locale)}
                </a>
              </li>
            ))}
            {Boolean(guide.sources?.length) && (
              <li>
                <a href="#journal-sources">
                  {text(locale, "Sources", "المصادر")}
                </a>
              </li>
            )}
          </ol>
        </nav>
      )}
      <GuideContent sections={guide.sections} locale={locale} />
      {!!products.length && (
        <section>
          <h2>
            {text(
              locale,
              "Explore the featured products",
              "اكتشف المنتجات المذكورة",
            )}
          </h2>
          <div className="product-grid">
            {products.map(
              (product) =>
                product && (
                  <ProductCard
                    key={product.id}
                    product={product}
                    locale={locale}
                  />
                ),
            )}
          </div>
        </section>
      )}
      {(!!guide.relatedLinks?.length || !!relatedGuides.length) && (
        <aside className="prose-card">
          <h2>
            {text(locale, "Continue planning your gift", "واصل التخطيط لهديتك")}
          </h2>
          <ul>
            {relatedGuides.map((item) => (
              <li key={item.slug}>
                <Link href={`/${locale}/journal/${item.slug}`}>
                  {localize(item.title, locale)}
                </Link>
              </li>
            ))}
            {guide.relatedLinks?.map((link) => (
              <li key={link.href}>
                <Link href={`/${locale}${link.href}`}>
                  {localize(link.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {!!guide.sources?.length && (
        <section className="article-sources" id="journal-sources">
          <h2>
            {text(
              locale,
              "Sources & further reading",
              "المصادر والقراءة الإضافية",
            )}
          </h2>
          <ul>
            {guide.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {localize(source.title, locale)}
                </a>
                <p>{localize(source.supports, locale)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Link className="text-link" href={`/${locale}/journal`}>
        {text(locale, "Back to the journal", "العودة إلى المجلّة")}
      </Link>
    </article>
  );
}
