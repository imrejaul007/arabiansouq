import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import { searchRamadanQuestions } from "@/lib/ramadan-question-search";
import { ramadanGuidebookBase } from "@/lib/content/ramadan-guidebook";
import { searchQueryMaxLength } from "@/lib/browse";
import { text } from "@/lib/site";
import styles from "@/app/[locale]/shop/search.module.css";

export function RamadanQuestionResults({
  locale,
  query,
  scoped = false,
}: {
  locale: Locale;
  query: string;
  scoped?: boolean;
}) {
  const matches = searchRamadanQuestions(query, scoped);
  if (!scoped && !matches.length) return null;
  const t = (en: string, ar: string) => text(locale, en, ar);
  return (
    <section
      className={styles.guides}
      aria-labelledby="ramadan-question-results"
    >
      {scoped ? (
        <h1 id="ramadan-question-results">
          {t("Search the Ramadan gift guidebook", "البحث في دليل هدايا رمضان")}
        </h1>
      ) : (
        <h2 id="ramadan-question-results">
          {t("Ramadan gift questions", "أسئلة عن هدايا رمضان")}
        </h2>
      )}
      {scoped && (
        <form
          className={styles.questionSearch}
          action={`/${locale}/shop`}
          role="search"
        >
          <input type="hidden" name="scope" value="ramadan-guidebook" />
          <label htmlFor="guidebook-search">
            {t("What would you like to know?", "ماذا تودّ أن تعرف؟")}
          </label>
          <div>
            <input
              name="q"
              type="search"
              dir="auto"
              id="guidebook-search"
              defaultValue={query}
              maxLength={searchQueryMaxLength}
              required
            />
            <button className="button dark">{t("Search", "بحث")}</button>
          </div>
        </form>
      )}
      {matches.length > 0 ? (
        <ul className={styles.results}>
          {matches.map(({ topic, chapter, path }) => (
            <li key={path}>
              <Link href={`/${locale}${path}`}>{topic.question[locale]}</Link>
              <p>{chapter.title[locale]}</p>
            </li>
          ))}
        </ul>
      ) : (
        query && (
          <p>
            {t(
              "No guidebook questions matched. Try a shorter phrase or browse the chapters.",
              "لم نجد سؤالاً مطابقاً. جرّب عبارة أقصر أو تصفّح فصول الدليل.",
            )}
          </p>
        )
      )}
      <Link href={`/${locale}${ramadanGuidebookBase}`} className="text-link">
        {t("Browse all guidebook chapters", "تصفّح جميع فصول الدليل")}
      </Link>
    </section>
  );
}
