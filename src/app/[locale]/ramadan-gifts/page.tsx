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
const segments = [
  "all",
  "family",
  "fragrance",
  "fashion",
  "tasbih",
  "corporate",
  "eid",
] as const;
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
  "father",
  "mother",
  "wife",
  "husband",
  "sister",
  "brother",
  "friend",
  "grandmother",
  "grandfather",
  "host",
  "neighbour",
  "family",
  "couple",
]);

function matches(idea: (typeof ideasData.concepts)[number], group: Segment) {
  if (group === "all") return true;
  if (group === "family") return familyAudiences.has(idea.audience);
  if (group === "corporate") return idea.audience === "corporate";
  if (group === "eid") return idea.audience === "eid";
  if (group === "fashion") {
    return idea.components.some((item) => item.includes("Al Rida"));
  }
  if (group === "tasbih") {
    return idea.components.some((item) =>
      item.toLowerCase().includes("tasbih"),
    );
  }
  return idea.components.some((item) =>
    /al mutalib|dehn al oud|agarwood|bakhoor/i.test(item),
  );
}

function arabicComponent(component: string) {
  if (component.includes("Al Rida")) {
    return "قطعة من أزياء الرضا بالمقاس المختار";
  }
  if (component.includes("10 Stone")) {
    return "مجوهرات 10 ستون بخامة ومقاس موثّقين";
  }
  if (/tasbih/i.test(component)) {
    return "مسبحة بعدد حبات وخامة موضّحين";
  }
  if (/al mutalib/i.test(component)) {
    return "عطر أو عود من المطالب بنوع وكمية موثّقين";
  }
  if (/sleeve|card|note|greeting/i.test(component)) {
    return "بطاقة أو غلاف للمناسبة بعد اعتماد التصميم";
  }
  return "تفاصيل المكوّن تحدّد عند اعتماد المجموعة";
}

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
    text(
      locale,
      "Ramadan gift sets and ideas in Abu Dhabi",
      "هدايا وأطقم رمضان في أبوظبي",
    ),
    text(
      locale,
      "Explore gifting ideas with Al Mutalib, Al Rida and 10 Stone. Verify availability, contents and options before ordering.",
      "استكشف أفكاراً للهدايا من المطالب والرضا و10 ستون وتحقق من توفر المنتجات ومحتوياتها قبل الطلب.",
    ),
    "/ramadan-gifts",
    { image: "/images/gifting.webp" },
  );
  return {
    ...metadata,
    robots:
      ready && liveGifts.some((item) => !item.sample)
        ? { index: true, follow: true }
        : { index: false, follow: true },
  };
}

