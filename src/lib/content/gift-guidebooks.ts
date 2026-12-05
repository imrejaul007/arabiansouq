import type { GiftChapter } from "./gift-guide-types";
import type { Localized } from "../catalog";
import { giftBuyingBase, giftBuyingChapters } from "./gift-buying";
import {
  ramadanGuidebookBase,
  ramadanGuidebookChapters,
} from "./ramadan-guidebook";

export type GiftGuidebook = {
  scope: "ramadan-guidebook" | "gift-buying";
  base: string;
  parent: { path: string; title: Localized };
  title: Localized;
  summary: Localized;
  chapters: readonly GiftChapter[];
};
export const ramadanBook: GiftGuidebook = {
  scope: "ramadan-guidebook",
  base: ramadanGuidebookBase,
  chapters: ramadanGuidebookChapters,
  parent: {
    path: "/ramadan-gifts",
    title: { en: "Ramadan gifts", ar: "هدايا رمضان" },
  },
  title: { en: "Ramadan gift questions", ar: "أسئلة عن هدايا رمضان" },
  summary: {
    en: "Choose a gift for an iftar host, compare oud and attar, plan an Eid outfit, or arrange a delivery in Abu Dhabi. Find the question that fits your visit and your budget.",
    ar: "اختر هدية لمضيفك على الإفطار، وقارن بين العود والعطر الزيتي، أو رتّب إطلالة للعيد وتوصيلاً في أبوظبي. ابحث عن السؤال الذي يناسب زيارتك وميزانيتك.",
  },
};
export const buyingBook: GiftGuidebook = {
  scope: "gift-buying",
  base: giftBuyingBase,
  chapters: giftBuyingChapters,
  parent: { path: "/gifts", title: { en: "Gift ideas", ar: "أفكار الهدايا" } },
  title: {
    en: "Gift buying questions in the UAE",
    ar: "أسئلة شراء الهدايا في الإمارات",
  },
  summary: {
    en: "Which gold should I choose? What should I take to a family iftar? Read practical answers about jewellery, fragrance, clothing, presentation and visiting in the UAE, with the source beside each answer.",
    ar: "أيّ عيار ذهب أختار؟ وماذا آخذ معي إلى إفطار عائلي؟ اقرأ إجابات عملية عن المجوهرات والعطر والملابس وتغليف الهدايا وآداب الزيارة في الإمارات، وارجع إلى مصدر كل إجابة.",
  },
};
export const bookForScope = (scope: unknown) =>
  scope === buyingBook.scope
    ? buyingBook
    : scope === ramadanBook.scope
      ? ramadanBook
      : undefined;
