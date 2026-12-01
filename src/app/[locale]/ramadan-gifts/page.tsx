import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getCatalog } from "@/lib/store-catalog";
import { ProductCard } from "@/components/product-card";
import { isStoreIndexable } from "@/lib/site-indexing";
import { pageMetadata, text } from "@/lib/site";
import ideasData from "../../../../data/ramadan-gift-concepts-2027.json";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string }>;
};
const segments = ["all", "family", "fragrance", "fashion", "tasbih", "corporate", "eid"] as const;
type Segment = (typeof segments)[number];
const titles: Record<Segment, { en: string; ar: string }> = {
  all: { en: "All ideas", ar: "كل الأفكار" },
  family: { en: "Family & friends", ar: "العائلة والأصدقاء" },
  fragrance: { en: "Fragrance & oud", ar: "العطور والعود" },
  fashion: { en: "Abayas & jalabiyas", ar: "العبايات والجلابيات" },
  tasbih: { en: "Tasbih gifts", ar: "هدايا المسابح" },
  corporate: { en: "Corporate gifts", ar: "هدايا الشركات" },
  eid: { en: "Eid gifts", ar: "هدايا العيد" },
};
const familyAudiences = new Set([
  "father", "mother", "wife", "husband", "sister", "brother", "friend",
  "grandmother", "grandfather", "host", "neighbour", "family", "couple",
]);
const ideaMatches = (idea: (typeof ideasData.concepts)[number], segment: Segment) => {
  if (segment === "all") return true;
  if (segment === "family") return familyAudiences.has(idea.audience);
  if (segment === "corporate") return idea.audience === "corporate";
  if (segment === "eid") return idea.audience === "eid";
  if (segment === "fashion")
    return idea.components.some((item) => item.includes("Al Rida"));
  if (segment === "tasbih")
    return idea.components.some((item) => item.toLowerCase().includes("tasbih"));
  return idea.components.some((item) =>
    /al mutalib|dehn al oud|agarwood|bakhoor/i.test(item),
  );
};
const arComponent = (component: string) => {
  if (component.includes("Al Rida")) return "قطعة من أزياء الرضا بالمقاس المختار";
  if (component.includes("10 Stone")) return "مجوهرات 10 ستون بمواصفات خامة ومقاس موثّقة";
  if (/tasbih/i.test(component)) return "مسبحة بعدد حبات وخامة موضحين";
  if (/al mutalib/i.test(component)) return "عطر أو عود من المطالب بنوع وكمية موثقين";
  if (/sleeve|card|note|greeting/i.test(component)) return "بطاقة أو غلاف للمناسبة بعد اعتماد التصميم";
  return "تفاصيل المكوّن تحدّد عند اعتماد المجموعة";
};
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ready = await isStoreIndexable();
  const liveGifts = ready
    ? await getCatalog(locale, 1, "category:gifts").catch(() => [])
    : [];
  const metadata = pageMetadata(
    locale,
    text(locale, "Ramadan gift sets and ideas in Abu Dhabi", "هدايا وأطقم رمضان في أبوظبي"),
    text(locale,
      "Explore practical gift combinations with Al Mutalib fragrance, Al Rida clothing and 10 Stone jewellery. Check real availability and selected options before ordering.",
      "استكشف أفكاراً للهدايا من عطور المطالب وأزياء الرضا ومجوهرات 10 ستون. تحقق من توفر المنتجات ومقاساتها قبل الطلب."),
    "/ramadan-gifts",
    { image: "/images/gifting.webp" },
  );
  // Never advertise an ideas-only page as an indexed shopping destination.
  return {
    ...metadata,
    robots: ready && liveGifts.some((item) => !item.sample)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function RamadanGifts({ params, searchParams }: Props) {
  const { locale } = await params;
  const { type } = await searchParams;
  if (!isLocale(locale)) notFound();
  const segment: Segment = segments.includes(type as Segment)
    ? (type as Segment)
    : "all";
  const giftProducts = await getCatalog(locale, 12, "category:gifts")
    .catch(() => []);
  const realProducts = giftProducts.filter((item) => !item.sample && item.category === "gifts");
  // The separate Diwali concept must never be represented as a Ramadan offering.
  const ideas = ideasData.concepts.filter((item) =>
    item.audience !== "diwali" && ideaMatches(item, segment)
  );

  return (
    <div className="container page-section">
      <header className="page-intro">
        <p className="eyebrow">{text(locale, "RAMADAN & EID GIFT IDEAS", "أفكار هدايا رمضان والعيد")}</p>
        <h1>{text(locale, "Ramadan gift sets in Abu Dhabi", "أطقم هدايا رمضان في أبوظبي")}</h1>
        <p>{text(locale,
          "Explore gifting ideas for parents, friends, hosts, colleagues and loved ones. The inspiration below is not a sale offer: final products, contents, pricing and delivery will be shown only when verified and available.",
          "استكشف أفكاراً للهدايا للأهل والأصدقاء والمضيفين والزملاء. التصاميم أدناه أفكار للتنسيق وليست عروض بيع؛ ستظهر المنتجات والأسعار ومواعيد التوصيل بعد التأكد من توفرها.")}</p>
        <p>{text(locale,
          "Choose by recipient or product type. For clothes, confirm the size; for jewellery, the material; and for fragrance, the exact intended use and volume.",
          "اختر الهدية حسب الشخص أو نوع المنتج. تأكد من مقاس الملابس وخامة المجوهرات ونوع العطر وحجمه وطريقة استخدامه.")}</p>
        <p><Link className="text-link" href={`/${locale}/gifts`}>
          {text(locale, "Browse the live gift collection", "تسوق مجموعات الهدايا المتوفرة")}
        </Link>{" · "}
        <Link className="text-link" href={`/${locale}/gift-builder`}>
          {text(locale, "Create your selection", "كوّن مجموعتك")}
        </Link></p>
      </header>

      {realProducts.length > 0 && (
        <section className="section">
          <div className="section-heading"><div>
            <p className="eyebrow">{text(locale, "AVAILABLE", "المتوفر")}</p>
            <h2>{text(locale, "Ready to explore", "مجموعات يمكن استكشافها")}</h2>
          </div></div>
          <div className="product-grid">
            {realProducts.map((product) =>
              <ProductCard key={product.id} locale={locale} product={product} />
            )}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-heading"><div>
          <p className="eyebrow">{text(locale, "IDEA LIBRARY", "مكتبة الأفكار")}</p>
          <h2>{text(locale, "Find a thoughtful combination", "اختيارات تجمع ما تحب")}</h2>
        </div></div>
        <nav aria-label={text(locale, "Filter gift ideas", "تصفية أفكار الهدايا")}
          style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          {segments.map((filter) =>
            <Link key={filter} className="text-link"
              aria-current={segment === filter ? "page" : undefined}
              href={`/${locale}/ramadan-gifts${filter === "all" ? "" : `?type=${filter}`}`}>
              {titles[filter][locale]}{segment === filter ? " •" : ""}
            </Link>
          )}
        </nav>
        <div className="info-grid">
          {ideas.map((idea) => (
            <article className="info-card" key={idea.id}>
              <p className="eyebrow">{text(locale, "GIFT CONCEPT • TO BE CONFIRMED", "فكرة هدية • بانتظار الاعتماد")}</p>
              <h2>{idea.title[locale]}</h2>
              <ul>
                {idea.components.map((component, index) =>
                  <li key={index}>{text(locale, component, arComponent(component))}</li>
                )}
              </ul>
              {idea.sizeSelectionRequired && <p>{text(locale,
                "The exact garment size must be selected before this set can be prepared.",
                "يجب اختيار قياس الثوب بدقة قبل تجهيز هذا الطقم.")}</p>}
            </article>
          ))}
        </div>
        {ideas.length === 0 && <p>{text(locale, "No concepts in this group.", "لا توجد أفكار في هذا القسم.")}</p>}
      </section>

      <section className="section">
        <div className="info-grid">
          <article className="info-card">
            <h2>{text(locale, "Fragrance gifting", "هدايا العطور")}</h2>
            <p>{text(locale,
              "A finished attar, documented dehn al oud or measured oud chips are different gifts. Verify which one the recipient prefers.",
              "العطر الزيتي ودهن العود ورقائق العود منتجات مختلفة. تحقق من النوع المفضل للمُهدى إليه.")}</p>
            <Link className="text-link" href={`/${locale}/collections/fragrance`}>
              {text(locale, "Explore fragrance", "استكشف العطور")}
            </Link>
          </article>
          <article className="info-card">
            <h2>{text(locale, "Fashion and jewellery", "الأزياء والمجوهرات")}</h2>
            <p>{text(locale,
              "Match the actual garment's measurements with the recipient, and read the jewellery's true metal and sizing specifications.",
              "طابق مقاسات الثوب مع الشخص وتحقق من خامة المجوهرات وأبعادها الفعلية.")}</p>
            <Link className="text-link" href={`/${locale}/collections/fashion`}>
              {text(locale, "Explore fashion", "استكشف الأزياء")}
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
