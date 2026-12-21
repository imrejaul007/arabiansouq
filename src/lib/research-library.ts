import type { Guide } from "./editorial";
import type { Locale } from "./i18n";
import ramadan from "./research/ramadan.json";
import oud from "./research/oud.json";
import fragrance from "./research/fragrance.json";
import fashion from "./research/fashion.json";
import jewellery from "./research/jewellery.json";
import gifting from "./research/gift-sets.json";
import uae from "./research/uae-guides.json";

export const researchGroups = [
  {
    id: "ramadan",
    title: { en: "Ramadan & Eid", ar: "رمضان والعيد" },
    articles: ramadan,
  },
  {
    id: "oud",
    title: { en: "Oud wood & bakhoor", ar: "العود والبخور" },
    articles: oud,
  },
  {
    id: "fragrance",
    title: { en: "Dehnal oud & attar", ar: "دهن العود والعطور الزيتية" },
    articles: fragrance,
  },
  {
    id: "fashion",
    title: { en: "Emirati clothing", ar: "الملابس الإماراتية" },
    articles: fashion,
  },
  {
    id: "jewellery",
    title: { en: "Jewellery buying guides", ar: "دليل شراء المجوهرات" },
    articles: jewellery,
  },
  {
    id: "gift-sets",
    title: {
      en: "Gift sets & corporate gifting",
      ar: "أطقم الهدايا وهدايا الشركات",
    },
    articles: gifting,
  },
  {
    id: "uae-guides",
    title: { en: "UAE local gift decisions", ar: "دليل الهدايا في الإمارات" },
    articles: uae,
  },
] as const;

export type ResearchGroupId = (typeof researchGroups)[number]["id"];
export type ResearchArticle = Omit<Guide, "sources"> & {
  topic: ResearchGroupId;
  editorialStatus: "research_draft" | "reviewed";
  sources: { label: string; url: string }[];
  relatedGuides: string[];
};

export const researchGuides: ResearchArticle[] = researchGroups.flatMap(
  (group) =>
    group.articles.map((article) => ({
      ...article,
      topic: group.id,
    })),
) as unknown as ResearchArticle[];

export function getResearchGuide(slug: string): ResearchArticle | undefined {
  return researchGuides.find((article) => article.slug === slug);
}

export function getResearchGroup(topic: string) {
  return researchGroups.find((group) => group.id === topic);
}

export function getReviewedResearchGuides(): ResearchArticle[] {
  return researchGuides.filter(isReviewedResearchGuide);
}

export function isReviewedResearchGuide(
  article: Pick<ResearchArticle, "editorialStatus">,
): boolean {
  return article.editorialStatus === "reviewed";
}

/** Only reviewed research guides may emit publication structured data. */
export function getResearchStructuredData(
  article: ResearchArticle,
  locale: Locale,
  base: string,
  byline?: "Arabian SouQ",
) {
  if (!isReviewedResearchGuide(article)) return null;
  const url = `${base}/${locale}/research/${encodeURIComponent(article.slug)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        ...(byline
          ? {
              author: {
                "@type": "Organization",
                "@id": base + "#organization",
                name: byline,
                url: base,
              },
            }
          : {}),
        "@id": `${url}#article`,
        headline: article.title[locale],
        description: article.excerpt[locale],
        inLanguage: locale,
        url,
        image: new URL(article.image, base).toString(),
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        publisher: { "@id": `${base}#organization` },
        isPartOf: { "@id": `${base}#website` },
        articleSection: getResearchGroup(article.topic)?.title[locale],
        hasPart: article.sections.map((section, i) => ({
          "@type": "WebPageElement",
          "@id": url + "#research-section-" + i,
          name: section.heading[locale],
          inLanguage: locale,
        })),
        citation: article.sources.map((source) => source.url),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "ar" ? "الرئيسية" : "Home",
            item: `${base}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "ar" ? "المكتبة البحثية" : "Research library",
            item: `${base}/${locale}/research`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title[locale],
            item: url,
          },
        ],
      },
    ],
  };
}

export function researchPath(topic = "all", page = 1) {
  const query = new URLSearchParams();
  if (topic !== "all") query.set("topic", topic);
  if (page > 1) query.set("page", String(page));
  return "/research" + (query.size ? "?" + query : "");
}

export function researchListing(query: {
  topic?: string | string[];
  page?: string | string[];
}) {
  const selected = query.topic ?? "all";
  const raw = query.page ?? "1";
  if (
    typeof selected !== "string" ||
    typeof raw !== "string" ||
    !/^[1-9]\d*$/.test(raw)
  )
    return null;
  const researchGuides = getReviewedResearchGuides();
  const filtered = researchGuides.filter(
    (g) => selected === "all" || g.topic === selected,
  );
  const page = Number(raw),
    size = 12,
    totalPages = Math.ceil(filtered.length / size);
  if (page > totalPages) return null;
  return {
    selected,
    page,
    totalPages,
    researchGuides,
    filtered,
    items: filtered.slice((page - 1) * size, page * size),
    path: researchPath(selected, page),
  };
}
