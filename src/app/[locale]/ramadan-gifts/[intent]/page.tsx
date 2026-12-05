import { cache } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale, localize, type Locale } from "@/lib/catalog";
import { getPublishedLanding } from "@/lib/editorial-store";
import { giftRecipients, landingGiftRecipient } from "@/lib/gifting";
import { findRamadanGifts } from "@/lib/gifting-store";
import { launchReady, pageMetadata, text } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
import { GuideContent } from "@/components/guide-content";
import { EditorialRelated } from "@/components/editorial-related";
import { ProductCard } from "@/components/product-card";

type Props = {
  params: Promise<{ locale: string; intent: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
const readCollection = cache(
  async (locale: Locale, intent: string, after?: string) => {
    const page = await getPublishedLanding(`/ramadan-gifts/${intent}`);
    if (!page) return null;
    const result = await findRamadanGifts(
      locale,
      { recipient: landingGiftRecipient(page.path!) },
      24,
      after,
      page.productQuery,
    );
    return { page, result };
  },
);
export async function generateMetadata({ params, searchParams }: Props) {
  const [{ locale, intent }, search] = await Promise.all([
    params,
    searchParams,
  ]);
  if (!isLocale(locale)) return {};
  const after = typeof search.after === "string" ? search.after : undefined;
  const [ready, data] = await Promise.all([
    isStoreIndexable(),
    readCollection(locale, intent, after),
  ]);
  if (!data) return { robots: { index: false, follow: false } };
  const { page, result } = data;
  const continued = !!after && !result.cursorReset;
  const path = `${page.path}${continued ? `?after=${encodeURIComponent(after!)}` : ""}`;
  return {
    ...pageMetadata(
      locale,
      localize(page.seoTitle ?? page.title, locale),
      localize(page.seoDescription ?? page.excerpt, locale),
      path,
      { image: page.image, includeLanguageAlternates: !continued },
    ),
    robots: {
      index: ready && result.products.length > 0 && !result.cursorReset,
      follow: launchReady(),
    },
  };
}
export default async function RamadanCollection({
  params,
  searchParams,
}: Props) {
  const [{ locale, intent }, search] = await Promise.all([
    params,
    searchParams,
  ]);
  if (!isLocale(locale)) notFound();
  const after = typeof search.after === "string" ? search.after : undefined;
  const data = await readCollection(locale, intent, after);
  if (!data) {
    const recipient = giftRecipients.find((known) => known === intent);
    if (!recipient) notFound();
    if (recipient === "corporate") redirect(`/${locale}/corporate-gifting`);
    redirect(`/${locale}/ramadan-gifts?recipient=${recipient}#gift-finder`);
  }
  const { page, result } = data;
  if (result.cursorReset) redirect(`/${locale}${page.path}`);
  const continued = !!after;
  return (
    <section className="container page-section">
      <nav
        className="breadcrumbs"
        aria-label={text(locale, "Breadcrumb", "مسار التصفّح")}
      >
        <Link href={`/${locale}/ramadan-gifts`}>
          {text(locale, "Ramadan gifts", "هدايا رمضان")}
        </Link>
      </nav>
      <header className="page-intro">
        <p className="eyebrow">
          {text(locale, "THE RAMADAN EDIT", "مختارات رمضان")}
        </p>
        <h1>{localize(page.title, locale)}</h1>
        {!continued && <p>{localize(page.excerpt, locale)}</p>}
      </header>
      {result.cursorReset && (
        <p role="status">
          {text(
            locale,
            "The selection has been refreshed. You are viewing the first page.",
            "تم تحديث الاختيارات. أنت الآن في الصفحة الأولى.",
          )}
        </p>
      )}
      {result.products.length > 0 ? (
        <div className="product-grid">
          {result.products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <p>
          {text(
            locale,
            "No available gifts match this collection. Explore our gift guides or return to all Ramadan gifts.",
            "لا توجد حالياً هدايا متاحة ضمن هذه المجموعة. استكشف أدلة الهدايا أو عُد إلى جميع هدايا رمضان.",
          )}
        </p>
      )}
      <nav
        className="gift-recipient-links"
        aria-label={text(locale, "Collection pages", "صفحات المجموعة")}
      >
        {continued && (
          <Link className="text-link" href={`/${locale}${page.path}`}>
            {text(locale, "First page", "الصفحة الأولى")}
          </Link>
        )}
        {result.pageInfo.hasNextPage && result.pageInfo.endCursor && (
          <Link
            className="button"
            href={`/${locale}${page.path}?after=${encodeURIComponent(result.pageInfo.endCursor)}`}
          >
            {text(locale, "More matching gifts", "المزيد من الهدايا المناسبة")}
          </Link>
        )}
      </nav>
      {!continued && (
        <div className="prose-page">
          <GuideContent locale={locale} sections={page.sections} />
          <EditorialRelated locale={locale} entry={page} />
        </div>
      )}
      <Link className="text-link" href={`/${locale}/ramadan-gifts`}>
        {text(locale, "More Ramadan gift ideas", "المزيد من أفكار هدايا رمضان")}
      </Link>
    </section>
  );
}
