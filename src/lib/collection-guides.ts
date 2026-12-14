import { giftTypeCategory, type GiftProductType } from "./gifting";
import type { Localized } from "./catalog";
const pair = (en: string, ar: string): Localized => ({ en, ar });
type Guide = {
  type: GiftProductType;
  slug: string;
  title: Localized;
  intro: Localized;
  question: Localized;
  answer: Localized;
  check: Localized;
  related: string;
};
export const collectionGuides: Guide[] = [
  {
    type: "dehn-al-oud",
    slug: "oud-oil",
    title: pair("Choosing Dehn al Oud oil", "كيف تختار دهن العود؟"),
    intro: pair(
      "Choose oud oil by the batch, composition and quantity. Ask whether the bottle contains distilled agarwood oil or a blend, then compare the same unit across bottles.",
      "اختر دهن العود حسب الدفعة والتركيبة والكمية. اسأل إن كان الدهن مستخلصاً من خشب العود وحده أو مخلوطاً، وقارن الأسعار بوحدة واحدة.",
    ),
    question: pair("Is Hindi oud a grade?", "هل العود الهندي درجة جودة؟"),
    answer: pair(
      "Hindi describes a claimed origin. Ask what records connect the wood to the lot and whether you can try that same batch. A grade name alone cannot tell you how the oil smells after an hour.",
      "الهندي وصف للمنشأ. اطلب ما يربط الخشب بالدفعة المعروضة وجرّب عينة منها إن أمكن. تسمية الدرجة وحدها لا توضح كيف تتطور الرائحة بعد ساعة.",
    ),
    check: pair(
      "For a gift, ask which dry-down they enjoy. Check the actual fill in grams or millilitres before comparing a tola with a bottle sold by volume.",
      "للهدية، اسأل عن الرائحة التي يفضلها الشخص بعد هدوء الدهن. تحقّق من الوزن أو الحجم قبل مقارنة التولة بعبوة تباع بالملليلتر.",
    ),
    related: "research/oud-oil-vs-oud-chips",
  },
  {
    type: "oud",
    slug: "wood-chips",
    title: pair("Oud wood chips for the majlis", "اختيار خشب العود للمجلس"),
    intro: pair(
      "Compare agarwood chips by net weight, lot and treatment. For an unfamiliar scent, a small pack from the same lot helps you decide before choosing a larger box.",
      "قارن خشب العود حسب الوزن الصافي والدفعة والمعالجة. إذا كانت الرائحة جديدة عليك، جرّب عبوة صغيرة من الدفعة نفسها قبل اختيار علبة أكبر.",
    ),
    question: pair(
      "How do I compare two pack prices?",
      "كيف أقارن سعر عبوتين؟",
    ),
    answer: pair(
      "Divide the price by the net grams of wood. A 60 g box holds five times the wood of a 12 g box. Compare cost per gram only after checking that both contain the same selection.",
      "اقسم السعر على وزن الخشب الصافي بالغرام. عبوة ٦٠ غراماً تعادل خمس عبوات من ١٢ غراماً في الوزن. تأكد من تطابق الصنف قبل مقارنة سعر الغرام.",
    ),
    check: pair(
      "Request a photo of the current pieces beside a scale reference. Ask whether fragrance was added and whether packaging weight is excluded.",
      "اطلب صورة للقطع الحالية بجانب مرجع للحجم. اسأل عن إضافة العطر واستبعاد وزن العلبة.",
    ),
    related: "research/oud-packs-12g-60g-250g",
  },
  {
    type: "bakhoor",
    slug: "bakhoor",
    title: pair(
      "Choosing bakhoor and dukhoon for the home",
      "اختيار البخور والدخون للبيت",
    ),
    intro: pair(
      "For a household gift, start with the scent the host already uses. Bakhoor may contain scented wood or a prepared incense blend. The name alone does not identify the ingredients.",
      "لهدية البيت ابدأ بالرائحة التي يفضلها المضيف. قد يكون البخور خشباً معطراً أو خلطة دخون مجهزة، وتختلف المكونات بين الأصناف.",
    ),
    question: pair(
      "What belongs in a bakhoor gift?",
      "ماذا أضع في هدية البخور؟",
    ),
    answer: pair(
      "If the host owns a mabkhara, ask which incense format suits it. Otherwise check whether the set includes a compatible burner and whether accessories in the photograph are sold separately.",
      "إن كانت لدى المضيف مبخرة، اسأل عن نوع البخور المناسب لها. وإلا فتحقق من وجود مبخرة مناسبة في الطقم ومن الملحقات التي تباع منفصلة.",
    ),
    check: pair(
      "Compare net weight, scent description and the maker’s directions. For a household that avoids incense, consider a personal fragrance instead.",
      "قارن الوزن الصافي ووصف الرائحة وإرشادات الصانع. وإذا كان أهل البيت لا يستخدمون البخور ففكّر في عطر شخصي.",
    ),
    related: "research/oud-chips-vs-bakhoor",
  },
  {
    type: "attar",
    slug: "attar",
    title: pair(
      "Attar and perfume oils for gifting",
      "اختيار العطر الزيتي للهدية",
    ),
    intro: pair(
      "Choose an attar by scent family and the recipient’s usual perfume. A rose-led oil and a woody mukhallat can feel very different even in identical bottles.",
      "اختر العطر الزيتي حسب العائلة العطرية وعطر الشخص المعتاد. تختلف رائحة الورد عن المخلوط الخشبي حتى لو تشابهت العبوتان.",
    ),
    question: pair(
      "Does attar always mean alcohol-free?",
      "هل كل عطر زيتي خالٍ من الكحول؟",
    ),
    answer: pair(
      "Check the exact formula or a written statement from the maker when this matters. A roller bottle describes the applicator and says little about the ingredients.",
      "راجع تركيبة المنتج المحدد أو إفادة مكتوبة من الصانع إذا كان ذلك مهماً لك. الكرة الدوارة تصف طريقة الاستخدام فقط.",
    ),
    check: pair(
      "Ask for the fill volume, whether the scent is a blend and how to obtain a smaller size. For someone who specifically wants pure oud, check the composition before substituting an attar.",
      "اسأل عن حجم التعبئة والتركيبة وتوفّر حجم أصغر. لمن يطلب دهن عود خالصاً، تأكد من المكونات قبل اختيار عطر زيتي بديل.",
    ),
    related: "journal/attar-and-dehn-al-oud",
  },
  {
    type: "abaya",
    slug: "abayas",
    title: pair(
      "How to choose an Emirati abaya",
      "اختيار العباية الإماراتية ومقاسها",
    ),
    intro: pair(
      "Start with a favourite abaya laid flat. Compare shoulder-to-hem length, sleeve and chest measurements with the garment chart for the exact cut.",
      "افردي عباية مناسبة وقارني الطول من الكتف إلى الحافة وطول الكم وعرض الصدر بجدول القصة نفسها.",
    ),
    question: pair(
      "Is height enough to choose the length?",
      "هل يكفي الطول لاختيار المقاس؟",
    ),
    answer: pair(
      "Shoes and preferred hem position change the answer. Check whether the chart gives body or garment dimensions and whether an open front overlaps comfortably over the intended outfit.",
      "يختلف الطول المناسب حسب الحذاء وموضع الحافة المفضل. تأكدي إن كانت القياسات للجسم أو للقطعة، ومن تداخل طرفي العباية المفتوحة فوق الملابس.",
    ),
    check: pair(
      "For a surprise gift, confirm exchange terms before alterations. Ask whether the sheila and inner dress are included.",
      "للهدية المفاجئة تحققي من شروط الاستبدال قبل التعديل، واسألي إن كانت الشيلة والفستان الداخلي ضمن الطقم.",
    ),
    related: "size-guide",
  },
  {
    type: "jalabiya",
    slug: "jalabiyas",
    title: pair(
      "Jalabiyas for Ramadan visits and Eid",
      "جلابيات لزيارات رمضان والعيد",
    ),
    intro: pair(
      "Choose a jalabiya around the visit. For a seated family gathering, check ease at the hips, sleeve openings and where the embroidery rests.",
      "اختاري الجلابية حسب المناسبة. للجلسات العائلية الطويلة راجعي الاتساع عند الورك وفتحة الكم وموضع التطريز.",
    ),
    question: pair("What should I ask about fabric?", "ماذا أسأل عن القماش؟"),
    answer: pair(
      "Ask for fibre composition, lining and a daylight photograph. A close-up shows stitching, while a full-length photograph helps judge drape and the position of a patterned border.",
      "اسألي عن الألياف والبطانة واطلبي صورة في ضوء النهار. توضح الصورة القريبة الخياطة وتبيّن الصورة الكاملة انسدال القماش وموقع الزخرفة.",
    ),
    check: pair(
      "Check the finished length and care instructions. If shortening is needed, confirm whether the border can be preserved before agreeing to a date.",
      "راجعي الطول النهائي وطريقة العناية. عند التقصير تأكدي من إمكان الحفاظ على الزخرفة قبل تحديد الموعد.",
    ),
    related: "journal/jalabiya-fabrics-and-fit",
  },
  {
    type: "jewellery",
    slug: "gift-fit",
    title: pair(
      "Choosing jewellery when the size is a surprise",
      "اختيار مجوهرات هدية عند عدم معرفة المقاس",
    ),
    intro: pair(
      "A pendant can be easier to choose than a fitted ring if you know the recipient’s preferred chain length. Check the clasp, metal and finish before deciding.",
      "قد تكون القلادة أسهل من خاتم محدد المقاس إذا عرفت طول السلسلة المفضل. راجع القفل والمعدن والتشطيب قبل الاختيار.",
    ),
    question: pair(
      "How can I check the fit discreetly?",
      "كيف أتحقق من المقاس دون إفساد المفاجأة؟",
    ),
    answer: pair(
      "Measure a similar chain end to end, including its clasp. For a bracelet, compare the usable closed length. For rings, ask which sizing system the maker uses.",
      "قس طول سلسلة مشابهة من طرف إلى طرف مع القفل. للسوار قارن الطول الفعلي عند الإغلاق، وللخاتم اسأل عن نظام المقاسات.",
    ),
    check: pair(
      "Confirm whether the listing includes the chain. For a personalized piece, approve the exact spelling and ask about exchanges before engraving.",
      "تأكد من شمول السلسلة. للقطعة المخصصة راجع كتابة الاسم وشروط الاستبدال قبل النقش.",
    ),
    related: "care",
  },
  {
    type: "tasbih",
    slug: "tasbih",
    title: pair("Choosing a tasbih or misbaha gift", "اختيار سبحة هدية"),
    intro: pair(
      "Ask which bead count the recipient uses and whether they carry their misbaha daily. Bead diameter and spacing affect how it feels in the hand.",
      "اسأل عن عدد الحبات المعتاد وهل يحمل الشخص مسبحته يومياً. يؤثر قطر الحبة والمسافة بين الحبات في ملمس السبحة باليد.",
    ),
    question: pair(
      "How can I compare two similar looking strands?",
      "كيف أقارن بين سبحتين متشابهتين؟",
    ),
    answer: pair(
      "Compare the stated material, bead diameter, cord and total length. Request a close-up of the separators and tassel. Colour alone cannot establish the material.",
      "قارن الخامة المعلنة وقطر الحبات والخيط والطول الكلي. اطلب صورة للفواصل والشرابة، فاللون وحده لا يحدد الخامة.",
    ),
    check: pair(
      "For travel, check the dimensions of the closed case and whether it comes with the strand.",
      "للسفر تحقق من أبعاد الحافظة وهي مغلقة ومن شمولها مع السبحة.",
    ),
    related: "journal/choosing-tasbih-gift",
  },
  {
    type: "gift-set",
    slug: "gift-boxes",
    title: pair(
      "Comparing Arabian gift boxes",
      "مقارنة بوكسات الهدايا العربية",
    ),
    intro: pair(
      "Choose one item the recipient already enjoys, then add a complementary piece. A household box might pair oud chips with bakhoor. A personal box might pair an attar with jewellery.",
      "ابدأ بقطعة يحبها المستلم وأضف ما يناسبها. قد تجمع هدية البيت خشب العود والبخور، وقد تجمع الهدية الشخصية عطراً زيتياً وقطعة مجوهرات.",
    ),
    question: pair(
      "How much can I spend on the contents?",
      "كم أخصص لمحتويات العلبة؟",
    ),
    answer: pair(
      "Subtract delivery, wrapping and personalization from the total budget. For example, if those extras cost AED 40, a budget of AED 250 leaves AED 210 for the pieces. This is a planning example.",
      "اطرح التوصيل والتغليف والتخصيص من الميزانية. مثلاً إذا بلغت الإضافات ٤٠ درهماً من ميزانية ٢٥٠ درهماً، يتبقى ٢١٠ دراهم للقطع. هذه أرقام توضيحية.",
    ),
    check: pair(
      "Confirm each item, quantity and substitution rule. For company orders, request a proof and a total for all delivery addresses.",
      "تأكد من كل قطعة وكميتها وشروط تبديل المحتويات. لطلبات الشركات اطلب نموذجاً للموافقة وتكلفة جميع عناوين التوصيل.",
    ),
    related: "corporate-gifting",
  },
];
export const guidePath = (g: Guide) =>
  "/collections/" + giftTypeCategory[g.type] + "/" + g.slug;
export function findCollectionGuide(category: string, slug: string) {
  return collectionGuides.find(
    (g) => giftTypeCategory[g.type] === category && g.slug === slug,
  );
}
