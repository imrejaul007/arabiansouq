import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { pageMetadata, text } from "@/lib/site";
import {
  ramadanChapterPath,
  ramadanGuidebookBase,
  ramadanGuidebookChapters,
} from "@/lib/content/ramadan-guidebook";
import styles from "./guidebook.module.css";

type Props = { params: Promise<{ locale: string }> };
const title = { en: "Ramadan gift questions", ar: "أسئلة عن هدايا رمضان" };
const summary = {
  en: "Choose a gift for an iftar host, compare oud and attar, plan an Eid outfit, or arrange a delivery in Abu Dhabi. Find the question that fits your visit and your budget.",
  ar: "اختر هدية لمضيفك على الإفطار، وقارن بين العود والعطر الزيتي، أو رتّب إطلالة للعيد وتوصيلاً في أبوظبي. ابحث عن السؤال الذي يناسب زيارتك وميزانيتك.",
};
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(
    locale,
    title[locale],
    summary[locale],
    ramadanGuidebookBase,
    {
      image: "/images/gifting.webp",
      imageAlt: title[locale],
    },
  );
}

export default async function RamadanGuidebook({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = (en: string, ar: string) => text(locale, en, ar);
  return (
    <section className="container page-section">
      <nav className="breadcrumbs" aria-label={t("Breadcrumb", "مسار التصفّح")}>
        <Link href={`/${locale}/ramadan-gifts`}>
          {t("Ramadan gifts", "هدايا رمضان")}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{title[locale]}</span>
      </nav>
      <header className="page-intro">
        <h1>{title[locale]}</h1>
        <p>{summary[locale]}</p>
      </header>
      <form
        role="search"
        className={styles.finder}
        action={`/${locale}/shop`}
        method="get"
      >
        <label htmlFor="ramadan-guidebook-search">
          {t("Search gift questions", "ابحث في أسئلة الهدايا")}
        </label>
        <div>
          <input type="hidden" name="scope" value="ramadan-guidebook" />
          <input
            id="ramadan-guidebook-search"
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
        {ramadanGuidebookChapters.map((chapter) => {
          const href = `/${locale}${ramadanChapterPath(chapter.slug)}`;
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
