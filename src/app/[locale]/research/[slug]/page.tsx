import { buyingGuidesFor } from "@/lib/research-links";
import { guidePath } from "@/lib/collection-guides";
import Image from "next/image";
import { researchGiftLink } from "@/lib/content/gift-buying";
import Link from "next/link";
import { giftEvidenceEnquiryPath } from "@/lib/gift-evidence-questions";
import { isDatabaseConfigured } from "@/lib/db";
import { notFound } from "next/navigation";
import { isLocale, type Product } from "@/lib/catalog";
import { getStoreProduct } from "@/lib/store-catalog";
import {
  getResearchGuide,
  getResearchStructuredData,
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
  const giftLink = !isReviewedResearchGuide(guide)
    ? researchGiftLink(slug)
    : undefined;
  // Preserve existing fragment IDs when moving the direct answer above the cover.
  const answerIndex = isReviewedResearchGuide(guide)
    ? guide.sections.findIndex(
        (s) => s.paragraphs[0]?.[locale] === guide.excerpt[locale],
      )
    : -1;
  const answer = guide.sections[answerIndex];
  const sections = guide.sections
    .map((section, index) => ({ section, index }))
    .filter(({ index }) => index !== answerIndex);
  const base = getSiteUrl();
  const url = `${base}/${locale}/research/${guide.slug}`;
  const related = guide.relatedGuides.flatMap((handle) => {
    const item = getResearchGuide(handle);
    return item &&
      (isReviewedResearchGuide(item) || !isReviewedResearchGuide(guide))
      ? [item]
      : [];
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
  ).filter((p): p is Product => p !== null && !p.sample);
  const schema = getResearchStructuredData(guide, locale, base, "Arabian SouQ");
  return (
    <article className="container prose-page">
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
      )}
      <nav
        className="breadcrumbs"
        aria-label={text(locale, "Breadcrumb", "مسار التصفّح")}
      >
        <Link href={`/${locale}`}>{text(locale, "Home", "الرئيسية")}</Link>
        <span>/</span>
        <Link href={`/${locale}/research`}>
          {text(locale, "Research library", "المكتبة البحثية")}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title[locale]}</span>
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
        {schema && (
          <p>
            <Link href={`/${locale}/about`}>
              {text(locale, "By Arabian SouQ", "إعداد السوق العربي")}
            </Link>
          </p>
        )}
        {!answer && <p>{guide.excerpt[locale]}</p>}
      </header>
      {answer && (
        <section
          className="prose-card"
          aria-labelledby={`research-section-${answerIndex}`}
        >
          <h2 id={`research-section-${answerIndex}`}>
            {answer.heading[locale]}
          </h2>
          {answer.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph[locale]}</p>
          ))}
          {buyingGuidesFor(slug).map((g) => (
            <p key={g.type}>
              <Link href={`/${locale}${guidePath(g)}`}>{g.title[locale]}</Link>
            </p>
          ))}
        </section>
      )}
      {giftLink && (
        <aside
          className="prose-card"
          aria-label={text(
            locale,
            "Gift buying guidance",
            "إرشادات شراء الهدايا",
          )}
        >
          {giftLink.target && (
            <p>
              <Link href={`/${locale}${giftLink.target}`}>
                {giftLink.itemEvidence
                  ? text(
                      locale,
                      "Read the related buying guidance",
                      "اقرأ إرشادات الشراء ذات الصلة",
                    )
                  : text(
                      locale,
                      "Read the published answer to this question",
                      "اقرأ الإجابة المنشورة عن هذا السؤال",
                    )}
              </Link>
            </p>
          )}
          {giftLink.itemEvidence && isDatabaseConfigured() && (
            <p>
              <Link
                href={`/${locale}${giftEvidenceEnquiryPath(guide.slug)}#gift-enquiry`}
              >
                {text(
                  locale,
                  "Ask about the exact item or order terms",
                  "استفسر عن القطعة المحدّدة أو شروط الطلب",
                )}
              </Link>
            </p>
          )}
        </aside>
      )}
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
      <nav
        className="prose-card"
        aria-label={text(locale, "In this guide", "في هذا الدليل")}
      >
        <strong>{text(locale, "In this guide", "في هذا الدليل")}</strong>
        <ol>
          {sections.map(({ section, index: i }) => (
            <li key={i}>
              <a href={"#research-section-" + i}>{section.heading[locale]}</a>
            </li>
          ))}
          <li>
            <a href="#research-references">
              {text(locale, "Sources", "المصادر")}
            </a>
          </li>
        </ol>
      </nav>
      {sections.map(({ section, index }) => (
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
            {text(locale, "Related products", "المنتجات ذات الصلة")}
          </h2>
          <p>
            {text(
              locale,
              "Check the product page for available sizes and current stock.",
              "راجع صفحة المنتج لمعرفة الأحجام المتاحة والمخزون الحالي.",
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