export default async function RamadanGifts({ params, searchParams }: Props) {
  const { locale } = await params;
  const { type } = await searchParams;
  if (!isLocale(locale)) notFound();
  const group: Segment = segments.includes(type as Segment)
    ? (type as Segment)
    : "all";
  const products = await getCatalog(locale, 12, "category:gifts").catch(
    () => [],
  );
  const realProducts = products.filter(
    (item) => !item.sample && item.category === "gifts",
  );
  const ideas = ideasData.concepts.filter(
    (item) => item.audience !== "diwali" && matches(item, group),
  );

  return (
    <div className="container page-section">
      <header className="page-intro">
        <p className="eyebrow">
          {text(locale, "RAMADAN & EID GIFT IDEAS", "أفكار هدايا رمضان والعيد")}
        </p>
        <h1>
          {text(
            locale,
            "Ramadan gift sets in Abu Dhabi",
            "أطقم هدايا رمضان في أبوظبي",
          )}
        </h1>
        <p>
          {text(
            locale,
            "Explore ideas for parents, friends, hosts and colleagues. Concept boxes below are not sale offers; final contents, pricing and delivery must first be verified.",
            "استكشف أفكاراً للهدايا للأهل والأصدقاء والمضيفين والزملاء. الأفكار أدناه ليست عروض بيع؛ ستظهر المنتجات والأسعار والتوصيل بعد التحقق.",
          )}
        </p>
        <p>
          {text(
            locale,
            "For clothing check size; for jewellery check material; for fragrance check intended use and volume.",
            "تحقق من مقاس الملابس وخامة المجوهرات ونوع العطر وحجمه وطريقة استخدامه.",
          )}
        </p>
        <p>
          <Link className="text-link" href={`/${locale}/gifts`}>
            {text(
              locale,
              "Browse the live gift collection",
              "تسوق مجموعات الهدايا المتوفرة",
            )}
          </Link>
          {" · "}
          <Link className="text-link" href={`/${locale}/gift-builder`}>
            {text(locale, "Create your selection", "كوّن مجموعتك")}
          </Link>
        </p>
      </header>

      {realProducts.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{text(locale, "AVAILABLE", "المتوفر")}</p>
              <h2>
                {text(locale, "Ready to explore", "مجموعات يمكن استكشافها")}
              </h2>
            </div>
          </div>
          <div className="product-grid">
            {realProducts.map((product) => (
              <ProductCard
                key={product.id}
                locale={locale}
                product={product}
              />
            ))}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(locale, "IDEA LIBRARY", "مكتبة الأفكار")}
            </p>
            <h2>
              {text(
                locale,
                "Find a thoughtful combination",
                "اختيارات تجمع ما تحب",
              )}
            </h2>
          </div>
        </div>
        <nav
          aria-label={text(
            locale,
            "Filter gift ideas",
            "تصفية أفكار الهدايا",
          )}
          style={{
            display: "flex",
            gap: "0.85rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          {segments.map((filter) => (
            <Link
              key={filter}
              className="text-link"
              aria-current={group === filter ? "page" : undefined}
              href={`/${locale}/ramadan-gifts${filter === "all" ? "" : `?type=${filter}`}`}
            >
              {titles[filter][locale]}
              {group === filter ? " •" : ""}
            </Link>
          ))}
        </nav>
        <div className="info-grid">
          {ideas.map((idea) => (
            <article className="info-card" key={idea.id}>
              <p className="eyebrow">
                {text(
                  locale,
                  "GIFT CONCEPT • TO BE CONFIRMED",
                  "فكرة هدية • بانتظار الاعتماد",
                )}
              </p>
              <h2>{idea.title[locale]}</h2>
              <ul>
                {idea.components.map((component, index) => (
                  <li key={index}>
                    {text(locale, component, arabicComponent(component))}
                  </li>
                ))}
              </ul>
              {idea.sizeSelectionRequired && (
                <p>
                  {text(
                    locale,
                    "Confirm the garment size before preparing this set.",
                    "اختر مقاس الثوب بدقة قبل تجهيز هذا الطقم.",
                  )}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="info-grid">
          <article className="info-card">
            <h2>{text(locale, "Fragrance gifts", "هدايا العطور")}</h2>
            <p>
              {text(
                locale,
                "Attar, pure oud oil and wood chips are different products. Choose the intended use and declared amount.",
                "العطر الزيتي ودهن العود ورقائق العود منتجات مختلفة؛ تحقق من النوع والكمية.",
              )}
            </p>
            <Link
              className="text-link"
              href={`/${locale}/collections/fragrance`}
            >
              {text(locale, "Explore fragrance", "استكشف العطور")}
            </Link>
          </article>
          <article className="info-card">
            <h2>{text(locale, "Fashion and jewellery", "الأزياء والمجوهرات")}</h2>
            <p>
              {text(
                locale,
                "Check garment measurements and the stated jewellery material and size.",
                "تحقق من قياسات الثوب وخامة المجوهرات وأبعادها الفعلية.",
              )}
            </p>
            <Link
              className="text-link"
              href={`/${locale}/collections/fashion`}
            >
              {text(locale, "Explore fashion", "استكشف الأزياء")}
            </Link>
          </article>
        </div>
      </section>
    </div>
  );
}
