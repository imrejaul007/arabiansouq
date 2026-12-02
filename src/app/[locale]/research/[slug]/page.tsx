import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getStoreProduct } from "@/lib/store-catalog";
import {
  getResearchGuide,
  getResearchGroup,
  isReviewedResearchGuide,
} from "@/lib/research-library";
import {
  getSiteUrl,
  launchReady,
  pageMetadata,
  safeJsonLd,
  text,
} from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getResearchGuide(slug);
  if (!isLocale(locale) || !guide) return {};
  return {
    ...pageMetadata(
      locale,
      guide.title[locale],
      guide.excerpt[locale],
      `/research/${guide.slug}`,
      { image: guide.image, imageAlt: guide.title[locale], type: "article" },
    ),
    robots: {
      index: launchReady() && isReviewedResearchGuide(guide),
      follow: launchReady(),
    },
  };
}

export default async function ResearchArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = getResearchGuide(slug);
  if (!isLocale(locale) || !guide) notFound();
  const base = getSiteUrl();
  const url = `${base}/${locale}/research/${guide.slug}`;
  const related = guide.relatedGuides.flatMap((handle) => {
    const item = getResearchGuide(handle);
    return item ? [item] : [];
  });
  const linkedProducts = (
    await Promise.all(
      guide.relatedProducts.map(async (productSlug) => {
        try {
          return await getStoreProduct(productSlug, locale);
        } catch {
          // Nonessential cross-links must not take an independent guide offline.
          return null;
        }
      }),
    )
  ).filter((product) => product !== null && !product.sample);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title[locale],
    description: guide.excerpt[locale],
    inLanguage: locale,
    url,
    image: new URL(guide.image, base).toString(),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    publisher: { "@id": `${base}#organization` },
  };
  return (
    <article className="container prose-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <nav
        className="breadcrumbs"
        aria-label={text(locale, "Breadcrumb", "مسار التصفّح")}
      >
        <Link href={`/${locale}`}>{text(locale, "Home", "الرئيسية")}</Link>
        <span>/</span>
        <Link href={`/${locale}/research`}>
          {text(locale, "Research library", "المكتبة البحثية")}
        </Link>
      </nav>
      <header className="page-intro">
        <p className="eyebrow">
          {getResearchGroup(guide.topic)?.title[locale]}
          {!isReviewedResearchGuide(guide) && (
            <>
              {" "}
              ·{" "}
              {text(locale, "EDITORIAL RESEARCH DRAFT", "مسودة بحثية للمراجعة")}
            </>
          )}
        </p>
        <h1>{guide.title[locale]}</h1>
        <p>{guide.excerpt[locale]}</p>
      </header>
      <div className="article-cover">
        <Image
          src={guide.image}
          alt={text(
            locale,
            "Editorial category illustration",
            "صورة توضيحية للمقال",
          )}
          fill
          sizes="(max-width: 850px) 100vw, 800px"
        />
      </div>
      {guide.sections.map((section, index) => (
        <section key={index} aria-labelledby={`research-section-${index}`}>
          <h2 id={`research-section-${index}`}>{section.heading[locale]}</h2>
          {section.paragraphs.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{paragraph[locale]}</p>
          ))}
        </section>
      ))}
      <section aria-labelledby="research-references">
        <h2 id="research-references">
          {text(locale, "Research references", "المصادر البحثية")}
        </h2>
        <p>
          {text(
            locale,
            "These references support the stated background, not the availability, sourcing or safety of any particular Arabian SouQ product.",
            "تدعم هذه المصادر المعلومات العامة ولا تثبت توفر أي منتج في السوق العربي أو منشأه أو سلامته.",
          )}
        </p>
        <ul>
          {guide.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer" target="_blank">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      {linkedProducts.length > 0 && (
        <aside
          className="prose-card"
          aria-labelledby="research-related-products"
        >
          <h2 id="research-related-products">
            {text(
              locale,
              "Relevant oud products",
              "منتجات العود ذات الصلة",
            )}
          </h2>
          <p>
            {text(
              locale,
              "Check exact size and stock before planning a gift. A product link is not a promise of availability.",
              "تحقق من الوزن والمخزون الفعلي قبل التخطيط للهدية. وجود رابط للمنتج لا يضمن توفره.",
            )}
          </p>
          <ul>
            {linkedProducts.map((product) => (
              <li key={product.id}>
                <Link
                  className="text-link"
                  href={`/${locale}/products/${product.slug}`}
                >
                  {product.name[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <aside className="prose-card" aria-labelledby="research-related">
        <h2 id="research-related">
          {text(locale, "Read related guides", "اقرأ أدلة ذات صلة")}
        </h2>
        <ul>
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                className="text-link"
                href={`/${locale}/research/${item.slug}`}
              >
                {item.title[locale]}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          <Link
            className="text-link"
            href={`/${locale}/collections/${guide.category}`}
          >
            {text(locale, "Explore the collection", "اكتشف المجموعة")}
          </Link>
        </p>
      </aside>
      <Link className="text-link" href={`/${locale}/research`}>
        {text(locale, "Back to research library", "العودة إلى المكتبة البحثية")}
      </Link>
    </article>
  );
}
