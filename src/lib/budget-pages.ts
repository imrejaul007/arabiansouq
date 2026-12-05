import "server-only";
import { cache } from "react";
import type { Locale } from "./catalog";
import { isStoreIndexable } from "./site-indexing";
import { getCatalogPage } from "./store-catalog";
export const budgets = [
  [
    50,
    "For a small exchange, reserve any wrapping or delivery cost first. A note about why you picked a single piece can be part of the gift.",
    "في تبادل الهدايا البسيطة، احسب تكلفة التغليف أو التوصيل أولاً. أرفق بطاقة قصيرة تذكر فيها سبب اختيارك للقطعة.",
  ],
  [
    100,
    "For a small thank-you, choose one familiar scent or a simple tasbih. If the total must stay below AED 100, ask for the delivery fee before choosing the piece.",
    "لهدية شكر بسيطة، اختر رائحة مألوفة أو سبحة. إذا كان المبلغ الإجمالي أقل من 100 درهم، اسأل عن رسوم التوصيل قبل اختيار القطعة.",
  ],
  [
    200,
    "For a colleague or teacher, compare a personal attar with a home fragrance. Check the bottle volume and whether the recipient uses a burner before choosing bakhoor.",
    "لهدية زميل أو معلّم، قارن بين عطر زيتي شخصي ورائحة للبيت. راجع حجم العبوة وتأكد من وجود مبخرة قبل اختيار البخور.",
  ],
  [
    300,
    "For a birthday, start with one piece they will use often. Compare a necklace length with a favourite chain or choose an oil in a familiar scent family. Allow room for wrapping.",
    "لعيد الميلاد، اختر قطعة يستخدمها الشخص باستمرار. قارن طول العقد بسلسلة مفضلة أو اختر دهناً من عائلة عطرية مألوفة. اترك مبلغاً للتغليف.",
  ],
  [
    500,
    "For an Eid visit, decide whether the gift is for the household or one person. Compare the net weight of oud for the majlis with the bottle size of a personal oil. For two gifts, check their combined total.",
    "لزيارة العيد، حدّد إذا كانت الهدية للبيت أو لشخص واحد. قارن وزن عود المجلس بحجم دهن العود الشخصي. إذا اخترت هديتين، راجع المجموع.",
  ],
  [
    1000,
    "For a wedding or milestone, compare one special piece with a coordinated selection. Ask for exact garment measurements, jewellery materials and a photograph of the finished presentation before approving a bespoke box.",
    "للأعراس والمناسبات الخاصة، قارن بين قطعة مميزة وتشكيلة متناسقة. اطلب مقاسات الملابس وخامات المجوهرات وصورة للتنسيق النهائي قبل اعتماد صندوق خاص.",
  ],
] as const;
export const budgetPath = (n: number) => "/gifts/under-" + n + "-aed";
export const getBudgetPage = cache(async (locale: Locale, n: number) => {
  if (!(await isStoreIndexable())) return [];
  return (
    await getCatalogPage({
      locale,
      first: 12,
      query: "price:<" + n,
      availableOnly: true,
      includeSamples: false,
      sortKey: "PRICE",
      reverse: true,
    })
  ).products;
});
export function canListBudget(
  products: readonly { sample: boolean; id: string }[],
) {
  return new Set(products.filter((p) => !p.sample).map((p) => p.id)).size >= 3;
}
