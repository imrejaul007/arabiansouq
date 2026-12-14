import type { cities } from "./shopping";
type City = (typeof cities)[number][0];
export const cityGuidance = {
  "abu-dhabi": {
    en: [
      "What should I take to an Abu Dhabi majlis if I don’t know the host’s taste?",
      "Choose a small attar for a personal thank-you. For a shared gift, ask which incense the family already burns before choosing wood chips or bakhoor.",
    ],
    ar: [
      "شو آخذ معاي لمجلس في أبوظبي إذا ما أعرف ذوق المضيف؟",
      "إذا الهدية شخصية، اختَر تولة صغيرة من العطر الزيتي. ولأهل البيت، اسأل شو يحبّون يبخّرون به قبل ما تختار بين خشب العود والبخور.",
    ],
  },
  dubai: {
    en: [
      "Can I send a surprise gift to a Dubai hotel?",
      "Ask reception whether it accepts gifts for guests and what name to put on the parcel. Confirm the hotel branch and checkout date before requesting a delivery time.",
    ],
    ar: [
      "أقدر أرسل هدية مفاجأة لفندق في دبي؟",
      "اسأل الاستقبال إذا يستلمون هدايا للنزلاء وبأي اسم تُسجّل الهدية. تأكّد من فرع الفندق وتاريخ المغادرة قبل طلب موعد التوصيل.",
    ],
  },
  "al-ain": {
    en: [
      "How do I compare a shared gift with individual gifts in Al Ain?",
      "Count households for a shared box and guests for individual oils. Ask for both totals including wrapping and transport to the same address.",
    ],
    ar: [
      "كيف أحسب تكلفة هدية مشتركة أو هدايا فردية لجمعة في العين؟",
      "احسب عدد البيوت للعلب المشتركة وعدد الضيوف للعطور الفردية. اطلب السعر الإجمالي لكل خيار مع التغليف والتوصيل لنفس العنوان.",
    ],
  },
  sharjah: {
    en: [
      "What if I don’t know the graduate’s ring size in Sharjah?",
      "Consider a pendant instead. Check whether the chain is included and ask for its length and the exchange terms before ordering.",
    ],
    ar: [
      "شو أختار لهدية تخرّج في الشارقة إذا ما أعرف مقاس الخاتم؟",
      "فكّر في تعليقة واسأل إذا السلسلة مشمولة بالسعر. تأكّد من طولها وشروط الاستبدال قبل الطلب.",
    ],
  },
  ajman: {
    en: [
      "How should I organise wedding favours for several families in Ajman?",
      "Group boxes by household and assign a short label to each group. Ask for separate prices for the contents, printed cards and wrapping before approving the total.",
    ],
    ar: [
      "كيف أرتّب توزيعات عرس في عجمان لعدّة عائلات؟",
      "قسّم العلب حسب كل بيت وحدّد اسماً مختصراً لكل مجموعة. اطلب تكلفة المحتويات والبطاقات المطبوعة والتغليف كلّاً على حدة قبل اعتماد المبلغ.",
    ],
  },
  "ras-al-khaimah": {
    en: [
      "Which gift works in a Ras Al Khaimah resort room?",
      "A sealed roll-on oil needs no burner. If you prefer oud chips, ask the resort about incense rules or present the wood as a gift for home.",
    ],
    ar: [
      "شو يناسب كهدية في غرفة منتجع برأس الخيمة؟",
      "العطر الزيتي بالكرة الدوّارة ما يحتاج مبخرة. وإذا تفضّل خشب العود، اسأل المنتجع عن السماح بالتبخير أو قدّمه كهدية للبيت.",
    ],
  },
  fujairah: {
    en: [
      "How can I carry perfume gifts on a drive to Fujairah?",
      "Check the cap and seal, keep bottles upright in a fitted box and keep them out of direct sunlight. Take the box inside when you park.",
    ],
    ar: [
      "كيف أنقل هدايا العطور بالسيارة للفجيرة؟",
      "تأكّد من إحكام الأغطية وثبّت العبوات بشكل عمودي في علبة مناسبة بعيداً عن الشمس. خذ العلبة معك عند مغادرة السيارة.",
    ],
  },
  "umm-al-quwain": {
    en: [
      "What can I bring to a home in Umm Al Quwain without a burner?",
      "Choose a wearable oud oil if the host enjoys woody scents. Check that the bottle is labelled for personal fragrance use and ask about the applicator.",
    ],
    ar: [
      "شو أهدي أهل بيت في أم القيوين ما عندهم مبخرة؟",
      "إذا يحبّون الروائح الخشبية، اختَر دهن عود للتعطّر. تأكّد من أن العبوة مخصّصة للاستخدام الشخصي واسأل عن طريقة وضع العطر.",
    ],
  },
} satisfies Record<City, Record<"en" | "ar", [string, string]>>;
