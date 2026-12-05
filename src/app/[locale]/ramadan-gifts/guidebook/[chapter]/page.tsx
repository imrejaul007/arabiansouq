import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { pageMetadata, text, getSiteUrl, safeJsonLd } from "@/lib/site";
import {
  getRamadanChapter,
  ramadanChapterPath,
  ramadanGuidebookBase,
} from "@/lib/content/ramadan-guidebook";
import styles from "../guidebook.module.css";

type Props = { params: Promise<{ locale: string; chapter: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, chapter: slug } = await params;
  const chapter = getRamadanChapter(slug);
  if (!isLocale(locale) || !chapter) notFound();
  return pageMetadata(
    locale,
    chapter.title[locale],
    chapter.summary[locale],
    ramadanChapterPath(slug),
    {
      type: "article",
      image: "/images/gifting.webp",
      imageAlt: text(locale, "Arabian Souq gifting", "هدايا السوق العربي"),
    },
  );
}

export default async function RamadanGuidebookChapter({ params }: Props) {
  const { locale, chapter: slug } = await params;
  const chapter = getRamadanChapter(slug);
  if (!isLocale(locale) || !chapter) notFound();
  const t = (en: string, ar: string) => text(locale, en, ar);
  const base = getSiteUrl();
  const path = ramadanChapterPath(slug);
  const url = `${base}/${locale}${path}`;
  const alternateLocale = locale === "en" ? "ar" : "en";
  const crumb = [
    {
      name: t("Ramadan gifts", "هدايا رمضان"),
      href: `/${locale}/ramadan-gifts`,
    },
    {
      name: t("Ramadan gift questions", "أسئلة عن هدايا رمضان"),
      href: `/${locale}${ramadanGuidebookBase}`,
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
            <Link href={crumb[1].href}>
              {t("All Ramadan gift questions", "كلّ الأسئلة عن هدايا رمضان")}
            </Link>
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
                headline: chapter.title[locale],
                description: chapter.summary[locale],
                inLanguage: locale,
                author: {
                  "@type": "Organization",
                  name: "Arabian SouQ",
                  url: base,
                },
                citation: chapter.sources.map((s) => s.url),
              },
            ],
          }),
        }}
      />
    </article>
  );
}
