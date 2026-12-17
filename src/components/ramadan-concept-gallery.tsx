import Image from "next/image";
import Link from "next/link";
import {
  formatPrice,
  localize,
  type Locale,
  type Product,
} from "@/lib/catalog";
import { text } from "@/lib/site";
import {
  giftConceptGroup,
  type ConceptGroup,
} from "@/lib/ramadan-concept-groups";

const groups: {
  id: ConceptGroup;
  title: { en: string; ar: string };
  note: { en: string; ar: string };
}[] = [
  {
    id: "oud",
    title: {
      en: "Oud, dehn al oud & hospitality",
      ar: "العود ودهن العود والضيافة",
    },
    note: {
      en: "Explore combinations of oud wood, oil, bakhoor and tasbih.",
      ar: "تصفّح أفكاراً تجمع خشب العود ودهنه والبخور والمسبحة.",
    },
  },
  {
    id: "fashion",
    title: {
      en: "Abaya & jalabiya gift sets",
      ar: "هدايا العبايات والجلابيات",
    },
    note: {
      en: "Choose the garment style first; sizing and individual items must be confirmed.",
      ar: "اختر تصميم اللباس أولاً، ثم تحقّق من المقاس والقطع الفعلية.",
    },
  },
  {
    id: "jewellery",
    title: {
      en: "Jewellery & scent pairings",
      ar: "تنسيقات المجوهرات والعطور",
    },
    note: {
      en: "Design combinations to review, without unverified material claims.",
      ar: "أفكار للتنسيق والمراجعة من دون ادعاءات غير مؤكّدة عن الخامات.",
    },
  },
  {
    id: "family",
    title: { en: "Family presentation", ar: "هدايا للعائلة" },
    note: {
      en: "A multi-item box idea that requires final contents and packaging approval.",
      ar: "فكرة لصندوق متعدد القطع تحتاج إلى اعتماد المحتويات والتغليف.",
    },
  },
];

/** Marketing inspiration only. Only display released enquiry prices. */
export function RamadanConceptGallery({
  concepts,
  locale,
}: {
  concepts: Product[];
  locale: Locale;
}) {
  if (!concepts.length) return null;
  return (
    <section className="container section ramadan-concepts" id="gift-concepts">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {text(
              locale,
              "GIFT-BOX DESIGN PREVIEWS",
              "تصوّرات تصميم صناديق الهدايا",
            )}
          </p>
          <h2>
            {text(
              locale,
              `${concepts.length} Ramadan gift-box ideas`,
              `${concepts.length} فكرة لصناديق هدايا رمضان`,
            )}
          </h2>
        </div>
      </div>
      <p className="section-intro">
        {text(
          locale,
          "Browse our design previews before choosing a final combination. These pictures are AI-generated concepts, not photographs of assembled or stocked boxes. Prices shown are indicative. Ask us to confirm contents, packaging, sizes and availability.",
          "تصفّح تصوّراتنا قبل اختيار التنسيق النهائي. هذه الصور تصوّرات مولّدة بالذكاء الاصطناعي وليست صوراً لصناديق مجهّزة أو متوفّرة في المخزون. الأسعار المعروضة استرشادية. تواصل معنا لتأكيد المحتويات والتغليف والمقاسات والتوفر.",
        )}
      </p>
      <nav
        className="ramadan-concept-nav"
        aria-label={text(
          locale,
          "Gift-box concept categories",
          "فئات تصوّرات صناديق الهدايا",
        )}
      >
        {groups
          .filter((group) =>
            concepts.some((item) => giftConceptGroup(item.slug) === group.id),
          )
          .map((group) => (
            <a key={group.id} href={`#ramadan-concepts-${group.id}`}>
              {localize(group.title, locale)}
            </a>
          ))}
      </nav>
      {groups.map((group) => {
        const entries = concepts.filter(
          (item) => giftConceptGroup(item.slug) === group.id,
        );
        if (!entries.length) return null;
        return (
          <section
            className="ramadan-concept-group"
            key={group.id}
            id={`ramadan-concepts-${group.id}`}
          >
            <div className="ramadan-concept-group-heading">
              <h3>{localize(group.title, locale)}</h3>
              <p>{localize(group.note, locale)}</p>
            </div>
            <div className="ramadan-concept-grid">
              {entries.map((item) => {
                const name = localize(item.name, locale);
                const contents = item.specs.find(
                  (spec) => spec.label.en === "Proposed contents",
                );
                return (
                  <article className="ramadan-concept-card" key={item.id}>
                    <Link
                      href={`/${locale}/products/${item.slug}`}
                      className="ramadan-concept-photo"
                      aria-label={text(
                        locale,
                        `View concept: ${name}`,
                        `عرض التصوّر: ${name}`,
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={text(
                          locale,
                          `AI-generated illustration of ${name}`,
                          `صورة توضيحية مولّدة بالذكاء الاصطناعي لتصوّر ${name}`,
                        )}
                        fill
                        sizes="(max-width: 540px) 48vw, (max-width: 900px) 32vw, 25vw"
                      />
                      <span className="ramadan-concept-badge">
                        {text(locale, "Design preview", "تصوّر تصميم")}
                      </span>
                    </Link>
                    <div className="ramadan-concept-info">
                      <h4>
                        <Link href={`/${locale}/products/${item.slug}`}>
                          {name}
                        </Link>
                      </h4>
                      {item.enquiryListing && item.price > 0 && (
                        <p>
                          {text(locale, "Indicative price", "سعر استرشادي")} ·{" "}
                          {formatPrice(item.price, locale)}
                        </p>
                      )}
                      {contents && <p>{localize(contents.value, locale)}</p>}
                      <span className="ramadan-concept-unavailable">
                        {text(
                          locale,
                          "Not available to order",
                          "غير متاح للطلب",
                        )}
                      </span>
                      <Link
                        className="text-link"
                        href={`/${locale}/products/${item.slug}`}
                      >
                        {text(locale, "Explore the concept", "تعرّف على التصوّر")}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
