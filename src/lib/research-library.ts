import type { Guide } from "./editorial";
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
