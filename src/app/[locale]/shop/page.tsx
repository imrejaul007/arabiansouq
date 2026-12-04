import Link from "next/link";
import { browseCanonicalPath, type BrowseParams } from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getBrowsePage } from "@/lib/catalogue-page";
import { catalogueMetadata } from "@/lib/catalogue-seo";
import { getStoreBrands } from "@/lib/brands";
import { text } from "@/lib/site";
import { searchGiftGuides, giftSearchDestination } from "@/lib/gift-search";
import { giftGuidePath } from "@/lib/gift-guides";
import styles from "./search.module.css";
import { Catalogue } from "@/components/catalogue";
export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<BrowseParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = await getBrowsePage(locale, await searchParams);
  return catalogueMetadata(
    locale,
    text(
      locale,
      "Shop Arabian fragrances, oud, fashion and gifts",
      "تسوّق العطور العربية والعود والأزياء والهدايا",
    ),
    text(
      locale,
      "Explore Arabian fragrance, fashion, jewellery and meaningful gifts.",
      "اكتشف العطور والأزياء والمجوهرات والهدايا العربية.",
    ),
    "/shop",
    page,
  );
}
export default async function Shop({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<BrowseParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { options, result, resetCursor } = await getBrowsePage(
    locale,
    await searchParams,
  );
  if (resetCursor) redirect(browseCanonicalPath(`/${locale}/shop`, options));
  const { q } = options;
  const showGuides =
    Boolean(q) &&
    !options.after &&
    options.category === "all" &&
    options.brand === "all" &&
    options.budget === "all";
  const guides = showGuides ? searchGiftGuides(q, 3) : [];
  const destination = showGuides
    ? giftSearchDestination(q, guides.length > 0)
    : undefined;
  const hasGiftGuidance = guides.length > 0 || !!destination;
  const t = (en: string, ar: string) => text(locale, en, ar);

  return (
    <section className="container page-section">
      <div className="page-intro">
        {!q && (
          <p className="eyebrow">
            {t("THE ARABIAN SOUQ COLLECTION", "مجموعة السوق العربي")}
          </p>
        )}
        <h1>
          {q
            ? t("Search results", "نتائج البحث")
            : text(
                locale,
                "Shop Arabian fragrances, oud, fashion and gifts",
                "تسوّق العطور العربية والعود والأزياء والهدايا",
              )}
        </h1>
        {q ? (
          <p className={styles.query}>
            <bdi>{q}</bdi>
          </p>
        ) : (
          <p>
            {t(
              "Browse Arabian fragrance, oud, clothing, jewellery and gift sets.",
              "تصفّح العطور العربية والعود والأزياء والمجوهرات ومجموعات الهدايا.",
            )}
          </p>
        )}
      </div>
      {hasGiftGuidance && (
        <section
          className={styles.guides}
          aria-labelledby="matching-gift-guides"
        >
          <h2 id="matching-gift-guides">{t("Gift guides", "أدلة الهدايا")}</h2>
          {destination && destination !== "/gifts" && (
            <Link className="text-link" href={`/${locale}${destination}`}>
              {destination === "/ramadan-gifts"
                ? t("Explore Ramadan gifts", "اكتشف هدايا رمضان")
                : t("Explore corporate gifts", "اكتشف هدايا الشركات")}
            </Link>
          )}
          {guides.length > 0 && (
            <ul className={styles.results}>
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/${locale}${giftGuidePath(guide.slug)}`}>
                    {guide.title[locale]}
                  </Link>
                  <p>{guide.summary[locale]}</p>
                </li>
              ))}
            </ul>
          )}
          <Link className="text-link" href={`/${locale}/gifts`}>
            {t("Browse all gift ideas", "تصفّح كل أفكار الهدايا")}
          </Link>
        </section>
      )}
      {hasGiftGuidance && (
        <h2 className={styles.productsTitle}>
          {t("Product results", "نتائج المنتجات")}
        </h2>
      )}
      <Catalogue
        hasGiftGuidance={hasGiftGuidance}
        key={JSON.stringify(options)}
        locale={locale}
        brands={await getStoreBrands()}
        products={result.products}
        options={options}
        pageInfo={result.pageInfo}
      />
    </section>
  );
}
