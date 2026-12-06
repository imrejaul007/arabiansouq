import { guideProductTypes } from "@/lib/content/gift-guide-types";
import { collectionGuides, guidePath } from "@/lib/collection-guides";
import { GiftAllowance } from "@/components/gift-allowance";
import { giftProductInterests } from "@/lib/gift-product-interests";
import { giftProductTypeLabels, isGiftProductType } from "@/lib/gifting";
import { budgets, budgetPath } from "@/lib/budget-pages";
import { BudgetPage, budgetMetadata } from "@/components/budget-page";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, isLocale } from "@/lib/catalog";
import {
  getGiftGuide,
  giftGuidePath,
  giftTypeCategory,
} from "@/lib/gift-guides";
import {
  guideProductTypes,
  type GiftGuide,
} from "@/lib/content/gift-guide-types";
import { getGiftGuideProducts } from "@/lib/gift-guide-store";
import {
  getSiteUrl,
  launchReady,
  pageMetadata,
  safeJsonLd,
  text,
} from "@/lib/site";
import { isDatabaseConfigured } from "@/lib/db";
import { productPath } from "@/lib/product-presentation";
import {
  GiftChoices,
  GiftSituations,
  GiftQuestions,
  GiftSources,
} from "@/components/gift-guide-reading";
import { GiftGuideConcepts } from "@/components/gift-guide-concepts";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { ProductCard } from "@/components/product-card";
import styles from "../gift-guides.module.css";

type Props = {
  params: Promise<{ locale: string; intent: string }>;
  searchParams: Promise<{ enquiry?: string | string[] }>;
};

function guideCategories(guide: GiftGuide) {
  return [
    ...new Set(guideProductTypes(guide).map((type) => giftTypeCategory[type])),
  ].flatMap((id) => categories.filter((category) => category.id === id));
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale, intent } = await params;
  const entry = budgets.find(([n]) => budgetPath(n) === giftGuidePath(intent));
  if (isLocale(locale) && entry) {
    const metadata = await budgetMetadata(locale, entry);
    if ((await searchParams).enquiry === undefined) return metadata;
    return { ...metadata, robots: { ...metadata.robots, index: false } };
  }
  const guide = getGiftGuide(intent);
  if (!isLocale(locale) || !guide) notFound();
  const primaryCategory = guideCategories(guide)[0];
  return {
    ...pageMetadata(
      locale,
      guide.title[locale],
      guide.summary[locale],
      giftGuidePath(intent),
      primaryCategory
        ? { image: primaryCategory.image, imageAlt: guide.title[locale] }
        : {},
    ),
    robots: {
      index: launchReady() && (await searchParams).enquiry === undefined,
      follow: launchReady(),
    },
  };
}

