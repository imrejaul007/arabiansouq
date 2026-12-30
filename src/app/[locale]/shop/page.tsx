import {
  CatalogueInterruption,
  catalogueUnavailable,
} from "@/components/catalogue-interruption";
import { categoryEnquiryInterest, searchAnswers } from "@/lib/answer-search";
import { GuideLinks } from "@/components/collection-guide-links";
import { OrderingHelp } from "@/components/ordering-help";
import Link from "next/link";
import { giftSearchAdvice } from "@/lib/gift-search-enquiry";
import { bookForScope } from "@/lib/content/gift-guidebooks";
import { GiftQuestionResults } from "@/components/gift-question-results";
import { browseOptions, browseHref, type BrowseParams } from "@/lib/browse";
import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/catalog";
import { getBrowsePage } from "@/lib/catalogue-page";
import { catalogueMetadata, publicShopLanding } from "@/lib/catalogue-seo";
import { DiscoverySchema } from "@/components/discovery-schema";
import { getStoreBrands } from "@/lib/brands";
import { isDatabaseConfigured } from "@/lib/db";
import { text, launchReady } from "@/lib/site";
import {
  shoppingMatches,
  searchGiftGuides,
  searchGiftProductInterests,
  giftSearchDestination,
} from "@/lib/gift-search";
import { giftProductInterests } from "@/lib/gift-product-interests";
import { isGiftProductType } from "@/lib/gifting";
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
  const search = await searchParams;
  const book = bookForScope(search.scope);
  if (book)
    return {
      title: book.title[locale],
      alternates: null,
      openGraph: null,
      twitter: null,
      robots: { index: false, follow: launchReady() },
    };
  const page = await getBrowsePage(locale, search).catch(catalogueUnavailable);
  if (!page) return { robots: { index: false, follow: false } };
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
  const search = await searchParams;
  if (search.apply === "filters")
    redirect(browseHref(`/${locale}/shop`, browseOptions(search)));
  const book = bookForScope(search.scope);
  if (book)
    return (
      <div className="container page-section">
        <GiftQuestionResults
          book={book}
          locale={locale}
          query={browseOptions(search).q}
          scoped
        />
      </div>
    );
  const browse = await getBrowsePage(locale, search).catch(
    catalogueUnavailable,
  );
  if (!browse) return <CatalogueInterruption locale={locale} />;
  const { options, result, resetCursor } = browse;
  if (resetCursor) redirect(browseHref(`/${locale}/shop`, options));
  const storeBrands = await getStoreBrands().catch(catalogueUnavailable);
  if (!storeBrands) return <CatalogueInterruption locale={locale} />;
  const { q } = options;
  const showGuides =
    Boolean(q) &&
    !options.after &&
    options.category === "all" &&
    options.brand === "all" &&
    options.budget === "all" &&
    !options.stocked &&
    !options.type;
  const { city, limit, requestedLimit, statedBudget, budgetOnly } =
    shoppingMatches(q);
  // Inclusive searches can include the item at the cap; an “under” guide excludes it.
  const answers = showGuides ? searchAnswers(q) : [];
  const matches = showGuides
    ? searchGiftGuides(q, 12).filter((g) => !statedBudget || !g.belowAed)
    : [];
  const guides = matches.slice(0, 3);
  const interests = showGuides ? searchGiftProductInterests(q) : [];
  const directInterest =
    showGuides && !interests.length ? categoryEnquiryInterest(q) : undefined;
  if (directInterest) interests.push(directInterest);
  const shopInterests = interests.filter(isGiftProductType);
  const advice = showGuides
    ? giftSearchAdvice(matches, {
        city: city?.[0],
        limit,
        requestedLimit,
        statedBudget,
        queryText: q,
        interests,
      })
    : undefined;
  const briefPath = advice?.path;
  const showInclusiveShortcut = statedBudget && !shopInterests.length;
  const showBudgetShortcut =
    requestedLimit === limit &&
    limit &&
    !guides.some((g) => g.belowAed === limit);
  const destination = showGuides
    ? giftSearchDestination(q, guides.length > 0)
    : undefined;
  const hasGiftGuidance =
    guides.length > 0 ||
    !!destination ||
    Boolean((budgetOnly || directInterest) && briefPath);
  const t = (en: string, ar: string) => text(locale, en, ar);

  return (
    <section className="container page-section">
      {publicShopLanding({ options, result, resetCursor }) && (
        <DiscoverySchema
          locale={locale}
          path="/shop"
          title={t(
            "Shop Arabian fragrances, oud, fashion and gifts",
            "تسوّق العطور العربية والعود والأزياء والهدايا",
          )}
          description={t(
            "Browse products and enquiry designs, and confirm item options and delivery before ordering.",
            "تصفّح المنتجات والتصاميم المتاحة للاستفسار وأكّد الخيارات والتوصيل قبل الطلب.",
          )}
          products={result.products}
          includeEnquiries
        />
      )}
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
      {(hasGiftGuidance || answers.length > 0) && (
        <h2 className={styles.productsTitle}>
          {t("Product results", "نتائج المنتجات")}
        </h2>
      )}
      <Catalogue
        hasGiftGuidance={hasGiftGuidance || answers.length > 0}
        hasEnquiryLink={
          hasGiftGuidance &&
          isDatabaseConfigured() &&
          Boolean(briefPath || (!guides.length && destination === "/gifts"))
        }
        key={JSON.stringify(options)}
        locale={locale}
        brands={storeBrands}
        products={result.products}
        options={options}
        pageInfo={result.pageInfo}
      />
      <OrderingHelp locale={locale} />
      {showGuides && (city || showBudgetShortcut || showInclusiveShortcut) && (
        <div className="choices">
          {city && (
            <Link href={`/${locale}/locations/${city[0]}`}>
              {t("Plan a gift for " + city[1], "خطّط لهدية في " + city[2])}
            </Link>
          )}
          {showInclusiveShortcut && advice && (
            <Link href={advice.catalogueHref(`/${locale}/shop`)}>
              {t(
                "Browse gifts up to AED " + statedBudget,
                "تصفّح الهدايا حتى " + statedBudget + " درهم",
              )}
            </Link>
          )}
          {showBudgetShortcut && (
            <Link href={`/${locale}/gifts/under-${limit}-aed`}>
              {t(
                "Gifts under AED " + limit,
                "هدايا بأقل من " + limit + " درهم",
              )}
            </Link>
          )}
        </div>
      )}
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
          {advice && shopInterests.length > 0 && (
            <div className="choices">
              {shopInterests.map((interest) => {
                const cap = requestedLimit
                  ? t(
                      " under AED " + requestedLimit,
                      " بأقل من " + requestedLimit + " درهم",
                    )
                  : statedBudget
                    ? t(
                        " up to AED " + statedBudget,
                        " حتى " + statedBudget + " درهم",
                      )
                    : "";
                const label = giftProductInterests[interest][locale];
                return (
                  <Link
                    key={interest}
                    href={advice.catalogueHref(`/${locale}/shop`, interest)}
                  >
                    {t("Browse " + label.toLowerCase(), "تصفّح " + label) + cap}
                  </Link>
                );
              })}
            </div>
          )}
          <Link className="text-link" href={`/${locale}/gifts`}>
            {t("Browse all gift ideas", "تصفّح كل أفكار الهدايا")}
          </Link>
          {briefPath && isDatabaseConfigured() && (
            <Link className="text-link" href={`/${locale}${briefPath}`}>
              {directInterest
                ? t(
                    "Ask about availability of " +
                      giftProductInterests[directInterest].en.toLowerCase(),
                    "استفسر عن توفر " + giftProductInterests[directInterest].ar,
                  )
                : t(
                    "Ask for ideas with these preferences",
                    "اطلب أفكاراً تناسب هذه الاختيارات",
                  )}
            </Link>
          )}
          {!briefPath &&
            !guides.length &&
            destination === "/gifts" &&
            isDatabaseConfigured() && (
              <Link
                className="text-link"
                href={`/${locale}/contact?topic=gift-advice#gift-enquiry`}
              >
                {t(
                  "Ask for help choosing this gift",
                  "اطلب المساعدة في اختيار هذه الهدية",
                )}
              </Link>
            )}
        </section>
      )}
      {answers.length > 0 && (
        <section className={styles.guides} aria-labelledby="answer-results">
          <h2 id="answer-results">{t("Buying questions", "أسئلة الشراء")}</h2>
          <ul className={styles.results}>
            {answers.map((item) => (
              <li key={item.path}>
                <Link prefetch={false} href={"/" + locale + item.path}>
                  {item.question[locale]}
                </Link>
                <p>{item.answer[locale]}</p>
              </li>
            ))}
          </ul>
          <Link href={"/" + locale + "/answers"}>
            {t("Browse buying questions", "تصفّح أسئلة الشراء")}
          </Link>
        </section>
      )}
      <GuideLinks locale={locale} />
    </section>
  );
}
