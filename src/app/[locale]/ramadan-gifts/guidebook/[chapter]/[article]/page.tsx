import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { pageMetadata, getSiteUrl, safeJsonLd, text } from "@/lib/site";
import { bySlug } from "@/lib/content/ramadan-articles";
import { ramadanChapterPath } from "@/lib/content/ramadan-guidebook";
type Props = {
  params: Promise<{ locale: string; chapter: string; article: string }>;
};
async function read({ params }: Props) {
  const { locale, chapter, article } = await params;
  const a = bySlug.get(article);
  if (!isLocale(locale) || !a || a.chapter.slug !== chapter) notFound();
  return { locale, a };
}
export async function generateMetadata(props: Props) {
  const { locale, a } = await read(props);
  return pageMetadata(
    locale,
    a.title[locale],
    a.topic.answer[locale].split(/(?<=[.!؟])\s/)[0],
    a.path,
    {
      type: "article",
      image: "/images/gifting.webp",
      imageAlt: a.chapter.title[locale],
    },
  );
}
export default async function Article(props: Props) {
  const { locale: l, a } = await read(props);
  const t = (en: string, ar: string) => text(l, en, ar);
  const base = getSiteUrl(),
    url = base + "/" + l + a.path;
  const chapterPath = ramadanChapterPath(a.chapter.slug);
  const other = l === "ar" ? "en" : "ar";
  const sources = a.topic.sources ?? a.chapter.sources;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url + "#article",
    url,
    mainEntityOfPage: url,
    inLanguage: l,
    headline: a.title[l],
    description: a.topic.answer[l],
    articleSection: a.chapter.title[l],
    articleBody: [a.topic.answer[l], a.example[l], a.check[l]].join("\n\n"),
    publisher: { "@id": base + "#organization" },
    isPartOf: base + "/" + l + chapterPath,
    image: base + "/images/gifting.webp",
  };
  return (
    <article className="container prose-page">
      <nav className="breadcrumbs">
        <Link href={"/" + l + "/ramadan-gifts/guidebook"}>
          {t("Ramadan guidebook", "دليل رمضان")}
        </Link>{" "}
        /{" "}
        <Link href={"/" + l + chapterPath + "#" + a.slug}>
          {a.chapter.title[l]}
        </Link>
      </nav>
      <header className="page-intro">
        <h1>{a.title[l]}</h1>
        <Link
          className="text-link"
          href={"/" + other + a.path}
          hrefLang={other}
          lang={other}
        >
          {other === "ar" ? "العربية" : "English"}
        </Link>
      </header>
      <section>
        <h2>{a.topic.question[l]}</h2>
        <p>{a.topic.answer[l]}</p>
      </section>
      <section>
        <h2>{t("A practical example", "مثال عملي")}</h2>
        <p>{a.example[l]}</p>
      </section>
      <section className="prose-card">
        <h2>{t("Before you decide", "قبل أن تختار")}</h2>
        <p>{a.check[l]}</p>
        <Link
          className="text-link"
          href={"/" + l + "/contact?topic=gift-advice#gift-enquiry"}
        >
          {t("Ask for help choosing", "اطلب مساعدة في الاختيار")}
        </Link>
      </section>
      <section>
        <h2>{t("Related decisions", "اختيارات ذات صلة")}</h2>
        <ul>
          {a.related.map((slug) => {
            const b = bySlug.get(slug);
            return b ? (
              <li key={slug}>
                <Link href={"/" + l + b.path}>{b.title[l]}</Link>
              </li>
            ) : null;
          })}
        </ul>
      </section>
      <section>
        <h2>{t("Chapter background reading", "مراجع الفصل")}</h2>
        <ul>
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url}>{s.title[l]}</a>
            </li>
          ))}
        </ul>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
    </article>
  );
}
