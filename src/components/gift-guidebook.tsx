import Link from "next/link";
import {
  giftEvidenceEnquiryPath,
  isGiftEvidenceQuestion,
} from "@/lib/gift-evidence-questions";
import { isDatabaseConfigured } from "@/lib/db";
import type { Locale } from "@/lib/catalog";
import type { GiftGuidebook } from "@/lib/content/gift-guidebooks";
import type { GiftChapter } from "@/lib/content/gift-guide-types";
import { getSiteUrl, pageMetadata, safeJsonLd, text } from "@/lib/site";
import styles from "@/app/[locale]/ramadan-gifts/guidebook/guidebook.module.css";

export function guidebookMetadata(
  locale: Locale,
  book: GiftGuidebook,
  chapter?: GiftChapter,
) {
  const item = chapter ?? book;
  return pageMetadata(
    locale,
    item.title[locale],
    item.summary[locale],
    book.base + (chapter ? "/" + chapter.slug : ""),
    {
      ...(chapter ? { type: "article" as const } : {}),
      image: "/images/gifting.webp",
      imageAlt: item.title[locale],
    },
  );
}

export function GuidebookIndex({
  locale,
  book,
}: {
  locale: Locale;
  book: GiftGuidebook;
}) {
  const t = (en: string, ar: string) => text(locale, en, ar);
  return (
    <section className="container page-section">
      <nav className="breadcrumbs" aria-label={t("Breadcrumb", "مسار التصفّح")}>
        <Link href={`/${locale}${book.parent.path}`}>
          {book.parent.title[locale]}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{book.title[locale]}</span>
      </nav>
      <header className="page-intro">
        <h1>{book.title[locale]}</h1>
        <p>{book.summary[locale]}</p>
      </header>
      <form
        role="search"
        className={styles.finder}
        action={`/${locale}/shop`}
        method="get"
      >
        <label htmlFor="gift-guidebook-search">
          {t("Search gift questions", "ابحث في أسئلة الهدايا")}
        </label>
        <div>
          <input type="hidden" name="scope" value={book.scope} />
          <input
            id="gift-guidebook-search"
            name="q"
            type="search"
            maxLength={200}
            required
          />
          <button className="button dark" type="submit">
            {t("Search", "بحث")}
          </button>
        </div>
      </form>
      <div className={styles.chapters}>
        {book.chapters.map((chapter) => {
          const href = `/${locale}${book.base}/${chapter.slug}`;
          return (
            <section key={chapter.slug}>
              <h2>
                <Link href={href}>{chapter.title[locale]}</Link>
              </h2>
              <p>{chapter.summary[locale]}</p>
              <details>
                <summary>
                  {t("Questions in this guide", "الأسئلة في هذا الدليل")}
                </summary>
                <ul>
                  {chapter.topics.map((topic) => (
                    <li key={topic.slug}>
                      <Link prefetch={false} href={href + "#" + topic.slug}>
                        {topic.question[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </section>
          );
        })}
      </div>
    </section>
  );
}

export function GuidebookChapter({
  locale,
  book,
  chapter,
}: {
  locale: Locale;
  book: GiftGuidebook;
  chapter: GiftChapter;
}) {
  const t = (en: string, ar: string) => text(locale, en, ar);
  const base = getSiteUrl();
  const path = book.base + "/" + chapter.slug;
  const url = `${base}/${locale}${path}`;
  const alternateLocale = locale === "en" ? "ar" : "en";
  const crumb = [
    {
      name: book.parent.title[locale],
      href: `/${locale}${book.parent.path}`,
    },
    {
      name: book.title[locale],
      href: `/${locale}${book.base}`,
    },
    { name: chapter.title[locale], href: `/${locale}${path}` },
  ];
  return (
    <article className="container prose-page">
      <nav className="breadcrumbs" aria-label={t("Breadcrumb", "مسار التصفّح")}>
        <Link href={crumb[0].href}>{crumb[0].name}</Link>
        <span aria-hidden="true">/</span>
        <Link href={crumb[1].href}>{crumb[1].name}</Link>
      </nav>
      <header className="page-intro">
        <h1>{chapter.title[locale]}</h1>
        <p>{chapter.summary[locale]}</p>
      </header>
      <nav
        className={styles.contents}
        aria-label={t("Questions in this guide", "الأسئلة في هذا الدليل")}
      >
        <ul>
          {chapter.topics.map((topic) => (
            <li key={topic.slug}>
              <a href={"#" + topic.slug}>{topic.question[locale]}</a>
            </li>
          ))}
        </ul>
      </nav>
      {chapter.topics.map((topic) => (
        <section key={topic.slug} id={topic.slug}>
          <h2>{topic.question[locale]}</h2>
          <p dir="auto">{topic.answer[locale]}</p>
          {book.scope === "ramadan-guidebook" && (
            <Link
              className="text-link"
              href={"/" + locale + path + "/" + topic.slug}
            >
              {t("Read the article and example", "اقرأ المقال والمثال العملي")}
            </Link>
          )}
          {book.scope === "gift-buying" &&
            isDatabaseConfigured() &&
            isGiftEvidenceQuestion(topic.slug) && (
              <p>
                <Link
                  className="text-link"
                  href={`/${locale}${giftEvidenceEnquiryPath(topic.slug)}#gift-enquiry`}
                >
                  {t("Ask about my item or order", "استفسر عن قطعتي أو طلبي")}
                </Link>
              </p>
            )}
          {topic.sources && (
            <ul
              className={styles.topicSources}
              aria-label={t("Sources for this answer", "مصادر هذه الإجابة")}
            >
              {topic.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url}>{s.title[locale]}</a>
                </li>
              ))}
            </ul>
          )}
          <a
            className="text-link"
            href={`/${alternateLocale}${path}#${topic.slug}`}
            hrefLang={alternateLocale}
            lang={alternateLocale}
            dir={alternateLocale === "ar" ? "rtl" : "ltr"}
            aria-label={
              alternateLocale === "ar"
                ? `اقرأ بالعربية: ${topic.question.ar}`
                : `Read in English: ${topic.question.en}`
            }
          >
            {alternateLocale === "ar" ? "اقرأ بالعربية" : "Read in English"}
          </a>
        </section>
      ))}
      {chapter.sources.length > 0 && (
        <section className="article-sources">
          <h2>{t("Further reading", "للاستزادة")}</h2>
          <ul>
            {chapter.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url}>{source.title[locale]}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav
        className="article-sources"
        aria-label={t("Related gift pages", "صفحات هدايا ذات صلة")}
      >
        <h2>{t("Continue choosing your gift", "تابع اختيار هديتك")}</h2>
        <ul>
          {chapter.related.map((item) => (
            <li key={item.path}>
              <Link href={`/${locale}${item.path}`}>{item.label[locale]}</Link>
            </li>
          ))}
          <li>
            <Link href={crumb[1].href}>{book.title[locale]}</Link>
          </li>
        </ul>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: crumb.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: c.name,
                  item: base + c.href,
                })),
              },
              {
                "@type": "Article",
                "@id": url + "#article",
                mainEntityOfPage: url,
                image: base + "/images/gifting.webp",
                publisher: { "@id": base + "#organization" },
                headline: chapter.title[locale],
                description: chapter.summary[locale],
                inLanguage: locale,
                author: {
                  "@type": "Organization",
                  name: "Arabian SouQ",
                  url: base,
                },
                citation: [
                  ...new Set(
                    [
                      ...chapter.sources,
                      ...chapter.topics.flatMap((topic) => topic.sources ?? []),
                    ].map((s) => s.url),
                  ),
                ],
              },
            ],
          }),
        }}
      />
    </article>
  );
}
