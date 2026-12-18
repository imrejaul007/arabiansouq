import { ShoppingLinks } from "@/components/shopping";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./gift-guides.module.css";
import { searchQueryMaxLength } from "@/lib/browse";
import { giftHubCopy } from "@/lib/content/gift-hub";
import {
  giftGuideGroups,
  giftGuides,
  giftGuidePath,
  getGiftGuide,
} from "@/lib/gift-guides";
import { isLocale, type Locale } from "@/lib/catalog";
import { isDatabaseConfigured } from "@/lib/db";
import { getCatalogPage } from "@/lib/store-catalog";
import { ProductCard } from "@/components/product-card";
import {
  text,
  pageMetadata,
  launchReady,
  getSiteUrl,
  safeJsonLd,
} from "@/lib/site";
import { checkoutConfiguration } from "@/lib/commerce/settings";
async function loadGifts(locale: Locale) {
  try {
    const result = await getCatalogPage({
      locale,
      first: 8,
      query: "category:gifts",
      gifting: { productType: "gift-set" },
      includeSamples: false,
      includeEnquiries: true,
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
      giftHubCopy.title[locale],
      giftHubCopy.summary[locale],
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
  const [products, checkout] = await Promise.all([
    loadGifts(locale),
    checkoutConfiguration(),
  ]);
  const ready =
    checkout.checkoutEnabled &&
    products.some(
      (product) =>
        !product.sample &&
        product.variants.some((variant) => variant.available),
    );
  const base = getSiteUrl() + "/" + locale;
  const groups = giftGuideGroups.map((group) => ({
    ...group,
    guides: giftGuides.filter((guide) => guide.group === group.id),
  }));
  const orderedGuides = groups.flatMap((group) => group.guides);
  const directorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": base + "/gifts",
    url: base + "/gifts",
    name: giftHubCopy.heading[locale],
    description: giftHubCopy.summary[locale],
    inLanguage: locale,
    isPartOf: { "@id": getSiteUrl() + "#website" },
    mainEntity: {
      "@type": "ItemList",
      "@id": base + "/gifts#gift-ideas",
      numberOfItems: orderedGuides.length,
      itemListElement: orderedGuides.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.label[locale],
        url: base + giftGuidePath(g.slug),
      })),
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(directorySchema) }}
      />
      <section className="gift-feature">
        <div className="gift-feature-copy">
          <h1>{giftHubCopy.heading[locale]}</h1>
          <p>{giftHubCopy.intro[locale]}</p>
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
            href={`/${locale}/ramadan-gifts/guidebook`}
          >
            {text(
              locale,
              "Ramadan gift questions and answers",
              "أسئلة وأجوبة عن هدايا رمضان",
            )}
          </Link>
          <Link className="text-link" href={`/${locale}/gift-buying`}>
            {text(
              locale,
              "Gift buying questions in the UAE",
              "أسئلة شراء الهدايا في الإمارات",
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
            preload
            sizes="(max-width:600px) 100vw,50vw"
          />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <h2>
              {text(locale, "Gift sets & designs", "مجموعات وتصاميم الهدايا")}
            </h2>
          </div>
          <Link className="text-link" href={`/${locale}/collections/gifts`}>
            {text(locale, "All gift sets", "كلّ مجموعات الهدايا")}
          </Link>
        </div>
        {products.some((product) => product.enquiryListing) && (
          <p className="retail-shelf-note">
            {text(
              locale,
              "Request confirmation of the contents, price and availability of enquiry designs before ordering.",
              "اطلب تأكيد المحتويات والسعر وتوفّر التصاميم المعروضة للاستفسار قبل الطلب.",
            )}
          </p>
        )}
        {products.length ? (
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard
                locale={locale}
                product={p}
                key={p.id}
                selectedVariantId={p.variants.find((v) => v.available)?.id}
              />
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
                href={`/${locale}/contact?topic=gift-advice&interest=gift-set#gift-enquiry`}
              >
                {text(locale, "Ask about a gift", "استفسر عن هدية")}
              </Link>
            )}
          </p>
        )}
      </section>
      <ShoppingLinks locale={locale} ready={ready} />
      <nav
        id="gift-ideas"
        className={`container ${styles.directory}`}
        aria-labelledby="gift-directory-title"
      >
        <h2 id="gift-directory-title">
          {text(locale, "Browse gift ideas", "تصفّح أفكار الهدايا")}
        </h2>
        <form
          role="search"
          aria-label={text(locale, "Find a gift guide", "ابحث عن دليل هدايا")}
          className={styles.finder}
          action={`/${locale}/shop`}
        >
          <label htmlFor="gift-guide-query">
            {text(
              locale,
              "Who or what occasion do you have in mind?",
              "لمن تختار الهدية، وما المناسبة؟",
            )}
          </label>
          <div>
            <input
              id="gift-guide-query"
              name="q"
              type="search"
              dir="auto"
              maxLength={searchQueryMaxLength}
              required
              placeholder={text(
                locale,
                "For example, an Eid gift for my sister",
                "مثلاً: هدية العيد لأختي",
              )}
            />
            <button className="button dark" type="submit">
              {text(locale, "Find gift ideas", "ابحث عن أفكار")}
            </button>
          </div>
        </form>
        <ul
          className={styles.groupLinks}
          aria-label={text(
            locale,
            "Jump to a gift guide section",
            "انتقل إلى قسم من أدلة الهدايا",
          )}
        >
          {groups.map((group) => (
            <li key={group.id}>
              <a href={"#gift-group-" + group.id}>{group.title[locale]}</a>
            </li>
          ))}
        </ul>
        <div className={styles.groups}>
          {groups.map((group) => (
            <section
              key={group.id}
              id={"gift-group-" + group.id}
              className={styles.group}
            >
              <h3>{group.title[locale]}</h3>
              <div className={styles.links}>
                {group.guides.map((guide) => (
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
      <section
        id="gift-by-situation"
        className="section container"
        aria-labelledby="gift-by-situation-title"
      >
        <h2 id="gift-by-situation-title">
          {giftHubCopy.situationsTitle[locale]}
        </h2>
        <div className={styles.scenarios}>
          {giftHubCopy.situations.map((item) => (
            <div key={item.title.en}>
              <h3>{item.title[locale]}</h3>
              <p>{item.body[locale]}</p>
              <div className={styles.links}>
                {item.links
                  .map(getGiftGuide)
                  .filter((g) => !!g)
                  .map((g) => (
                    <Link
                      key={g.slug}
                      href={`/${locale}${giftGuidePath(g.slug)}`}
                    >
                      {g.title[locale]}
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="container info-grid" style={{ paddingBottom: 70 }}>
        {giftHubCopy.tools.map((item) => (
          <div className="info-card" key={item.path}>
            <h2>{item.title[locale]}</h2>
            <p>{item.body[locale]}</p>
            <Link className="text-link" href={`/${locale}${item.path}`}>
              {item.label[locale]}
            </Link>
          </div>
        ))}
      </section>
    </>
  );
}