export default async function GiftGuidePage({ params, searchParams }: Props) {
  const { locale, intent } = await params;
  const entry = budgets.find(([n]) => budgetPath(n) === giftGuidePath(intent));
  if (isLocale(locale) && entry)
    return (
      <BudgetPage
        locale={locale}
        entry={entry}
        received={(await searchParams).enquiry === "received"}
      />
    );
  const guide = getGiftGuide(intent);
  if (!isLocale(locale) || !guide) notFound();

  const { available: products, references } = await getGiftGuideProducts(
    locale,
    guide,
  );
  const t = (en: string, ar: string) => text(locale, en, ar);
  const base = `${getSiteUrl()}/${locale}`;
  const url = base + giftGuidePath(intent);
  const crumbs = [
    { name: t("Home", "الرئيسية"), href: `/${locale}`, item: base },
    {
      name: t("Gift ideas", "أفكار الهدايا"),
      href: `/${locale}/gifts`,
      item: `${base}/gifts`,
    },
    {
      name: guide.title[locale],
      href: `/${locale}${giftGuidePath(intent)}`,
      item: url,
    },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        name: guide.title[locale],
        description: guide.summary[locale],
        inLanguage: locale,
        isPartOf: { "@id": `${getSiteUrl()}#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map(({ name, item }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        })),
      },
    ],
  };
  const shopTypes = Object.entries(giftProductInterests)
    .filter(([, detail]) => detail.guide === guide.slug)
    .map(([key]) => key)
    .filter(isGiftProductType);
  const giftCategories = guideCategories(guide);
  const primaryCategory = giftCategories[0];
  return (
    <article className={`container ${styles.guide}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <nav
        className={styles.crumbs}
        aria-label={t("Breadcrumb", "مسار التصفّح")}
      >
        {crumbs.slice(0, 2).map((crumb) => (
          <Link href={crumb.href} key={crumb.href}>
            {crumb.name}
          </Link>
        ))}
        <span aria-current="page">{guide.label[locale]}</span>
      </nav>
      <header className={styles.intro}>
        <div>
          <h1>{guide.title[locale]}</h1>
          <p>{guide.intro[locale]}</p>
          <a className="text-link" href="#ideas">
            {t("Compare gift ideas", "قارن أفكار الهدايا")}
          </a>
        </div>
        {primaryCategory && (
          <div className={styles.image}>
            <Image
              src={primaryCategory.image}
              alt=""
              fill
              sizes="(max-width: 700px) 90vw, 37vw"
              priority
            />
          </div>
        )}
      </header>
      {giftCategories.length > 0 && (
        <section className={styles.block}>
          <h2>{t("Explore the collection", "اكتشف المجموعة")}</h2>
          {products.length > 0 ? (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  selectedVariantId={
                    product.variants.find((v) => v.available)?.id
                  }
                  locale={locale}
                />
              ))}
            </div>
          ) : (
            <p>
              {t(
                "There are no matching offers to show here. Explore the collections for product details and sizes.",
                "لا توجد عروض مطابقة لعرضها هنا حالياً. تصفّح المجموعات للتعرّف إلى تفاصيل القطع ومقاساتها.",
              )}{" "}
              {isDatabaseConfigured() && (
                <a className="text-link" href="#gift-enquiry">
                  {t("Ask about availability", "استفسر عن التوفّر")}
                </a>
              )}
            </p>
          )}
          {references.length > 0 && (
            <div>
              <h3>
                {t("Product details to compare", "تفاصيل منتجات للمقارنة")}
              </h3>
              <ul>
                {references.map((product) => (
                  <li key={product.id}>
                    <Link
                      className="text-link"
                      href={`/${locale}${productPath(product)}`}
                    >
                      {product.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className={styles.links}>
            {shopTypes.map((type) => {
              const label = giftProductTypeLabels[type][locale];
              return (
                <Link key={type} href={`/${locale}/shop?type=${type}`}>
                  {t("Browse " + label.toLowerCase(), "تصفّح " + label)}
                </Link>
              );
            })}
            {giftCategories.map((category) => (
              <Link
                key={category.id}
                href={`/${locale}/collections/${category.id}${guide.belowAed !== undefined ? `?budget=under${guide.belowAed}` : ""}`}
              >
                {category.name[locale]}
              </Link>
            ))}
          </div>
        </section>
      )}
      {guide.belowAed !== undefined && (
        <GiftAllowance locale={locale} limit={guide.belowAed} />
      )}
      <GiftChoices guide={guide} locale={locale} />
      {primaryCategory && <GiftGuideConcepts guide={guide} locale={locale} />}
      <GiftSituations guide={guide} locale={locale} />
      <GiftEnquiry
        locale={locale}
        guide={guide}
        received={(await searchParams).enquiry === "received"}
      />
      <GiftQuestions guide={guide} locale={locale} />
      <GiftSources guide={guide} locale={locale} />
      <nav className={styles.block} aria-labelledby="related-gift-guides">
        <h2 id="related-gift-guides">
          {t("More gift ideas", "المزيد من أفكار الهدايا")}
        </h2>
        <div className={styles.links}>
          {collectionGuides
            .filter((g) => guideProductTypes(guide).includes(g.type))
            .map((g) => (
              <Link key={g.type} href={"/" + locale + guidePath(g)}>
                {g.title[locale]}
              </Link>
            ))}
          {guide.related
            .map(getGiftGuide)
            .filter((item) => !!item)
            .map((item) => (
              <Link
                href={`/${locale}${giftGuidePath(item.slug)}`}
                key={item.slug}
              >
                {item.title[locale]}
              </Link>
            ))}
          {["eid", "for-hosts", "for-family", "for-parents"].includes(
            intent,
          ) && (
            <Link href={`/${locale}/ramadan-gifts`}>
              {t("Ramadan gift ideas", "أفكار هدايا رمضان")}
            </Link>
          )}
          {intent === "for-colleague" && (
            <Link href={`/${locale}/corporate-gifting`}>
              {t("Corporate gifting", "هدايا الشركات")}
            </Link>
          )}
          {(guide.sizeUnknown ||
            guide.choices.some(
              (choice) => choice.type === "abaya" || choice.type === "jalabiya",
            )) && (
            <Link href={`/${locale}/size-guide`}>
              {t("Size guide", "دليل المقاسات")}
            </Link>
          )}
          {(guide.belowAed || guide.group === "occasion") && (
            <Link href={`/${locale}/delivery`}>
              {t("UAE delivery information", "معلومات التوصيل داخل الإمارات")}
            </Link>
          )}
          <Link href={`/${locale}/gifts`}>
            {t("All gift ideas", "كل أفكار الهدايا")}
          </Link>
        </div>
      </nav>
    </article>
  );
}
