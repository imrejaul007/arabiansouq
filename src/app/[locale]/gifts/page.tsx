import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./gift-guides.module.css";
import { giftGuideGroups, giftGuides, giftGuidePath } from "@/lib/gift-guides";
import { isLocale, type Locale } from "@/lib/catalog";
import { isDatabaseConfigured } from "@/lib/db";
import { getCatalogPage } from "@/lib/store-catalog";
import { ProductCard } from "@/components/product-card";
import { text, pageMetadata, launchReady } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
async function loadGifts(locale: Locale) {
  try {
    if (!(await isStoreIndexable())) return [];
    const result = await getCatalogPage({
      locale,
      first: 8,
      query: "category:gifts",
      availableOnly: true,
    });
    return result.products;
  } catch (error) {
    console.error(
      "Gift hub catalogue lookup failed.",
      error instanceof Error ? error.name : "Catalogue error",
    );
    return [];
  }
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    ...pageMetadata(
      locale,
      text(
        locale,
        "Gift ideas by recipient, occasion and budget",
        "أفكار هدايا حسب الشخص والمناسبة والميزانية",
      ),
      text(
        locale,
        "Choose a gift for your sister, siblings, parents, friends or a whole family. Compare oud, attar, jewellery and Arabian dress for birthdays, Eid and family visits.",
        "اختر هدية لأختك أو لإخوتك أو لوالديك أو للعائلة كلها. قارن بين العود والعطور الزيتية والمجوهرات والأزياء العربية لأعياد الميلاد والعيد والزيارات العائلية.",
      ),
      "/gifts",
    ),
    robots: { index: launchReady(), follow: launchReady() },
  };
}
export default async function Gifts({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const products = await loadGifts(locale);
  return (
    <>
      <section className="gift-feature">
        <div className="gift-feature-copy">
          <h1>{text(locale, "Who is your gift for?", "لمن تختار الهدية؟")}</h1>
          <p>
            {text(
              locale,
              "Choose something for your sister, a friend or a family you’re visiting. Start with the person, the occasion or the budget you have in mind.",
              "لأختك أو لصديق عزيز أو لعائلة تزورها، ابدأ بمن ستُهديه، أو اختر المناسبة والميزانية التي تناسبك.",
            )}
          </p>
          <a className="button light" href="#gift-ideas">
            {text(locale, "Find a gift idea", "ابحث عن فكرة هدية")}
          </a>
          <Link className="text-link" href={`/${locale}/ramadan-gifts`}>
            {text(
              locale,
              "Explore Ramadan gift ideas",
              "اكتشف أفكار هدايا رمضان",
            )}
          </Link>
          <Link
            className="text-link"
            href={`/${locale}/ramadan-gifts#gift-concepts`}
          >
            {text(
              locale,
              "Preview Ramadan gift-box designs",
              "شاهد تصوّرات صناديق هدايا رمضان",
            )}
          </Link>
        </div>
        <div className="gift-feature-image">
          <Image
            src="/images/gifting.webp"
            alt={text(
              locale,
              "Beautifully wrapped Arabian gift concepts",
              "تصوّرات لهدايا عربية بتغليف أنيق",
            )}
            fill
            priority
            sizes="(max-width:600px) 100vw,50vw"
          />
        </div>
      </section>
      <nav
        id="gift-ideas"
        className={`container ${styles.directory}`}
        aria-labelledby="gift-directory-title"
      >
        <h2 id="gift-directory-title">
          {text(locale, "Browse gift ideas", "تصفّح أفكار الهدايا")}
        </h2>
        <div className={styles.groups}>
          {giftGuideGroups.map((group) => (
            <section key={group.id} className={styles.group}>
              <h3>{group.title[locale]}</h3>
              <div className={styles.links}>
                {giftGuides
                  .filter((guide) => guide.group === group.id)
                  .map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/${locale}${giftGuidePath(guide.slug)}`}
                    >
                      {guide.label[locale]}
                    </Link>
                  ))}
                {group.id === "occasion" && (
                  <Link href={`/${locale}/ramadan-gifts`}>
                    {text(locale, "Ramadan", "رمضان")}
                  </Link>
                )}
                {group.id === "people" && (
                  <Link href={`/${locale}/corporate-gifting`}>
                    {text(locale, "Clients and teams", "العملاء وفِرق العمل")}
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
      </nav>
      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {text(locale, "THOUGHTFULLY TOGETHER", "اختيارات تتكامل")}
            </p>
            <h2>
              {text(
                locale,
                "The curated gift collection.",
                "مجموعة الهدايا المختارة.",
              )}
            </h2>
          </div>
          <Link className="text-link" href={`/${locale}/collections/gifts`}>
            {text(locale, "All gift sets", "كلّ مجموعات الهدايا")}
          </Link>
        </div>
        {products.length ? (
          <div className="product-grid">
            {products
              .filter((p) => p.category === "gifts")
              .map((p) => (
                <ProductCard locale={locale} product={p} key={p.id} />
              ))}
          </div>
        ) : (
          <p className="bag-status">
            {text(
              locale,
              "There are no gift-set offers to show here at the moment.",
              "لا توجد عروض مجموعات هدايا لعرضها هنا حالياً.",
            )}{" "}
            {isDatabaseConfigured() && (
              <Link
                className="text-link"
                href={`/${locale}/contact#gift-enquiry`}
              >
                {text(locale, "Ask about a gift", "استفسر عن هدية")}
              </Link>
            )}
          </p>
        )}
      </section>
      <section className="container info-grid" style={{ paddingBottom: 70 }}>
        <div className="info-card">
          <p className="eyebrow">{text(locale, "PERSONAL", "شخصيّة")}</p>
          <h2>{text(locale, "A note that matters.", "رسالة لها معنى.")}</h2>
          <p>
            {text(
              locale,
              "Bring your favourite pieces together and plan a personal note to go with them.",
              "اجمع القطع التي تحبّها وفكّر في كلمات ترافق هديتك.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/gift-builder`}>
            {text(locale, "Build a gift selection", "كوّن اختياراتك")}
          </Link>
        </div>
        <div className="info-card">
          <p className="eyebrow">{text(locale, "CONSIDERED", "مدروسة")}</p>
          <h2>{text(locale, "Their size. Their style.", "مقاسهم. ذوقهم.")}</h2>
          <p>
            {text(
              locale,
              "Choose the right garment size and jewellery option for each piece.",
              "اختر مقاس الملابس وخيار المجوهرات المناسب لكلّ قطعة.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/size-guide`}>
            {text(locale, "Explore sizing", "اكتشف المقاسات")}
          </Link>
        </div>
        <div className="info-card">
          <p className="eyebrow">
            {text(locale, "FOR YOUR BUSINESS", "لشركتك")}
          </p>
          <h2>{text(locale, "A meaningful gesture.", "لفتة تحمل التقدير.")}</h2>
          <p>
            {text(
              locale,
              "Explore the planning details for gifts to colleagues, clients and teams.",
              "تعرّف إلى تفاصيل تخطيط الهدايا للزملاء والعملاء والفِرق.",
            )}
          </p>
          <Link className="text-link" href={`/${locale}/corporate-gifting`}>
            {text(locale, "Corporate gifting", "هدايا الشركات")}
          </Link>
        </div>
      </section>
    </>
  );
}
