import Link from "next/link";
import type { Locale } from "@/lib/catalog";
import { searchBookQuestions } from "@/lib/gift-question-search";
import { type GiftGuidebook } from "@/lib/content/gift-guidebooks";
import { searchQueryMaxLength } from "@/lib/browse";
import { text } from "@/lib/site";
import styles from "@/app/[locale]/shop/search.module.css";

export function GiftQuestionResults({
  book,
  locale,
  query,
  scoped = false,
}: {
  book: GiftGuidebook;
  locale: Locale;
  query: string;
  scoped?: boolean;
}) {
  const matches = searchBookQuestions(book, query, scoped);
  if (!scoped && !matches.length) return null;
  const t = (en: string, ar: string) => text(locale, en, ar);
  const ramadan = book.scope === "ramadan-guidebook";
  const id = ramadan ? "ramadan-question-results" : "buying-question-results";
  return (
    <section className={styles.guides} aria-labelledby={id}>
      {scoped ? (
        <h1 id={id}>
          {ramadan
            ? t(
                "Search the Ramadan gift guidebook",
                "البحث في دليل هدايا رمضان",
              )
            : book.title[locale]}
        </h1>
      ) : (
        <h2 id={id}>{book.title[locale]}</h2>
      )}
      {scoped && (
        <form
          className={styles.questionSearch}
          action={`/${locale}/shop`}
          role="search"
        >
          <input type="hidden" name="scope" value={book.scope} />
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
      <Link href={`/${locale}${book.base}`} className="text-link">
        {t("Browse all guidebook chapters", "تصفّح جميع فصول الدليل")}
      </Link>
    </section>
  );
}
