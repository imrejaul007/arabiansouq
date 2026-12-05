import { giftBuyingChapters, giftBuyingBase } from "./gift-buying";
import type { Localized } from "../catalog";
import { isGiftEvidenceQuestion } from "../gift-evidence-questions";

const t = (en: string, ar: string): Localized => ({ en, ar });
const prompts: Record<string, Localized> = {
  "oud-oil-batch-provenance": t(
    "Please check the batch reference on this bottle of dehn al oud and which supplier record matches it.",
    "يرجى التحقّق من رقم دفعة دهن العود على هذه العبوة، وبيان مستند المورّد المطابق لها.",
  ),
  "oud-oil-origin-and-standards": t(
    "Please confirm the intended use stated for this exact oil and share the maker’s product description for the bottle I’m considering.",
    "أرجو تأكيد الاستخدام الذي يحدّده المصنّع لهذا الدهن وإرسال وصفه للعبوة التي أفكّر فيها.",
  ),
  "heating-oud-safely-at-home": t(
    "Please confirm the burner model, its maker’s instructions and the type of incense it accepts before I choose this gift.",
    "أرجو تأكيد طراز المبخرة وتعليمات الشركة المصنّعة ونوع البخور المناسب لها قبل اختيار الهدية.",
  ),
  "oud-origin-claims-assam-cambodia": t(
    "For this pack, does the place name describe the wood’s origin or the fragrance style? Please check the batch description and supporting record.",
    "هل يشير اسم المكان على هذه العبوة إلى منشأ خشب العود أم إلى طابع الرائحة؟ أرجو مراجعة وصف الدفعة والمستند المؤيّد له.",
  ),
  "sustainable-agarwood-questions": t(
    "Please explain the sourcing claim for this pack of agarwood and identify the supplier record or certificate that covers its batch.",
    "أرجو توضيح ما يُذكر عن مصدر خشب العود في هذه العبوة وتحديد مستند المورّد أو الشهادة التي تشمل دفعتها.",
  ),
  "oud-authenticity-verification": t(
    "Please check the form and description of this oud and share the available documentation that matches the item or batch.",
    "يرجى التحقّق من شكل هذا العود ووصفه وإرسال ما يتوفّر من مستندات تطابق القطعة أو الدفعة.",
  ),
  "gold-hallmarks-questions": t(
    "Please match the mark on this jewellery piece to its stated fineness and invoice description. Could you share a clear close-up of the mark?",
    "أرجو مطابقة الدمغة على قطعة المجوهرات بعيارها المعلن ووصفها في الفاتورة. هل يمكن إرسال صورة واضحة ومقرّبة للدمغة؟",
  ),
  "jewellery-materials-truthful-labels": t(
    "Please confirm the base metal and the finish on this exact piece, including how each will be described on the invoice.",
    "أرجو تأكيد المعدن الأساسي ونوع الطلاء لهذه القطعة بالتحديد، وكيف سيُذكر كلّ منهما في الفاتورة.",
  ),
  "engraved-jewellery-returns": t(
    "Before I approve the engraving, please confirm the ring size, the point when the inscription becomes final and the resizing or exchange terms for this order.",
    "قبل اعتماد النقش، أرجو تأكيد مقاس الخاتم والمرحلة التي يصبح فيها النص نهائياً وشروط تعديل المقاس أو الاستبدال لهذا الطلب.",
  ),
  "gemstone-treatments-buyer-questions": t(
    "Please confirm how the stone in this piece is described, what treatments are disclosed and which report, if available, matches it.",
    "أرجو تأكيد وصف الحجر في هذه القطعة وما أُفصح عنه من معالجات وتحديد التقرير المطابق له إن وُجد.",
  ),
  "cross-brand-gift-box-components": t(
    "Please list the exact pieces from each brand, their sizes or volumes, and which packaging is included in the quoted box.",
    "أرجو ذكر القطع المحدّدة من كل علامة ومقاس أو حجم كل قطعة والتغليف المشمول في سعر الصندوق.",
  ),
  "shipping-fragile-gift-sets": t(
    "Please check how the selected bottle and jewellery would be packed separately inside the box, and whether the carrier can accept this parcel for my destination.",
    "أرجو التحقّق من كيفية فصل العبوة والمجوهرات داخل الصندوق، وإمكان قبول شركة الشحن لهذه الهدية إلى الوجهة المطلوبة.",
  ),
  "gift-box-component-inventory": t(
    "Please confirm how many complete boxes can be prepared with these exact contents, how long the quote is valid and when a reservation takes effect.",
    "أرجو تأكيد عدد الصناديق الكاملة الممكن تجهيزها بهذه المحتويات ومدة صلاحية عرض السعر ومتى يصبح الحجز نافذاً.",
  ),
  "returns-on-personalised-gifts": t(
    "Please identify which parts of the box will be personalised and confirm the exchange terms for each part before I approve the wording.",
    "أرجو تحديد القطع التي ستُخصّص بالاسم في الصندوق وشروط استبدال كل قطعة قبل أن أعتمد النص.",
  ),
  "corporate-oud-gifts-uae": t(
    "Please prepare the details I can approve for this order, including the sample contents, pack weight, artwork proof, quantity, unit price and proposed handover date.",
    "أرجو تجهيز تفاصيل الطلب للاعتماد، بما فيها محتويات العينة ووزن العبوة ونموذج التصميم والعدد وسعر الوحدة وموعد التسليم المقترح.",
  ),
  "gifting-across-northern-emirates": t(
    "Please check each destination separately and confirm the delivery window, fee and receiving arrangements for each parcel.",
    "يرجى التحقّق من كل وجهة على حدة وتأكيد الفترة المتاحة للتوصيل والرسوم وترتيبات الاستلام لكل طرد.",
  ),
};
export function getGiftEvidenceBrief(slug: unknown) {
  if (!isGiftEvidenceQuestion(slug)) return;
  for (const chapter of giftBuyingChapters) {
    const topic = chapter.topics.find((entry) => entry.slug === slug);
    if (topic && Object.hasOwn(prompts, slug))
      return {
        slug,
        question: topic.question,
        prompt: prompts[slug],
        sourcePath: giftBuyingBase + "/" + chapter.slug + "#" + slug,
      };
  }
}
