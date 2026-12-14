import Link from "next/link";
import { categories, type CategoryId, type Locale } from "@/lib/catalog";

type Entry = {
  country: string;
  language: string;
  terms: string;
  questions: string;
  en: string;
  ar: string;
  categories: CategoryId[];
};
export const countryShopping: Entry[] = [
  {
    country: "AE",
    language: "ar",
    terms: "دهن عود أصلي في الإمارات؛ بخور للمجلس؛ هدية رمضان لأمي",
    questions: "Pure oud oil in the UAE; majlis bakhoor; Ramadan gift for my mother",
    en: "For a majlis gift, compare prepared bakhoor with raw wood. For a family visit, specify the emirate, recipient and date; ask about packaging and current stock.",
    ar:
      "لهدية المجلس قارن البخور الجاهز بخشب العود. ولزيارة الأهل حدّد الإمارة والمستلم والموعد واستفسر عن التغليف والتوفر.",
    categories: ["oud", "gifts"],
  },
  {
    country: "SA",
    language: "ar",
    terms: "دهن عود ربع تولة؛ بخور للبيت؛ توزيعات العيد",
    questions: "Quarter-tola oud oil; bakhoor for the home; Eid gift favours",
    en: "Compare the stated oil volume and origin rather than the bottle size; a tola is a weight convention and should not be assumed to equal a fixed volume. For favours, request quantity and packaging confirmation.",
    ar:
      "قارن كمية الدهن ومنشأه لا حجم القارورة؛ التولة وحدة وزن ولا تفترض أنها تعادل حجماً ثابتاً. وللتوزيعات اطلب تأكيد الكمية والتغليف.",
    categories: ["oud", "gifts"],
  },
  {
    country: "KW",
    language: "ar",
    terms: "دهن عود كمبودي؛ معمول بخور؛ هدايا للدوام",
    questions: "Cambodian oud oil; maamoul incense; workplace gifts",
    en: "Ask whether an oud product is distilled oil or a blend and whether incense is prepared or raw wood. For office gifting, request individual wrapping and the total per recipient.",
    ar:
      "اسأل هل المنتج دهن مقطّر أم مخلّط وهل البخور معمول أم خشب خام. لهدايا الدوام اطلب تغليفاً فردياً وتكلفة كل هدية.",
    categories: ["oud", "gifts"],
  },
  {
    country: "QA",
    language: "ar",
    terms: "بخور للضيافة؛ عباية للعيد؛ هدايا عود فاخرة",
    questions: "Hospitality incense; Eid abaya; luxury oud gifts",
    en: "For hosting, match the incense to the burner already owned. For an Eid abaya, confirm garment length, fabric opacity and exchange options before arranging an overseas order.",
    ar:
      "للضيافة اختر البخور الملائم للمبخرة المتوفرة. ولعباية العيد تأكد من الطول وشفافية القماش وخيارات الاستبدال قبل الطلب من الخارج.",
    categories: ["oud", "fashion"],
  },
  {
    country: "OM",
    language: "ar",
    terms: "بخور عماني؛ دهن عود؛ هدية زيارة",
    questions: "Omani-style incense; oud oil; home-visit gift",
    en: "Distinguish frankincense resin, agarwood and blended bakhoor; they are not interchangeable. Check the listed ingredients and burner instructions before choosing.",
    ar:
      "ميّز بين راتنج اللبان وخشب العود والبخور المخلوط، فهي ليست شيئاً واحداً. راجع المكونات وطريقة الاستخدام قبل الاختيار.",
    categories: ["oud", "gifts"],
  },
  {
    country: "BH",
    language: "ar",
    terms: "دخون للبيت؛ عطر زيتي؛ هدايا للعرس",
    questions: "Dukhoon for the home; perfume oil; wedding gifts",
    en: "A spray, an attar and dukhoon have different uses. For wedding gifts, specify whether you need one presentation box or individually wrapped pieces, and confirm the deadline.",
    ar:
      "للبخاخ والعطر الزيتي والدخون استخدامات مختلفة. لهدايا العرس حدّد إن كنت تريد صندوقاً واحداً أو قطعاً مغلّفة منفردة وأكّد الموعد.",
    categories: ["fragrance", "gifts"],
  },
  {
    country: "US",
    language: "en",
    terms: "Arabic roll-on perfume oil; oud bakhoor starter kit; Eid gifts for family",
    questions: "Arabic roll-on perfume oil; oud bakhoor starter kit; Eid gifts for family",
    en: "For a first fragrance purchase, choose a finished skin-use oil rather than an undiluted manufacturing concentrate. For a burner set, check fuel type and electrical compatibility. Ask about US delivery before paying.",
    ar:
      "لأول تجربة اختر عطراً زيتياً مخصصاً للبشرة لا مركزاً للتصنيع. ولطقم المبخرة تحقق من نوع الوقود والتوافق الكهربائي ثم استفسر عن التوصيل لأمريكا.",
    categories: ["fragrance", "oud"],
  },
  {
    country: "GB",
    language: "en",
    terms: "Dubai abaya UK; alcohol-free attar gift; Nikah jewellery gift",
    questions: "Dubai abaya UK; alcohol-free attar gift; Nikah jewellery gift",
    en: "Compare abaya measurements in centimetres or inches rather than relying on UK size labels. For a nikah gift, ask about material disclosure, gift wrapping and the final GBP-equivalent cost.",
    ar:
      "قارن قياسات العباية بالسنتيمتر أو البوصة لا برقم المقاس البريطاني فقط. ولهدية عقد القران اسأل عن الخامة والتغليف والتكلفة النهائية بما يعادل الجنيه.",
    categories: ["fashion", "jewellery"],
  },
  {
    country: "CA",
    language: "en",
    terms: "Bakhoor incense Canada; Arabian perfume oil gift; abaya for Eid",
    questions: "Bakhoor incense Canada; Arabian perfume oil gift; abaya for Eid",
    en: "Check whether the incense needs charcoal or an electric heater; distinguish the net weight from the packaging weight. Provide the Canadian postal code and request a landed-cost estimate.",
    ar:
      "تحقق من حاجة البخور إلى الفحم أو التسخين الكهربائي وميّز الوزن الصافي من وزن العبوة. اذكر الرمز البريدي في كندا واطلب تقدير التكلفة الكاملة.",
    categories: ["oud", "fashion"],
  },
  {
    country: "AU",
    language: "en",
    terms: "Attar oil Australia; Dubai abaya; Eid gift delivery",
    questions: "Attar oil Australia; Dubai abaya; Eid gift delivery",
    en: "For an imported gift containing raw plant material such as agarwood, confirm import eligibility before including it. Ask for a separate quote for clothing or finished fragrance if needed.",
    ar:
      "للهدية المستوردة التي تضم مواد نباتية خاماً مثل خشب العود تأكد من السماح باستيرادها قبل إضافتها. واطلب عرضاً منفصلاً للملابس أو العطر الجاهز عند الحاجة.",
    categories: ["oud", "fashion"],
  },
  {
    country: "FR",
    language: "fr",
    terms: "parfum arabe sans alcool ; encens bakhour ; coffret cadeau oud",
    questions: "Alcohol-free Arabian perfume; bakhour incense; oud gift box",
    en: "Distinguish huile de parfum from eau de parfum and raw oud wood from prepared incense. Ask for ingredients or materials, total cost including possible import charges, and returns to France.",
    ar:
      "ميّز العطر الزيتي من ماء العطر وخشب العود الخام من البخور الجاهز. اطلب تفاصيل المكونات أو الخامات والتكلفة مع رسوم الاستيراد المحتملة وشروط الإرجاع من فرنسا.",
    categories: ["fragrance", "oud"],
  },
  {
    country: "DE",
    language: "de",
    terms: "arabisches Parfümöl ; Adlerholz kaufen ; islamisches Geschenk zur Hochzeit",
    questions: "Arabian perfume oil; buying agarwood; Islamic wedding gift",
    en: "Adlerholz means agarwood; Parfümöl alone does not establish natural oud content. Compare documented species or origin where available, and request the total cost and return terms for Germany.",
    ar:
      "كلمة Adlerholz تعني خشب العود، وParfümöl لا تثبت وجود العود الطبيعي. قارن النوع أو المنشأ الموثق إن توفر واطلب التكلفة وشروط الإرجاع لألمانيا.",
    categories: ["oud", "fragrance"],
  },
  {
    country: "IN",
    language: "en",
    terms: "Attar 12 ml India; agarwood chips for bakhoor; Nikah gift set",
    questions: "Attar 12 ml India; agarwood chips for bakhoor; Nikah gift set",
    en: "Compare the actual bottle volume and whether an attar is a finished perfume or a raw concentrate. For nikah gifting, specify the recipient, budget in INR and any deadline.",
    ar:
      "قارن حجم العبوة الفعلي وهل العطر جاهز أم مركز خام. لهدية عقد القران حدّد المستلم والميزانية بالروبية الهندية وآخر موعد.",
    categories: ["fragrance", "gifts"],
  },
  {
    country: "PK",
    language: "ur",
    terms: "عطر ۱۲ ملی لیٹر؛ عود بخور؛ عید کا تحفہ",
    questions: "12 ml attar; oud bakhoor; Eid gift",
    en: "For an attar trio, compare the individual bottle volumes and scent profiles. Ask for the total in AED and an estimated PKR equivalent before approving an overseas order.",
    ar:
      "لطقم من ثلاثة عطور زيتية قارن حجم كل قارورة وطابعها العطري. اطلب الإجمالي بالدرهم وما يعادله تقريباً بالروبية الباكستانية قبل اعتماد الطلب.",
    categories: ["fragrance", "gifts"],
  },
  {
    country: "MY",
    language: "ms",
    terms: "minyak wangi attar; kayu gaharu; hadiah Hari Raya",
    questions: "Attar perfume oil; agarwood; Hari Raya gifts",
    en: "For Hari Raya, consider a finished attar or a sized garment only when recipient measurements are known. For gaharu wood, request documented origin and check cross-border eligibility.",
    ar:
      "لهدية هاري رايا فكّر في عطر زيتي جاهز أو لباس إذا كانت قياسات المستلم معروفة. ولخشب الغاهارو اطلب توثيق المنشأ وتحقق من إمكانية الشحن.",
    categories: ["fragrance", "fashion"],
  },
  {
    country: "ID",
    language: "id",
    terms: "parfum Arab non alkohol; minyak gaharu asli; hadiah Lebaran",
    questions: "Alcohol-free Arabian perfume; natural agarwood oil; Lebaran gift",
    en: "A non-alcohol label does not prove that a perfume contains natural agarwood. Ask for the product type and evidence of origin; compare finished oil formats and gift packaging.",
    ar:
      "وصف العطر بأنه خالٍ من الكحول لا يثبت احتواءه على عود طبيعي. اسأل عن نوع المنتج ودليل المنشأ وقارن العبوات الجاهزة وتغليف الهدية.",
    categories: ["fragrance", "oud"],
  },
  {
    country: "ZA",
    language: "en",
    terms: "Bakhoor gift set South Africa; tasbeeh gift; Umrah return gift",
    questions: "Bakhoor gift set South Africa; tasbeeh gift; Umrah return gift",
    en: "For a travel or return gift, compare compact attar, prayer beads and incense according to the recipient’s preferences. Confirm any electrical or import requirements and the ZAR-equivalent total.",
    ar:
      "لهدية السفر أو العودة قارن العطر الزيتي الصغير والسبحة والبخور حسب رغبة المستلم. تحقق من متطلبات الكهرباء والاستيراد والتكلفة بما يعادل الراند.",
    categories: ["gifts", "oud"],
  },
];

