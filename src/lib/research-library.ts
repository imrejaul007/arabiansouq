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

export type ResearchGroupId = (typeof researchGro���q�^