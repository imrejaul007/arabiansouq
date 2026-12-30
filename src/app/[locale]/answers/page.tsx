import decisions from "@/lib/gift-decisions.json";
import { publicAnswers } from "@/lib/public-answers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { quickAnswers } from "@/lib/quick-answers";
import { collectionGuides, guidePath } from "@/lib/collection-guides";
import {
  getSiteUrl,
  launchReady,
  pageMetadata,
  safeJsonLd,
  text,
} from "@/lib/site";
import {
  browseOptions,
  searchQueryMaxLength,
  type BrowseParams,
} from "@/lib/browse";
import { searchAnswers } from "@/lib/answer-search";
import styles from "../shop/search.module.css";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<BrowseParams>;
};
const title = {
  en: "Oud, fashion and gift buying questions",
  ar: "أسئلة عن شراء العود والأزياء والهدايا",
};
const description = {
  en: "Compare oud oils, check abaya measurements and ring sizes, or plan a Ramadan gift order in the UAE. Find a short answer and a guide for your next decision.",
  ar: "قارن أنواع دهن العود وتحقّق من قياسات العباية والخاتم أو رتّب هدايا رمضان في الإمارات. اختر سؤالك واقرأ الإجابة ودليل الشراء المناسب.",
};
export async function generateMetadata({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const filtered = (await searchParams).q !== undefined;
  const meta = pageMetadata(
    locale,
    title[locale],
    description[locale],
    "/answers",
  );
  return {
    ...meta,
    ...(filtered ? { robots: { index: false, follow: launchReady() } } : {}),
    alternates: {
      ...meta.alternates,
      ...(launchReady()
        ? {
            types: {
              "application/json": getSiteUrl() + "/feeds/answers/" + locale,
            },
          }
        : {}),
    },
  };
}
export default async function Answers({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const home = "/" + locale,
    url = getSiteUrl() + home + "/answers",
    t = (en: string, ar: string) => text(locale, en, ar);
  const query = browseOptions(await searchParams).q;
  const matches = query ? searchAnswers(query) : [];
  const groups = collectionGuides
    .map((g) => ({
      ...g,
      items: quickAnswers.filter((x) => x.type === g.type),
    }))
    .filter((g) => g.items.length);
  const directories = [
    ["/research/", "Research and comparisons", "الأبحاث والمقارنات"],
    ["/collections/", "Choosing a product", "اختيار المنتج"],
    [
      "/gift-buying/",
      "Shopping for gifts in the UAE",
      "شراء الهدايا في الإمارات",
    ],
    ["/ramadan-gifts/guidebook/", "Ramadan and Eid", "رمضان والعيد"],
  ] as const;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title[locale],
    url,
    inLanguage: locale,
    isPartOf: { "@id": getSiteUrl() + "#website" },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: groups
        .flatMap((g) => g.items)
        .map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.question[locale],
          url: url + "#" + item.slug,
        })),
    },
  };
  return (
    <article className="container page-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <header className="page-intro">
        <h1>{title[locale]}</h1>
        <p>{description[locale]}</p>
      </header>
      <form
        role="search"
        className={styles.questionSearch}
        action={home + "/answers"}
      >
        <label htmlFor="answers-query">
          {t("Search buying questions", "ابحث في أسئلة الشراء")}
        </label>
        <div>
          <input
            name="q"
            id="answers-query"
            type="search"
            dir="auto"
            required
            defaultValue={query}
            maxLength={searchQueryMaxLength}
            placeholder={t("Try oud grades", "جرّب درجات العود")}
          />
          <button className="button dark">{t("Search", "بحث")}</button>
        </div>
      </form>
      {query && (
        <section className="prose-card" aria-labelledby="answer-matches">
          <h2 id="answer-matches">
            {t("Matching answers", "الإجابات المطابقة")}
          </h2>
          {matches.length ? (
            matches.map((item) => (
              <div key={item.path}>
                <h3>{item.question[locale]}</h3>
                <p>{item.answer[locale]}</p>
                <Link href={home + item.path}>
                  {t("Read the source guide", "اقرأ الدليل الأصلي")}
                </Link>
              </div>
            ))
          ) : (
            <p>
              {t(
                "No exact answer found. Try a shorter question or browse the topics below.",
                "لم نجد إجابة مطابقة. جرّب سؤالاً أقصر أو تصفّح الموضوعات أدناه.",
              )}
            </p>
          )}
          <p>
            <Link href={home + "/answers"}>
              {t("Clear search", "مسح البحث")}
            </Link>
          </p>
        </section>
      )}
      <nav
        className="prose-card"
        id="topics"
        aria-label={t("Jump to a topic", "انتقل إلى الموضوع")}
      >
        <ul>
          {groups.map((g) => (
            <li key={g.type}>
              <a href={"#group-" + g.type}>{g.title[locale]}</a>
            </li>
          ))}
          <li>
            <a href="#guide-index">
              {t("All other guide questions", "جميع أسئلة الأدلة الأخرى")}
            </a>
          </li>
        </ul>
      </nav>
      {groups.map((g) => (
        <section className="prose-card" key={g.type}>
          <h2 id={"group-" + g.type}>{g.title[locale]}</h2>
          {g.items.map((x) => (
            <section id={x.slug} key={x.slug}>
              <h3>{x.question[locale]}</h3>
              <p>{x.answer[locale]}</p>
              {x.reference && (
                <p>
                  <a href={x.reference}>
                    {t("Reference", "مرجع")} · {new URL(x.reference).hostname}
                  </a>
                </p>
              )}
            </section>
          ))}
          <p>
            <Link href={home + guidePath(g)}>{g.title[locale]}</Link>
          </p>
          <a href="#topics">{t("Back to topics", "العودة للمواضيع")}</a>
        </section>
      ))}
      <section className="prose-card" id="gift-decisions">
        <h2>
          {t("Before requesting a gift quote", "قبل طلب عرض سعر للهدايا")}
        </h2>
        {decisions.map(([en, ar, answer, arabic], i) => {
          const category = [
            "oud",
            "fragrance",
            "jewellery",
            "fashion",
            "gifts",
            "gifts",
          ][i];
          return (
            <section key={en} id={"gift-check-" + i}>
              <h3>{t(en, ar)}</h3>
              <p>{t(answer, arabic)}</p>
              <Link prefetch={false} href={home + "/collections/" + category}>
                {t("Explore the collection", "تصفّح المجموعة")}
              </Link>
            </section>
          );
        })}
      </section>
      <section className="prose-card" id="guide-index">
        <h2>{t("Find a question in the guides", "ابحث عن سؤال في الأدلة")}</h2>
        {directories.map(([prefix, en, ar]) => {
          const items = publicAnswers.filter((item) =>
            item.path.startsWith(prefix),
          );
          return (
            <details key={prefix} className={styles.directory}>
              <summary>
                {t(en, ar)} ({items.length})
              </summary>
              <ul>
                {items.map((item) => (
                  <li key={item.path}>
                    <Link prefetch={false} href={home + item.path}>
                      {item.question[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </section>
      <nav
        className="prose-card"
        aria-label={t("Further reading", "مزيد من القراءة")}
      >
        <ul>
          <li>
            <Link href={home + "/research"}>
              {t("Reviewed research", "الأبحاث المراجعة")}
            </Link>
          </li>
          <li>
            <Link href={home + "/gift-buying"}>
              {t("Gift buying questions", "أسئلة شراء الهدايا")}
            </Link>
          </li>
          <li>
            <Link href={home + "/ramadan-gifts/guidebook"}>
              {t("Ramadan gift guidebook", "دليل هدايا رمضان")}
            </Link>
          </li>
          {launchReady() && (
            <li>
              <a href={"/feeds/answers/" + locale} type="application/json">
                {t(
                  "All buying answers in JSON",
                  "جميع إجابات الشراء بصيغة JSON",
                )}
              </a>
            </li>
          )}
        </ul>
      </nav>
    </article>
  );
}
