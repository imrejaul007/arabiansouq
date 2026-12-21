import type { Locale, Localized } from "./i18n";
import type { GiftingAttributes } from "./gifting";
import type {
  GiftComponent,
  InventoryMode,
  VariantAttributes,
} from "./product-attributes";

export type { Locale, Localized } from "./i18n";
export { isLocale } from "./i18n";

export type BrandId = string;
export type CategoryId =
  "fragrance" | "oud" | "fashion" | "jewellery" | "gifts";

export type Product = {
  id: string;
  slug: string;
  name: Localized;
  brand: BrandId;
  brandName?: Localized;
  category: CategoryId;
  description: Localized;
  story: Localized;
  price: number;
  /** Current available-variant range, or all active variants when sold out. */
  priceRange?: { min: number; max: number };
  /** Whether applicable public options differ in price, on the same basis as priceRange. */
  priceVaries?: boolean;
  image: string;
  gallery: string[];
  badge?: Localized;
  notes?: Localized[];
  specs: { label: Localized; value: Localized }[];
  variants: {
    id: string;
    sku?: string;
    label: Localized;
    price: number;
    available: boolean;
    recordedUnits?: number;
    referencePhotos?: string[];
    commerceVariantId?: string;
    attributes?: VariantAttributes;
    inventoryMode?: InventoryMode;
    components?: GiftComponent[];
  }[];
  sample: boolean;
  enquiryListing?: boolean;
  featured?: boolean;
  gifting?: GiftingAttributes;
  components?: { productId: string; quantity: number }[];
};

export type Brand = {
  id: BrandId;
  name: Localized;
  tagline: Localized;
  description: Localized;
  image: string;
  wordmark: string;
};

export type Category = {
  id: CategoryId;
  name: Localized;
  description: Localized;
  image: string;
};

export const brands: Brand[] = [
  {
    id: "al-mutalib",
    name: { en: "Al Mutalib", ar: "المطالب" },
    tagline: { en: "Fragrance, with feeling.", ar: "عطرٌ يلامس الوجدان." },
    description: {
      en: "Our house of Arabian fragrance. Explore a considered collection of attar, perfume, oud and bakhoor, chosen for the everyday rituals and memorable occasions of your life.",
      ar: "علامتنا للعطور العربية. اكتشف مجموعة منتقاة من العطور والدهن والعود والبخور، لتفاصيل يومك وللمناسبات التي تبقى في الذاكرة.",
    },
    image: "/images/fragrance.webp",
    wordmark: "AL MUTALIB",
  },
  {
    id: "10-stone",
    name: { en: "10 Stone", ar: "10 ستون" },
    tagline: { en: "The detail that stays.", ar: "تفاصيل يبقى أثرها." },
    description: {
      en: "Jewellery for a personal sense of occasion. Quiet shapes and considered details bring the finishing touch to an everyday outfit or a thoughtfully chosen gift.",
      ar: "مجوهرات تعبّر عن ذوقك في كل مناسبة. خطوط هادئة وتفاصيل مدروسة تكمل إطلالتك اليومية، أو تمنح هديتك معنىً أقرب إلى القلب.",
    },
    image: "/images/jewellery.webp",
    wordmark: "10 STONE",
  },
  {
    id: "al-rida",
    name: { en: "Al Rida", ar: "الرضا" },
    tagline: { en: "An ease of elegance.", ar: "أناقة على سجيّتها." },
    description: {
      en: "Arabian dress for the way you live. A collection shaped around effortless silhouettes, thoughtful proportions and the pleasure of feeling comfortable in what you wear.",
      ar: "أزياء عربية تشبه أسلوب حياتك. مجموعة تتمحور حول القصّات المريحة والتناسب المدروس، لترافقك بإطلالة تشعر فيها بالراحة والثقة.",
    },
    image: "/images/fashion.webp",
    wordmark: "AL RIDA",
  },
  {
    id: "arabian-souq",
    name: { en: "Arabian Souq", ar: "السوق العربي" },
    tagline: {
      en: "Thoughtfully brought together.",
      ar: "اختيارات تجمعها العناية.",
    },
    description: {
      en: "A home for fragrance, Arabian dress, jewellery and the art of giving. Our own collections meet in gifts that feel personal, with room for new houses and new discoveries.",
      ar: "وجهة للعطر والأزياء العربية والمجوهرات وفنّ الإهداء. تلتقي مجموعات علاماتنا في هدايا تحمل لمسة شخصية، وتتّسع الحكاية لعلامات واكتشافات جديدة.",
    },
    image: "/images/gifting.webp",
    wordmark: "ARABIAN SOUQ",
  },
];

