import { GuideLinks } from "@/components/collection-guide-links";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import {
  getResearchGroup,
  researchGroups,
  researchListing,
  researchPath,
} from "@/lib/research-library";
import {
  getSiteUrl,
  safeJsonLd,
  launchReady,
  pageMetadata,
  text,
} from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ topic?: string; page?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale } = await params;
  const list = researchListing(await searchParams);
  if (!isLocale(locale) || !list)
    return { robots: { index: false, follow: false } };
  const subject =
    getResearchGroup(list.selected)?.title[locale] ??
    text(
      locale,
      "Oud, Ramadan and Eid buying guides",
      "أدلة شراء العود وهدايا رمضان والعيد",
    );
  const title =
    subject +
    (list.page > 1 ? text(locale, " – Page ", " – الصفحة ") + list.page : "");
  return {
    ...pageMetadata(
      locale,
      title,
      list.items
        .slice(0, 2)
        .map((g) => g.title[locale])
        .join(" · "),
      list.path,
    ),
    robots: {
      index: launchReady() && list.selected === "all",
      follow: launchReady(),
    },
  };
}

export default async function ResearchLibraryPage({
  params,
  searchParams,
}: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();

  const list = researchListing(query);
  if (!list) notFound();
  const { selected, page, totalPages, items, filtered, researchGuides, path } =
    list;
  if (query.topic === "all" || query.page === "1")
    permanentRedirect("/" + locale + path);
  const hrefFor = (topic: string, n: number) =>
    "/" + locale + researchPath(topic, n);
  const base = getSiteUrl();
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: base + "/" + locale + path,
    inLanguage: locale,
    isPartOf: { "@id": base + "#website" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.title[locale],
        url: base + "/" + locale + "/research/" + g.slug,
      })),
    },
  };
  return (
    <section className="container page-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <div className="page-intro">
        <p className="eyebrow">
          {text(locale, "RESEARCH & BUYING GUIDES", "الأبحاث وأدلة الشراء")}
        </p>
        <h1>
          {text(
            locale,
            "The Arabian SouQ research library",
            "المكتبة البحثية للسوق العربي",
          )}
        </h1>
        <p>
          {text(
            locale,
            "Browse reviewed buying guides on oud, fragrances and gifts, with sources and practical checks before you order.",
            "تصفّح أدلة الشراء المراجعة عن العود والعطور والهدايا، مع المصادر ونصائح عملية قبل الطلب.",
          )}
        </p>
        <p>
          <Link className="text-link" href={`/${locale}/answers`}>
            {text(
              locale,
              "Quick answers on oud, fashion and gifts",
              "إجابات سريعة عن العود والأزياء والهدايا",
            )}
          </Link>
        </p>
        <p>
          <Link className="text-link" href={`/${locale}/gift-buying`}>
            {text(
              locale,
              "Gift buying questions in the UAE",
              "أسئلة شراء الهدايا في الإمارات",
            )}
          </Link>
        </p>
        <p>
          <Link className="text-link" href={`/${locale}/journal`}>
            {text(locale, "Return to the journal", "العودة إلى المجلّة")}
          </Link>
        </p>
      </div>
      <nav
        className="search-suggestions"
        aria-label={text(locale, "Research subjects", "موضوعات البحث")}
      >
        <Link href={hrefFor("all", 1)}>
          {text(locale, "All subjects", "جميع الموضوعات")}
        </Link>
        {researchGroups
          .filter((item) =>
            researchGuides.some((guide) => guide.topic === item.id),
          )
          .map((item) => (
            <Link key={item.id} href={hrefFor(item.id, 1)}>
              {item.title[locale]}
            </Link>
          ))}
      </nav>
      <p className="eyebrow">
        {filtered.length} {text(locale, "guides", "دليلاً")} ·{" "}
        {text(locale, "Page", "صفحة")} {page} / {totalPages}
      </p>
      <div className="journal-grid">
        {items.map((guide) => (
          <article className="journal-card" key={guide.slug}>
            <Link
              className="journal-card-image"
              aria-label={guide.title[locale]}
              href={`/${locale}/research/${encodeURIComponent(guide.slug)}`}
              style={{ display: "block" }}
            >
              <Image
                src={guide.image}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
            </Link>
            <p className="eyebrow">
              {getResearchGroup(guide.topic)?.title[locale]}
            </p>
            <h2>
              <Link
                href={`/${locale}/research/${encodeURIComponent(guide.slug)}`}
              >
                {guide.title[locale]}
              </Link>
            </h2>
            <p>{guide.excerpt[locale]}</p>
            <Link
              className="text-link"
              href={`/${locale}/research/${encodeURIComponent(guide.slug)}`}
            >
              {text(locale, "Read the guide", "اقرأ الدليل")}
            </Link>
          </article>
        ))}
      </div>
      <nav
        className="search-suggestions"
        aria-label={text(locale, "Research pages", "صفحات البحث")}
      >
        {page > 1 && (
          <Link rel="prev" href={hrefFor(selected, page - 1)}>
            {text(locale, "Previous page", "الصفحة السابقة")}
          </Link>
        )}
        {page < totalPages && (
          <Link rel="next" href={hrefFor(selected, page + 1)}>
            {text(locale, "Next page", "الصفحة التالية")}
          </Link>
        )}
      </nav>
      <GuideLinks locale={locale} />
    </section>
  );
}
