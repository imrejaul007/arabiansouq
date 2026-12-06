import type { Brand, Localized } from "./catalog";
import type { GiftProductType } from "./gifting";

const t = (en: string, ar: string): Localized => ({ en, ar });
type Profile = {
  id: string;
  title: Localized;
  summary: Localized;
  sections: { heading: Localized; body: Localized }[];
  types: GiftProductType[];
};
const profiles: Profile[] = [
  {
    id: "al-mutalib",
    title: t(
      "Al Mutalib oud, attar and Arabian fragrance",
      "عود المطالب ودهن العود والعطور العربية",
    ),
    summary: t(
      "Al Mutalib is the fragrance house at Arabian SouQ. Choose between wood for the majlis, prepared bakhoor for the home and a personal oil for someone who wears fragrance.",
      "المطالب علامة العطور في السوق العربي. اختر خشب العود للمجلس، أو البخور للبيت، أو عطراً زيتياً لمن يحب التعطر بالدهن.",
    ),
    types: ["oud", "dehn-al-oud", "bakhoor", "attar"],
    sections: [
      {
        heading: t(
          "For someone who already knows their oud",
          "لمن يعرف نوع العود الذي يفضّله",
        ),
        body: t(
          "Ask for a photograph of the previous box and the name of the selection. For wood, match the batch and net weight. For oil, check the fill and whether it is a blend. Two bottles with the same origin on the label can have different scent profiles.",
          "اطلب صورة العلبة السابقة واسم الصنف. للخشب طابق الدفعة والوزن الصافي، وللدهن راجع مقدار التعبئة وهل هو مخلوط. قد تختلف رائحة عبوتين تحملان اسم المنشأ نفسه.",
        ),
      },
      {
        heading: t(
          "For a first visit or Ramadan invitation",
          "للزيارة الأولى أو دعوة رمضان",
        ),
        body: t(
          "If the hosts use a mabkhara, ask whether they enjoy the scent of the wood itself or a perfumed incense blend. For a personal thank-you, ask about a familiar attar. Confirm the exact pack, wrapping and arrival date before choosing a larger set.",
          "إذا كان أهل البيت يستخدمون المبخرة، اسأل إن كانوا يفضلون رائحة الخشب نفسه أو خلطة بخور معطّرة. ولشكر شخص بعينه اسأل عن عطر زيتي مألوف له. تأكد من العبوة والتغليف وموعد الوصول قبل اختيار طقم أكبر.",
        ),
      },
    ],
  },
  {
    id: "al-rida",
    title: t(
      "Al Rida abayas and Arabian dress",
      "عبايات الرضا والأزياء العربية",
    ),
    summary: t(
      "Al Rida is the Arabian clothing house at Arabian SouQ. Start an abaya or jalabiya gift with the recipient’s preferred cut, a familiar garment and the occasion.",
      "الرضا علامة الأزياء العربية في السوق العربي. لاختيار عباية أو جلابية هدية، ابدئي بالقصة المفضلة وقياسات قطعة مناسبة وطبيعة المناسبة.",
    ),
    types: ["abaya", "jalabiya"],
    sections: [
      {
        heading: t(
          "Choosing a garment from a distance",
          "اختيار المقاس عن بُعد",
        ),
        body: t(
          "Ask someone at home to measure a similar piece laid flat. Record shoulder-to-hem length, width at the chest and sleeve length in the same unit. Check whether a chart gives full circumference or flat width before comparing the numbers.",
          "اطلبي من شخص في البيت فرد قطعة مشابهة وقياس الطول من الكتف إلى الحافة وعرض الصدر وطول الكم بوحدة واحدة. تحققي هل يذكر الجدول المحيط كاملاً أو العرض المسطح قبل مقارنة الأرقام.",
        ),
      },
      {
        heading: t("Planning an Eid outfit as a gift", "تنسيق هدية للعيد"),
        body: t(
          "For an open abaya, ask about the inner dress and sheila separately. For an embroidered jalabiya, check whether shortening would move the border. Allow time for a fitting and confirm exchange conditions before any alteration.",
          "للعباية المفتوحة اسألي عن الفستان الداخلي والشيلة كلّاً على حدة. وللجلابية المطرزة تأكدي من أثر التقصير على الزخرفة. اتركي وقتاً للتجربة وراجعي شروط الاستبدال قبل أي تعديل.",
        ),
      },
    ],
  },
  {
    id: "10-stone",
    title: t(
      "10 Stone jewellery and personal gifts",
      "مجوهرات 10 ستون والهدايا الشخصية",
    ),
    summary: t(
      "10 Stone is the jewellery house at Arabian SouQ. Compare a piece with jewellery the recipient already wears, then check dimensions, material and what comes in the box.",
      "10 ستون علامة المجوهرات في السوق العربي. قارن القطعة بما يرتديه الشخص عادة، ثم راجع الأبعاد والخامة ومحتويات العلبة.",
    ),
    types: ["jewellery"],
    sections: [
      {
        heading: t(
          "When the size is a surprise",
          "عندما يكون المقاس غير معروف",
        ),
        body: t(
          "A photograph can help identify a preferred style. For fit, ask for a measurement. A pendant needs a chain length and a suitable opening for the clasp. A fitted ring needs the intended finger and the maker’s sizing scale.",
          "تساعد الصورة في معرفة الذوق المفضل، أما المقاس فيحتاج إلى قياس فعلي. للقلادة راجع طول السلسلة واتساع الحلقة لمرور القفل. وللخاتم حدّد الإصبع المطلوب وجدول مقاسات الصانع.",
        ),
      },
      {
        heading: t(
          "What to confirm for a wedding gift",
          "ما الذي تتحقق منه لهدية زفاف؟",
        ),
        body: t(
          "Request the base metal, finish, stone description and care instructions for the exact piece. Check whether the chain and case are included. If you pair jewellery with fragrance, ask for separate inner packaging and keep the care note with the jewellery.",
          "اطلب بيان المعدن الأساسي والتشطيب ووصف الحجر وتعليمات العناية للقطعة المحددة. تأكد من شمول السلسلة والحافظة. وإذا جمعت المجوهرات مع العطر فاطلب تغليفاً داخلياً منفصلاً وأرفق تعليمات العناية بالقطعة.",
        ),
      },
    ],
  },
];
export const houseProfile = (id: string) => profiles.find((p) => p.id === id);
export const housePath = (id: string) => "/brands/" + encodeURIComponent(id);
export function editorialHousePaths(active: Brand[]) {
  const paths = active
    .filter((b) => houseProfile(b.id))
    .map((b) => housePath(b.id));
  return paths.length ? ["/brands", ...paths] : [];
}
export function brandIdentity(base: string, id: string) {
  return base + housePath(id) + "#brand";
}