export const categories: Category[] = [
  {
    id: "fragrance",
    name: { en: "Arabian fragrance", ar: "العطور العربية" },
    description: { en: "A scent for your own story.", ar: "عطر يروي حكايتك." },
    image: "/images/fragrance.webp",
  },
  {
    id: "oud",
    name: { en: "Oud & bakhoor", ar: "العود والبخور" },
    description: {
      en: "Make a moment of coming home.",
      ar: "للحظات العودة إلى البيت.",
    },
    image: "/images/oud.webp",
  },
  {
    id: "fashion",
    name: { en: "Arabian dress", ar: "الأزياء العربية" },
    description: {
      en: "Considered silhouettes. Everyday ease.",
      ar: "قصّات مدروسة، وراحة ترافق يومك.",
    },
    image: "/images/fashion.webp",
  },
  {
    id: "jewellery",
    name: { en: "Jewellery", ar: "المجوهرات" },
    description: {
      en: "A little detail, a lasting impression.",
      ar: "تفصيل صغير، وأثر يبقى.",
    },
    image: "/images/jewellery.webp",
  },
  {
    id: "gifts",
    name: { en: "The art of gifting", ar: "فنّ الإهداء" },
    description: {
      en: "Chosen for someone, never just an occasion.",
      ar: "لشخص تعزّه، قبل أن تكون لمناسبة.",
    },
    image: "/images/gifting.webp",
  },
];

const previewSpec = {
  label: { en: "Collection status", ar: "حالة المجموعة" },
  value: {
    en: "Design preview · details to be confirmed",
    ar: "معاينة تصميمية · التفاصيل قيد الاعتماد",
  },
};

const materialSpec = {
  label: { en: "Materials", ar: "الخامات" },
  value: {
    en: "Final composition to be confirmed before launch",
    ar: "سيتم تأكيد التركيب النهائي قبل الإطلاق",
  },
};