export function CountryShopping({
  locale,
  country,
}: {
  locale: Locale;
  country?: string;
}) {
  const entries = country
    ? countryShopping.filter((entry) => entry.country === country)
    : countryShopping;
  if (!entries.length) return null;
  const ar = locale === "ar";
  const names = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <section className="prose-card" aria-labelledby="country-shopping-heading">
      <h2 id="country-shopping-heading">
        {ar
          ? "دليل اختيار العطور والعود والهدايا حسب البلد"
          : "Choosing Arabian fragrance, oud and gifts by country"}
      </h2>
      <p>
        {ar
          ? "أمثلة على ما قد يبحث عنه المتسوقون ونصائح للمقارنة قبل الشراء. هذا دليل اختيار وليس تأكيداً للتوصيل أو توفر المنتجات في أي بلد."
          : "Examples of shopping questions and practical comparisons before ordering. This is buying guidance, not a promise of delivery or product availability in any country."}
      </p>
      {entries.map((entry) => (
        <div key={entry.country} id={"shopping-" + entry.country.toLowerCase()}>
          <h3>{names.of(entry.country) ?? entry.country}</h3>
          <p
            lang={entry.language}
            dir={
              entry.language === "ar" || entry.language === "ur" ? "rtl" : "ltr"
            }
          >
            {entry.terms}
          </p>
          {!ar && entry.language !== "en" && <p>{entry.questions}</p>}
          <p>{entry[locale]}</p>
          <p>
            {entry.categories.map((id, i) => (
              <span key={id}>
                {i > 0 && " · "}
                <Link
                  className="text-link"
                  href={"/" + locale + "/collections/" + id}
                >
                  {categories.find((category) => category.id === id)?.name[
                    locale
                  ] ?? id}
                </Link>
              </span>
            ))}
            {" · "}
            <Link
              className="text-link"
              href={
                "/" +
                locale +
                "/contact?topic=gift-advice&destination=" +
                entry.country +
                "#gift-enquiry"
              }
            >
              {ar ? "استفسر عن الوجهة" : "Ask about this destination"}
            </Link>
          </p>
        </div>
      ))}
    </section>
  );
}
