import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import {
  getResearchGroup,
  researchGroups,
  getReviewedResearchGuides,
} from "@/lib/research-library";
import { launchReady, pageMetadata, text } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ topic?: string; page?: string }>;
};

const PAGE_SIZE = 12;

export async function generateMetadata({ params, searchParams }: Props) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) return {};
  return {
    ...pageMetadata(
      locale,
      text(locale, "Research library", "المكتبة البحثية"),
      text(
        locale,
        "Source-linked guidance on Ramadan gifts, oud, attars, Emirati clothing and jewellery.",
        "أدلة موثقة بالمصادر عن هدايا رمضان والعود والعطور والأزياء والمجوهرات.",
      ),
      "/research",
    ),
    robots: {
      index:
        launchReady() &&
        !query.topic &&
        !query.page &&
        getReviewedResearchGuides().length > 0,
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

  const group = getResearchGroup(query.topic || "");
  const selected = group?.id || "all";
  const researchGuides = getReviewedResearchGuides();
  const filtered =
    selected === "all"
      ? researchGuides
      : researchGuides.filter((article) => article.topic === selected);
  const rawPage = Number(query.page || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page =
    Number.isSafeInteger(rawPage) && rawPage >= 1
      ? Math.min(rawPage, totalPages)
      : 1;
  const items = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hrefFor = (topic: string, number: number) =>
    `/${locale}/research` +
    (topic === "all" && number === 1
      ? ""
      : `?topic=${encodeURIComponent(topic)}&page=${number}`);

  return (
    <section className="container page-section">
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
          <Link href={hrefFor(selected, page - 1)}>
            {text(locale, "Previous page", "الصفحة السابقة")}
          </Link>
        )}
        {page < totalPages && (
          <Link href={hrefFor(selected, page + 1)}>
            {text(locale, "Next page", "الصفحة التالية")}
          </Link>
        )}
      </nav>
    </section>
  );
}