// All records below are design samples. They are not live offers or inventory.
// Commerce must replace them with verified provider data before accepting payment.
export const products: Product[] = [
  {
    id: "am-sahar-attar",
    slug: "sahar-attar",
    name: { en: "Sahar Attar", ar: "عطر سَحَر" },
    brand: "al-mutalib",
    category: "fragrance",
    description: {
      en: "A quiet beginning, captured in a small bottle.",
      ar: "بداية هادئة، تختصرها قارورة صغيرة.",
    },
    story: {
      en: "Sahar is our proposed expression of the unhurried moments before a day begins. A compact attar format makes the ritual feel personal. This collection preview explores the idea of a soft, intimate fragrance; its final formula and scent profile will be confirmed before release.",
      ar: "سَحَر تصوّر عطري مستوحى من اللحظات الهادئة قبل بداية النهار. يمنح شكل القارورة الصغير طقس التعطّر خصوصيته. تستكشف هذه المعاينة فكرة عطر رقيق وقريب، على أن تُعتمد تركيبته وملامحه العطرية النهائية قبل الإطلاق.",
    },
    price: 190,
    image: "/images/fragrance.webp",
    gallery: ["/images/fragrance.webp"],
    badge: { en: "The daily ritual", ar: "لِطقسك اليومي" },
    notes: [
      { en: "Quiet", ar: "هادئ" },
      { en: "Intimate", ar: "قريب" },
    ],
    specs: [
      {
        label: { en: "Format", ar: "الشكل" },
        value: { en: "Attar concept", ar: "تصوّر لعطر دهني" },
      },
      {
        label: { en: "Proposed size", ar: "الحجم المقترح" },
        value: { en: "12 ml", ar: "12 مل" },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "am-sahar-attar-12",
        label: { en: "12 ml", ar: "12 مل" },
        price: 190,
        available: false,
      },
    ],
    sample: true,
    featured: true,
  },
  {
    id: "am-majlis-mukhallat",
    slug: "majlis-mukhallat",
    name: { en: "Majlis Mukhallat", ar: "مخلّط المجلس" },
    brand: "al-mutalib",
    category: "fragrance",
    description: {
      en: "Inspired by the warmth of good company.",
      ar: "من وحي دفء اللقاء وحُسن الصحبة.",
    },
    story: {
      en: "A fragrance concept for the pleasure of gathering. Majlis takes its direction from evenings spent in conversation, with a considered bottle made to sit beautifully among your favourites. The warm character described here is a creative direction, not a verified ingredient or performance claim.",
      ar: "تصوّر عطري يحتفي بلذّة اللقاء. يستلهم المجلس اتجاهه من أمسيات الحديث الجميل، في قارورة تجد مكانها بين مقتنياتك المفضلة. والطابع الدافئ هنا توجّه إبداعي، وليس وصفاً معتمداً للمكوّنات أو أداء العطر.",
    },
    price: 260,
    image: "/images/fragrance.webp",
    gallery: ["/images/fragrance.webp", "/images/architecture.webp"],
    notes: [
      { en: "Warm", ar: "دافئ" },
      { en: "Welcoming", ar: "مُرحّب" },
    ],
    specs: [
      {
        label: { en: "Format", ar: "الشكل" },
        value: { en: "Mukhallat concept", ar: "تصوّر لمخلّط عطري" },
      },
      {
        label: { en: "Proposed size", ar: "الحجم المقترح" },
        value: { en: "12 ml", ar: "12 مل" },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "am-majlis-mukhallat-12",
        label: { en: "12 ml", ar: "12 مل" },
        price: 260,
        available: false,
      },
    ],
    sample: true,
    featured: true,
  },
  {
    id: "am-ghasaq-perfume",
    slug: "ghasaq-perfume",
    name: { en: "Ghasaq Perfume", ar: "عطر الغسق" },
    brand: "al-mutalib",
    category: "fragrance",
    description: {
      en: "For the hour when the evening becomes yours.",
      ar: "للساعة التي تصبح فيها الأمسية لك.",
    },
    story: {
      en: "Ghasaq explores a more expressive evening mood within the Al Mutalib collection. The concept pairs a generous perfume format with understated presentation. Formula, concentration and final scent notes remain subject to product approval; the imagery represents the collection's visual direction.",
      ar: "يستكشف الغسق مزاجاً مسائياً أكثر حضوراً ضمن مجموعة المطالب. يجمع التصوّر بين حجم عطر مناسب للاستخدام المتكرر وتقديم هادئ. وتبقى التركيبة والتركيز والنوتات النهائية قيد اعتماد المنتج، بينما تعبّر الصور عن التوجّه البصري للمجموعة.",
    },
    price: 340,
    image: "/images/fragrance.webp",
    gallery: ["/images/fragrance.webp"],
    badge: { en: "After sunset", ar: "بعد الغروب" },
    notes: [
      { en: "Expressive", ar: "ذو حضور" },
      { en: "Evening", ar: "مسائي" },
    ],
    specs: [
      {
        label: { en: "Format", ar: "الشكل" },
        value: { en: "Perfume concept", ar: "تصوّر لعطر" },
      },
      {
        label: { en: "Proposed size", ar: "الحجم المقترح" },
        value: { en: "50 ml", ar: "50 مل" },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "am-ghasaq-perfume-50",
        label: { en: "50 ml", ar: "50 مل" },
        price: 340,
        available: false,
      },
    ],
    sample: true,
    featured: true,
  },
  {
    id: "am-sakinah-attar",
    slug: "sakinah-attar",
    name: { en: "Sakinah Attar", ar: "عطر سكينة" },
    brand: "al-mutalib",
    category: "fragrance",
    description: {
      en: "A personal pause in the rhythm of the day.",
      ar: "لحظة تخصّك وسط إيقاع اليوم.",
    },
    story: {
      en: "Sakinah is a compact fragrance concept designed around simplicity. Its place in the collection is a familiar bottle you return to, at home or away. The name expresses an aesthetic mood; it does not imply a therapeutic effect. Final product specifications will accompany the released collection.",
      ar: "سكينة تصوّر لعطر صغير الحجم يقوم على البساطة. مكانه في المجموعة قارورة تألفها وتعود إليها، في البيت أو خارجه. يعبّر الاسم عن إحساس جمالي، ولا يشير إلى أثر علاجي. وسترافق المواصفات النهائية المجموعة عند إطلاقها.",
    },
    price: 145,
    image: "/images/fragrance.webp",
    gallery: ["/images/fragrance.webp"],
    notes: [
      { en: "Understated", ar: "هادئ الحضور" },
      { en: "Personal", ar: "شخصي" },
    ],
    specs: [
      {
        label: { en: "Format", ar: "الشكل" },
        value: { en: "Attar concept", ar: "تصوّر لعطر دهني" },
      },
      {
        label: { en: "Proposed size", ar: "الحجم المقترح" },
        value: { en: "6 ml", ar: "6 مل" },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "am-sakinah-attar-6",
        label: { en: "6 ml", ar: "6 مل" },
        price: 145,
        available: false,
      },
    ],
    sample: true,
  },
  {
    id: "am-oud-selection",
    slug: "the-oud-selection",
    name: { en: "The Oud Selection", ar: "مختارات العود" },
    brand: "al-mutalib",
    category: "oud",
    description: {
      en: "A considered place for oud in the home.",
      ar: "للعود مكانه الخاص في البيت.",
    },
    story: {
      en: "A preview of our oud collection, presented for those who enjoy choosing something with care. This sample listing establishes the browsing experience only. Origin, species, grade, treatment, weight and use instructions must be verified for the actual lot before any product is offered for sale.",
      ar: "معاينة لمجموعة العود، لمن يحب أن يختار بعناية. يوضّح هذا المنتج التجريبي تجربة التصفّح فقط. ويجب التحقّق من المنشأ والنوع والدرجة والمعالجة والوزن وتعليمات الاستخدام للدفعة الفعلية قبل عرض أي منتج للبيع.",
    },
    price: 295,
    image: "/images/oud.webp",
    gallery: ["/images/oud.webp", "/images/architecture.webp"],
    badge: { en: "For the home", ar: "للبيت" },
    specs: [
      {
        label: { en: "Collection", ar: "المجموعة" },
        value: { en: "Oud wood concept", ar: "تصوّر لمجموعة خشب العود" },
      },
      {
        label: { en: "Origin & grade", ar: "المنشأ والدرجة" },
        value: {
          en: "To be verified for the released product",
          ar: "سيتم التحقّق منهما للمنتج عند إطلاقه",
        },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "am-oud-selection-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 295,
        available: false,
      },
    ],
    sample: true,
    featured: true,
  },
  {
    id: "am-masa-bakhoor",
    slug: "masa-bakhoor",
    name: { en: "Masa Bakhoor", ar: "بخور مساء" },
    brand: "al-mutalib",
    category: "oud",
    description: {
      en: "An invitation to make an evening of it.",
      ar: "دعوة لأمسية تستحق أن تتمهّل.",
    },
    story: {
      en: "Masa is a proposed bakhoor collection for thoughtful home gifting. Its presentation follows the same quiet visual language as our fragrances. Composition, final weight, compatible accessories and usage instructions will be confirmed with the real product before launch.",
      ar: "مساء تصوّر لمجموعة بخور تناسب هدايا البيت المختارة بعناية. يتبع تقديمه اللغة البصرية الهادئة نفسها التي تجمع عطورنا. وسيتم تأكيد التركيب والوزن النهائي والملحقات المناسبة وتعليمات الاستخدام مع المنتج الفعلي قبل الإطلاق.",
    },
    price: 160,
    image: "/images/oud.webp",
    gallery: ["/images/oud.webp"],
    specs: [
      {
        label: { en: "Collection", ar: "المجموعة" },
        value: { en: "Bakhoor concept", ar: "تصوّر لمجموعة بخور" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: [
      {
        id: "am-masa-bakhoor-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 160,
        available: false,
      },
    ],
    sample: true,
  },
  {
    id: "ar-noor-abaya",
    slug: "noor-abaya",
    name: { en: "Noor Abaya", ar: "عباية نور" },
    brand: "al-rida",
    category: "fashion",
    description: {
      en: "An easy silhouette with a quiet presence.",
      ar: "قصّة مريحة وحضور هادئ.",
    },
    story: {
      en: "Noor is a proposed everyday abaya built around an uncomplicated silhouette. The collection direction leaves room for your own styling, whether worn simply or finished with a favourite accessory. Final fabric, measurements, fastening details and care instructions will be provided before ordering opens.",
      ar: "نور تصوّر لعباية يومية تتمحور حول قصّة بسيطة ومريحة. يترك توجّه المجموعة مساحة لأسلوبك الخاص، سواء اخترتها بإطلالة هادئة أو أكملتها بإكسسوار تحبّينه. وستتوافر تفاصيل القماش والمقاسات والإغلاق والعناية قبل إتاحة الطلب.",
    },
    price: 420,
    image: "/images/fashion.webp",
    gallery: ["/images/fashion.webp"],
    badge: { en: "Everyday elegance", ar: "أناقة كل يوم" },
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Everyday abaya concept", ar: "تصوّر لعباية يومية" },
      },
      materialSpec,
      {
        label: { en: "Sizing", ar: "المقاسات" },
        value: {
          en: "Preview options; measurement chart pending",
          ar: "خيارات تجريبية؛ جدول القياسات قيد الإعداد",
        },
      },
      previewSpec,
    ],
    variants: ["S", "M", "L", "XL"].map((size) => ({
      id: `ar-noor-abaya-${size.toLowerCase()}`,
      label: { en: size, ar: size },
      price: 420,
      available: false,
    })),
    sample: true,
    featured: true,
  },
  {
    id: "ar-safa-abaya",
    slug: "safa-abaya",
    name: { en: "Safa Abaya", ar: "عباية صفا" },
    brand: "al-rida",
    category: "fashion",
    description: {
      en: "A composed look for days that become evenings.",
      ar: "إطلالة متّزنة، من النهار إلى المساء.",
    },
    story: {
      en: "The Safa concept brings a slightly more dressed-up mood to the Al Rida collection. It is intended to feel considered without demanding an occasion. This is a design sample; the final garment's colour, textile, cut and size chart will be confirmed alongside actual product photography.",
      ar: "يضيف تصوّر صفا طابعاً أكثر تأنّقاً إلى مجموعة الرضا، بإطلالة مدروسة لا تنتظر مناسبة. هذه عيّنة تصميمية؛ وسيتم تأكيد لون القطعة الفعلية ونسيجها وقصّتها وجدول مقاساتها مع صور المنتج النهائي.",
    },
    price: 490,
    image: "/images/fashion.webp",
    gallery: ["/images/fashion.webp", "/images/architecture.webp"],
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Occasion abaya concept", ar: "تصوّر لعباية للمناسبات" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: ["S", "M", "L", "XL"].map((size) => ({
      id: `ar-safa-abaya-${size.toLowerCase()}`,
      label: { en: size, ar: size },
      price: 490,
      available: false,
    })),
    sample: true,
  },
  {
    id: "ar-layali-jalabiya",
    slug: "layali-jalabiya",
    name: { en: "Layali Jalabiya", ar: "جلابية ليالي" },
    brand: "al-rida",
    category: "fashion",
    description: {
      en: "For gatherings that feel like home.",
      ar: "لِلقاءات تشبه دفء البيت.",
    },
    story: {
      en: "Layali is a jalabiya concept with family gatherings and personal celebrations in mind. Its role in the collection is to make dressing feel as enjoyable as the occasion itself. The final textile, finishing and measurements will be published when the garment is ready.",
      ar: "ليالي تصوّر لجلابية تستحضر لقاءات العائلة والمناسبات القريبة إلى القلب. دورها في المجموعة أن تجعل اختيار الإطلالة ممتعاً بقدر المناسبة نفسها. وستُنشر تفاصيل النسيج والتشطيب والقياسات عند جاهزية القطعة.",
    },
    price: 360,
    image: "/images/fashion.webp",
    gallery: ["/images/fashion.webp"],
    badge: { en: "Made for a moment", ar: "لِلحظة مميّزة" },
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Jalabiya concept", ar: "تصوّر لجلابية" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: ["S", "M", "L", "XL"].map((size) => ({
      id: `ar-layali-jalabiya-${size.toLowerCase()}`,
      label: { en: size, ar: size },
      price: 360,
      available: false,
    })),
    sample: true,
    featured: true,
  },
  {
    id: "ar-rawan-shayla",
    slug: "rawan-shayla",
    name: { en: "Rawan Shayla", ar: "شيلة روان" },
    brand: "al-rida",
    category: "fashion",
    description: {
      en: "The finishing layer, simply considered.",
      ar: "اللمسة التي تكتمل بها الإطلالة.",
    },
    story: {
      en: "Rawan introduces an accessory concept to the Al Rida wardrobe. The intention is an easy companion to the collection's silhouettes, with a restrained palette and an uncomplicated feel. Exact colour, fabric composition and dimensions remain to be approved.",
      ar: "تضيف روان تصوّراً لإكسسوار ضمن خزانة الرضا؛ رفيقة سهلة لقصّات المجموعة، بألوان هادئة وإحساس بسيط. ويبقى اللون الدقيق وتركيب القماش والأبعاد النهائية قيد الاعتماد.",
    },
    price: 95,
    image: "/images/fashion.webp",
    gallery: ["/images/fashion.webp"],
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Shayla concept", ar: "تصوّر لشيلة" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: [
      {
        id: "ar-rawan-shayla-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 95,
        available: false,
      },
    ],
    sample: true,
  },
  {
    id: "ts-qamar-pendant",
    slug: "qamar-pendant",
    name: { en: "Qamar Pendant", ar: "قلادة قمر" },
    brand: "10-stone",
    category: "jewellery",
    description: {
      en: "A small focal point, entirely your own.",
      ar: "تفصيل لافت، بطابعك أنت.",
    },
    story: {
      en: "Qamar is a pendant concept that brings a gentle focal point to the 10 Stone collection. Designed as an idea for both personal wear and thoughtful gifting, it is shown here through collection imagery. Metal, finish, stone details, chain length and weight must be verified for the final piece.",
      ar: "قمر تصوّر لقلادة تمنح مجموعة 10 ستون نقطة ضوء هادئة. صُمّمت الفكرة للاقتناء الشخصي أو الإهداء بعناية، وتظهر هنا بصور تعبّر عن المجموعة. ويجب التحقّق من المعدن والتشطيب وتفاصيل الحجر وطول السلسلة والوزن للقطعة النهائية.",
    },
    price: 280,
    image: "/images/jewellery.webp",
    gallery: ["/images/jewellery.webp"],
    badge: { en: "A personal detail", ar: "تفصيل يخصّك" },
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Pendant concept", ar: "تصوّر لقلادة" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: [
      {
        id: "ts-qamar-pendant-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 280,
        available: false,
      },
    ],
    sample: true,
    featured: true,
  },
  {
    id: "ts-noor-bracelet",
    slug: "noor-bracelet",
    name: { en: "Noor Bracelet", ar: "سوار نور" },
    brand: "10-stone",
    category: "jewellery",
    description: {
      en: "An understated companion to your everyday.",
      ar: "رفيق هادئ لتفاصيل يومك.",
    },
    story: {
      en: "An everyday bracelet concept within the 10 Stone collection, Noor is intended as a piece that feels personal without overwhelming an outfit. The imagery establishes a visual mood only. Materials, finish, fastening and fit will be specified for the released product.",
      ar: "نور تصوّر لسوار يومي ضمن مجموعة 10 ستون؛ قطعة تحمل طابعاً شخصياً من دون أن تطغى على الإطلالة. تعبّر الصور عن التوجّه البصري فقط. وستُحدّد الخامات والتشطيب والإغلاق والمقاس للمنتج عند إطلاقه.",
    },
    price: 220,
    image: "/images/jewellery.webp",
    gallery: ["/images/jewellery.webp"],
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Bracelet concept", ar: "تصوّر لسوار" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: [
      {
        id: "ts-noor-bracelet-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 220,
        available: false,
      },
    ],
    sample: true,
  },
  {
    id: "ts-hala-earrings",
    slug: "hala-earrings",
    name: { en: "Hala Earrings", ar: "أقراط هالة" },
    brand: "10-stone",
    category: "jewellery",
    description: {
      en: "The detail that brings a look together.",
      ar: "التفصيل الذي يجمع الإطلالة.",
    },
    story: {
      en: "Hala explores a considered pair of earrings for the moments you choose to dress with intention. It is a design direction for the collection, shown with illustrative imagery. The final material, dimensions, fastening and weight will be clearly listed before sale.",
      ar: "تستكشف هالة تصوّراً لزوج من الأقراط للحظات التي تختارين فيها إطلالتك بعناية. هو توجّه تصميمي للمجموعة، مع صور توضيحية. وستُدرج الخامة والأبعاد والإغلاق والوزن النهائي بوضوح قبل البيع.",
    },
    price: 195,
    image: "/images/jewellery.webp",
    gallery: ["/images/jewellery.webp"],
    specs: [
      {
        label: { en: "Style", ar: "التصميم" },
        value: { en: "Earring concept", ar: "تصوّر لأقراط" },
      },
      materialSpec,
      previewSpec,
    ],
    variants: [
      {
        id: "ts-hala-earrings-preview",
        label: { en: "Collection preview", ar: "معاينة المجموعة" },
        price: 195,
        available: false,
      },
    ],
    sample: true,
  },
  {
    id: "as-evening-gift",
    slug: "the-evening-gift",
    name: { en: "The Evening Gift", ar: "هدية المساء" },
    brand: "arabian-souq",
    category: "gifts",
    description: {
      en: "Fragrance and a finishing touch, brought together.",
      ar: "عطر ولمسة أناقة، في هدية واحدة.",
    },
    story: {
      en: "A proposed pairing of Sahar Attar by Al Mutalib and the Qamar Pendant by 10 Stone. The Evening Gift introduces the idea of gifts drawn from our different houses. The included products, presentation and final price are illustrative and will be approved together before ordering is enabled.",
      ar: "تنسيق مقترح يجمع عطر سَحَر من المطالب وقلادة قمر من 10 ستون. تقدّم هدية المساء فكرة الهدايا التي تجمع مختارات من علاماتنا المختلفة. المنتجات والتغليف والسعر النهائي هنا توضيحية، وسيتم اعتمادها معاً قبل إتاحة الطلب.",
    },
    price: 495,
    image: "/images/gifting.webp",
    gallery: [
      "/images/gifting.webp",
      "/images/fragrance.webp",
      "/images/jewellery.webp",
    ],
    badge: { en: "Across our houses", ar: "من مختارات علاماتنا" },
    specs: [
      {
        label: { en: "Proposed pairing", ar: "التنسيق المقترح" },
        value: { en: "Sahar Attar + Qamar Pendant", ar: "عطر سَحَر + قلادة قمر" },
      },
      {
        label: { en: "Presentation", ar: "التقديم" },
        value: {
          en: "Gift packaging concept; final contents to be confirmed",
          ar: "تصوّر لتغليف الهدايا؛ المحتويات النهائية قيد الاعتماد",
        },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "as-evening-gift-preview",
        label: { en: "Gift set preview", ar: "معاينة طقم الهدية" },
        price: 495,
        available: false,
      },
    ],
    sample: true,
    featured: true,
    components: [
      { productId: "am-sahar-attar", quantity: 1 },
      { productId: "ts-qamar-pendant", quantity: 1 },
    ],
  },
  {
    id: "as-gathering-gift",
    slug: "the-gathering-gift",
    name: { en: "The Gathering Gift", ar: "هدية اللِّمة" },
    brand: "arabian-souq",
    category: "gifts",
    description: {
      en: "A thoughtful gesture for the person who welcomes you.",
      ar: "لفتة عناية لمن يفتح لك بابه.",
    },
    story: {
      en: "A gift concept that pairs Majlis Mukhallat with Masa Bakhoor from Al Mutalib. Created around the pleasure of visiting, sharing and giving, this preview shows how a home-focused set could be presented. Actual product contents, usage guidance and gift packaging will be confirmed before launch.",
      ar: "تصوّر لهدية تجمع مخلّط المجلس وبخور مساء من المطالب. تنطلق الفكرة من متعة الزيارة والمشاركة والإهداء، وتعرض هذه المعاينة طريقة مقترحة لتقديم مجموعة للبيت. وستُعتمد المحتويات الفعلية وإرشادات الاستخدام وتغليف الهدية قبل الإطلاق.",
    },
    price: 445,
    image: "/images/gifting.webp",
    gallery: ["/images/gifting.webp", "/images/oud.webp"],
    specs: [
      {
        label: { en: "Proposed pairing", ar: "التنسيق المقترح" },
        value: {
          en: "Majlis Mukhallat + Masa Bakhoor",
          ar: "مخلّط المجلس + بخور مساء",
        },
      },
      {
        label: { en: "Occasion", ar: "المناسبة" },
        value: {
          en: "Host gifts, visits and celebrations",
          ar: "هدايا الضيافة والزيارات والمناسبات",
        },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "as-gathering-gift-preview",
        label: { en: "Gift set preview", ar: "معاينة طقم الهدية" },
        price: 445,
        available: false,
      },
    ],
    sample: true,
    components: [
      { productId: "am-majlis-mukhallat", quantity: 1 },
      { productId: "am-masa-bakhoor", quantity: 1 },
    ],
  },
  {
    id: "as-celebration-gift",
    slug: "the-celebration-gift",
    name: { en: "The Celebration Gift", ar: "هدية الفرح" },
    brand: "arabian-souq",
    category: "gifts",
    description: {
      en: "A whole little moment of feeling considered.",
      ar: "تفاصيل تقول: اخترناها لأجلك.",
    },
    story: {
      en: "Our proposed celebration pairing brings together the Rawan Shayla from Al Rida, Sakinah Attar from Al Mutalib and Hala Earrings from 10 Stone. A meeting of our three houses in one thoughtful concept. Final specifications, packaging and recipient options remain subject to confirmation.",
      ar: "يجمع تنسيق الفرح المقترح شيلة روان من الرضا وعطر سكينة من المطالب وأقراط هالة من 10 ستون. تلتقي علاماتنا الثلاث في فكرة هدية واحدة مدروسة. وتبقى المواصفات النهائية والتغليف وخيارات المهدى إليه قيد التأكيد.",
    },
    price: 475,
    image: "/images/gifting.webp",
    gallery: [
      "/images/gifting.webp",
      "/images/fashion.webp",
      "/images/jewellery.webp",
    ],
    badge: { en: "A little of everything", ar: "من كل حكاية تفصيل" },
    specs: [
      {
        label: { en: "Proposed pairing", ar: "التنسيق المقترح" },
        value: {
          en: "Rawan Shayla + Sakinah Attar + Hala Earrings",
          ar: "شيلة روان + عطر سكينة + أقراط هالة",
        },
      },
      {
        label: { en: "Houses", ar: "العلامات" },
        value: {
          en: "Al Rida, Al Mutalib & 10 Stone",
          ar: "الرضا والمطالب و10 ستون",
        },
      },
      previewSpec,
    ],
    variants: [
      {
        id: "as-celebration-gift-preview",
        label: { en: "Gift set preview", ar: "معاينة طقم الهدية" },
        price: 475,
        available: false,
      },
    ],
    sample: true,
    featured: true,
    components: [
      { productId: "ar-rawan-shayla", quantity: 1 },
      { productId: "am-sakinah-attar", quantity: 1 },
      { productId: "ts-hala-earrings", quantity: 1 },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getBrand(id: string): Brand | undefined {
  return brands.find((brand) => brand.id === id);
}

export function localize(value: Localized, locale: Locale): string {
  return value[locale];
}

export function formatPrice(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    style: "currency",
    currency: "AED",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}
