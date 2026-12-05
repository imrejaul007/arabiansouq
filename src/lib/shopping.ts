import type { Locale } from "./catalog";
export const ceilings = [50, 100, 200, 250, 300, 500, 1000] as const;
// Custom gift enquiries accept positive whole-dirham ceilings. The catalogue uses its published price bands.
export function customGiftCeiling(value: unknown) {
  return typeof value === "string" && /^[1-9]\d{0,5}$/.test(value)
    ? Number(value)
    : undefined;
}
export const cities = [
  [
    "abu-dhabi",
    "Abu Dhabi",
    "أبوظبي",
    "For a majlis visit, ask whether the host uses loose oud or prepared bakhoor. Give the district and the time of the visit so the team can check arrival before you leave.",
    "لعزيمة في المجلس، اسأل إذا كان أهل البيت يفضّلون خشب العود أو البخور الجاهز. حدّد المنطقة ووقت الزيارة حتى نراجع إمكانية وصول الهدية قبل الموعد.",
  ],
  [
    "dubai",
    "Dubai",
    "دبي",
    "For a hotel or office gift, check reception hours and whether the desk can accept a parcel. Mention the neighbourhood and the last suitable arrival day.",
    "لهدية في فندق أو مكتب، تأكّد من أوقات الاستقبال وإمكانية استلام الطرد. اذكر المنطقة وآخر يوم مناسب للوصول.",
  ],
  [
    "al-ain",
    "Al Ain",
    "العين",
    "For a family gathering, compare one shared incense selection with individual attars. Specify Al Ain and the area so the team can check the route separately from Abu Dhabi city.",
    "لجمعة الأهل، قارن بين عود للبيت وعطور زيتية منفردة. اذكر العين والمنطقة حتى نراجع مسار التوصيل بشكل مستقل عن مدينة أبوظبي.",
  ],
  [
    "sharjah",
    "Sharjah",
    "الشارقة",
    "For a graduation, consider jewellery with a card. Specify the town and venue type, especially for a celebration on the east coast.",
    "للتخرّج، فكّر في قطعة مجوهرات مع بطاقة. حدّد المدينة ونوع المكان خصوصاً إذا كان الحفل على الساحل الشرقي.",
  ],
  [
    "ajman",
    "Ajman",
    "عجمان",
    "For a wedding, request separate wrapping for each household. Include the number of boxes and whether the destination is Ajman city, Masfout or Manama.",
    "للأعراس، اطلب تغليفاً منفصلاً لكل عائلة. اذكر عدد العلب وحدّد الوجهة في مدينة عجمان أو مصفوت أو المنامة.",
  ],
  [
    "ras-al-khaimah",
    "Ras Al Khaimah",
    "رأس الخيمة",
    "For a resort celebration, ask the venue about handover before check-in. A fragrance oil can be easier to enjoy in a guest room than incense.",
    "لمناسبة في منتجع، اسأل عن إمكانية التسليم قبل تسجيل الدخول. قد يكون العطر الزيتي أنسب من البخور في غرفة الضيوف.",
  ],
  [
    "fujairah",
    "Fujairah",
    "الفجيرة",
    "For a coastal weekend visit, give the town and arrival day. If you are travelling with the gift, ask about compact packaging and sealed bottles.",
    "لزيارة نهاية الأسبوع على الساحل، اذكر المدينة ويوم الوصول. إذا بتاخذ الهدية معك، اسأل عن تغليف صغير وعبوات محكمة.",
  ],
  [
    "umm-al-quwain",
    "Umm Al Quwain",
    "أم القيوين",
    "For a home visit, a small oud selection works well when the host already owns a burner. Mention the district or whether the destination is Falaj Al Mualla.",
    "لزيارة أهل البيت، تناسبهم تشكيلة عود صغيرة إذا عندهم مبخرة. اذكر المنطقة أو وضّح إذا كانت الوجهة فلج المعلا.",
  ],
] as const;
export const briefs = [
  [
    "clients",
    "Client appreciation",
    "شكر العملاء",
    "Please suggest a client gift with two price options and a sample for approval.",
    "أرغب في اقتراح لهدية عملاء بخيارين للسعر وعينة للاعتماد.",
  ],
  [
    "team",
    "Employee gifts",
    "هدايا الموظفين",
    "Please compare individually wrapped team gifts, including an option that needs no clothing size.",
    "أرغب في مقارنة هدايا مغلّفة لكل موظف، منها خيار لا يحتاج إلى مقاس.",
  ],
  [
    "vip",
    "Executive and VIP gifts",
    "هدايا كبار الشخصيات",
    "Please suggest a presentation box with documented oud origin and a bilingual card proof.",
    "أرغب في صندوق فاخر مع توثيق منشأ العود ونموذج بطاقة باللغتين.",
  ],
  [
    "event",
    "Events and wedding favours",
    "توزيعات المناسبات والأعراس",
    "Please confirm quantities, packaging dimensions, branding costs and the deadline for artwork.",
    "يرجى توضيح الكميات وأبعاد التغليف وتكلفة الشعار وآخر موعد لاعتماد التصميم.",
  ],
  [
    "season",
    "Ramadan and Eid",
    "رمضان والعيد",
    "Please compare Ramadan or Eid boxes and confirm the last approval date for delivery to several destinations.",
    "أرغب في مقارنة علب رمضان أو العيد ومعرفة آخر موعد للاعتماد للتوصيل إلى عدة وجهات.",
  ],
  [
    "hospitality",
    "Hotel welcome gifts",
    "هدايا ترحيبية للفنادق",
    "Please suggest compact welcome gifts and confirm repeat quantities, replenishment time and packaging options.",
    "أرغب في هدايا ترحيبية صغيرة مع توضيح كميات إعادة الطلب ومدة التجهيز وخيارات التغليف.",
  ],
] as const;
export const sets = [
  [
    "majlis",
    "Majlis oud selection",
    "تشكيلة عود المجلس",
    "Oud chips, bakhoor and a burner",
    "خشب عود وبخور ومبخرة",
  ],
  [
    "oils",
    "Four oils to compare",
    "أربعة أدهان للتجربة",
    "Four distinct dehn al oud oils with origins and volumes",
    "أربعة أنواع من دهن العود مع المنشأ والحجم",
  ],
  [
    "dress",
    "Abaya and attar",
    "عباية وعطر زيتي",
    "An Al Rida abaya and Al Mutalib attar, with size options",
    "عباية الرضا وعطر زيتي من المطالب مع خيارات المقاس",
  ],
  [
    "jewel",
    "Jewellery and fragrance",
    "مجوهرات وعطر",
    "A 10 Stone piece with a matching scent and separate wrapping",
    "قطعة من 10 ستون وعطر مناسب مع تغليف منفصل",
  ],
  [
    "wood",
    "Four oud origins",
    "عود من أربعة مناشئ",
    "Four labelled wood selections with weights and origins",
    "أربع عينات خشب عود مع الوزن والمنشأ",
  ],
  [
    "bridal",
    "Bridal selection",
    "هدية العروس",
    "An abaya, jewellery and fragrance with a personal card",
    "عباية ومجوهرات وعطر وبطاقة خاصة",
  ],
] as const;
export function briefText(
  locale: Locale,
  kind: "personal" | "business" | "box",
  params: Record<string, unknown>,
) {
  const ar = locale === "ar";
  const city = cities.find((c) => c[0] === params.city);
  const preset = (
    kind === "business" ? briefs : kind === "box" ? sets : []
  ).find((b) => b[0] === params.idea);
  const amount = ceilings.find((n) => String(n) === params.limit);
  return [
    preset && preset[ar ? 4 : 3],
    city &&
      (ar ? "الوجهة المطلوبة " : "Requested destination ") + city[ar ? 2 : 1],
    amount &&
      (ar
        ? "ميزانيتي أقل من " + amount + " درهم"
        : "My budget is under AED " + amount),
    city &&
      (ar
        ? "يرجى تأكيد التوفر والتكلفة وموعد التوصيل."
        : "Please confirm availability, total cost and delivery timing."),
  ]
    .filter(Boolean)
    .join("\n");
}
export function plannedTotal(count: string, unit: string) {
  if (
    !/^[1-9]\d{0,6}$/.test(count) ||
    !/^\d{1,7}(?:\.\d{1,2})?$/.test(unit) ||
    Number(unit) <= 0
  )
    return null;
  return (Number(count) * Math.round(Number(unit) * 100)) / 100;
}
