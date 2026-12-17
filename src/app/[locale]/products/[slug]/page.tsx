import { PackComparison } from "@/components/pack-comparison";
import { collectionGuides, guidePath } from "@/lib/collection-guides";
import { GiftEnquiry } from "@/components/gift-enquiry";
import { getGiftBoxReading } from "@/lib/content/gift-box-reading";
import { isDatabaseConfigured } from "@/lib/db";
import { GiftBoxReadingNotes } from "@/components/gift-box-reading-notes";
import { BuyingGuides } from "@/components/buying-guides";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { cache } from "react";
import {
  categories,
  formatPrice,
  isLocale,
  localize,
  type Locale,
  type Product,
} from "@/lib/catalog";
import { checkoutDetails } from "@/lib/commerce/settings";
import { getStoreBrand } from "@/lib/brands";
import { getCatalog, getStoreProduct } from "@/lib/store-catalog";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import {
  productPath,
  productVariantPath,
  selectedProductVariant,
} from "@/lib/product-presentation";
import { productImages, productStructuredData } from "@/lib/product-seo";
import { isStoreIndexable } from "@/lib/site-indexing";
import {
  pageMetadata,
  text,
  safeJsonLd,
  getSiteUrl,
  launchReady,
} from "@/lib/site";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Deduplicate metadata and page lookups for this render without caching stock
// or prices across requests.
const loadProduct = cache(async (slug: string, locale: Locale) => {
  // Retired preview links point to the merchant records. Never substitute a new
  // product if the old slug has since become an actual merchant listing.
  const current = await getStoreProduct(slug, locale);
  if (
    current?.sample &&
    !current.enquiryListing &&
    (slug === "demo-al-mutalib-seyufi-salla-naqwah" ||
      slug === "demo-al-mutalib-zura-yaumi")
  ) {
    const merchant = await getStoreProduct(
      slug.slice("demo-al-mutalib-".length),
      locale,
    );
    if (merchant && !merchant.sample) return merchant;
  }
  return current;
});
const productUrl = (product: Product, locale: Locale) =>
  `${getSiteUrl()}/${locale}${productPath(product)}`;

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const [{ locale, slug }, search] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) return {};
  const product = await loadProduct(slug, locale);
  if (!product) return {};

  const canonical = productUrl(product, locale);
  const languages: Record<string, string> = { [locale]: canonical };
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  try {
    // Only claim a language alternate when the provider resolves the same stable
    // product ID in that language; a translated handle is never guessed.
    const alternate = await loadProduct(product.slug, otherLocale);
    if (alternate?.id === product.id)
      languages[otherLocale] = productUrl(alternate, otherLocale);
  } catch {
    // A missing alternate must not take the current product offline.
  }
  languages["x-default"] = languages.ar || canonical;

  const title = localize(product.name, locale);
  const description = localize(product.description, locale)
    .replace(/\s+/g, " ")
    .trim();
  const variant = selectedProductVariant(
    product,
    typeof search.variant === "string" ? search.variant : undefined,
  );
  const images = productImages(product, getSiteUrl(), variant?.id);
  const imageAlt = `${title}${variant ? ` — ${localize(variant.label, locale)}` : ""}`;
  const metadata = pageMetadata(
    locale,
    title,
    description,
    productPath(product),
    { image: images[0] ?? null, imageAlt },
  );
  return {
    ...metadata,
    alternates: { canonical, languages },
    robots: {
      index: !product.sample && (await isStoreIndexable()),
      follow: launchReady(),
    },
    openGraph: {
      ...metadata.openGraph,
      url:
        variant && search.variant === variant.id
          ? `${getSiteUrl()}${productVariantPath(product, variant.id, locale)}`
          : canonical,
      images: images.slice(0, 4).map((url) => ({ url, alt: imageAlt })),
    },
    twitter: {
      ...metadata.twitter,
      images: images.slice(0, 4).map((url) => ({ url, alt: imageAlt })),
    },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const product = await loadProduct(slug, locale);
  if (!product) notFound();
  if (slug !== product.slug)
    permanentRedirect(`/${locale}${productPath(product)}`);

  const design = getGiftBoxReading(product);
  const canEnquire = Boolean(design) && isDatabaseConfigured();
  const query = await searchParams;
  const requestedVariant =
    typeof query.variant === "string" ? query.variant : undefined;
  if (
    requestedVariant &&
    !product.variants.some((variant) => variant.id === requestedVariant)
  )
    redirect(`/${locale}${productPath(product)}`);
  const variant = selectedProductVariant(product, requestedVariant);
  const [brand, candidates, checkout] = await Promise.all([
    getStoreBrand(product.brand),
    getCatalog(locale, 5, `product_type:${product.category}`).catch(() => []),
    product.sample ? null : checkoutDetails(),
  ]);
  const category = categories.find((item) => item.id === product.category)!;
  const canonical = productUrl(product, locale);
  const related = candidates
    .filter(
      (item) => item.id !== product.id && item.category === product.category,
    )
    .slice(0, 4);

  const buyingGuide = collectionGuides.find(
    (g) => g.type === product.gifting?.productType,
  );
  const shippingZones = checkout?.configuration.checkoutEnabled
    ? checkout.settings?.shippingZones
    : undefined;
  const countryNames = new Intl.DisplayNames([locale], { type: "region" });

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: text(locale, "Home", "الرئيسية"),
        item: `${getSiteUrl()}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: localize(category.name, locale),
        item: `${getSiteUrl()}/${locale}/collections/${category.id}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: localize(product.name, locale),
        item: canonical,
      },
    ],
  };
  const productSchema = productStructuredData(
    product,
    locale,
    getSiteUrl(),
    variant?.id,
    brand?.name,
    checkout?.settings?.taxShipping &&
      checkout.settings.taxRateBps > 0 &&
      !checkout.settings.pricesIncludeTax
      ? []
      : shippingZones,
  );

  return (
    <>
      <section className="container pdp-section">
        <nav
          className="breadcrumbs"
          aria-label={text(locale, "Breadcrumb", "مسار التصفّح")}
        >
          <Link href={`/${locale}`}>{text(locale, "Home", "الرئيسية")}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/collections/${category.id}`}>
            {localize(category.name, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{localize(product.name, locale)}</span>
        </nav>
        <ProductDetail
          whatsapp={
            /^\+[1-9]\d{7,14}$/.test(process.env.PUBLIC_WHATSAPP_NUMBER ?? "")
              ? process.env.PUBLIC_WHATSAPP_NUMBER?.slice(1)
              : undefined
          }
          key={`${product.id}:${variant?.id}`}
          product={product}
          locale={locale}
          selectedVariantId={variant?.id}
          inlineEnquiry={
            !design &&
            product.slug.length <= 78 &&
            isDatabaseConfigured() &&
            (!product.sample || product.enquiryListing)
          }
          giftBoxPreview={design ? { canEnquire } : undefined}
        />
        <PackComparison product={product} locale={locale} />
        {!design &&
          variant &&
          (!product.sample || product.enquiryListing) &&
          product.slug.length <= 78 &&
          isDatabaseConfigured() && (
            <GiftEnquiry
              locale={locale}
              pack={{
                slug: product.slug + "-" + variant.id,
                title: [
                  product.name[locale],
                  variant.label[locale],
                  formatPrice(variant.price, locale),
                ].join(" · "),
              }}
              initialMessage={[
                text(locale, "Please check availability", "يرجى تأكيد التوفر"),
                product.name[locale],
                variant.label[locale],
                product.sample ? undefined : variant.sku,
              ]
                .filter(Boolean)
                .join(" · ")}
              received={query.enquiry === "received"}
            />
          )}
        {buyingGuide && (
          <p>
            <Link
              className="text-link"
              href={"/" + locale + guidePath(buyingGuide)}
            >
              {buyingGuide.title[locale]}
            </Link>
          </p>
        )}
        {design && (
          <>
            <GiftBoxReadingNotes notes={design} locale={locale} />
            {canEnquire && (
              <GiftEnquiry
                locale={locale}
                design={{
                  slug: design.slug,
                  title: localize(product.name, locale),
                  exampleQuestion: design.exampleQuestion[locale],
                }}
                received={query.enquiry === "received"}
              />
            )}
          </>
        )}
        {!!shippingZones?.length && (
          <aside className="prose-card" aria-labelledby="product-delivery">
            <h2 id="product-delivery">
              {text(
                locale,
                "Delivery destinations and fees",
                "وجهات التوصيل والرسوم",
              )}
            </h2>
            <ul>
              {shippingZones.map((zone) => (
                <li key={zone.country}>
                  {countryNames.of(zone.country)} ·{" "}
                  {formatPrice(zone.feeMinor / 100, locale)}
                </li>
              ))}
            </ul>
            <p>
              {text(
                locale,
                "Checkout shows the final total with any applicable tax.",
                "يظهر المبلغ النهائي مع أي ضريبة مطبقة عند إتمام الطلب.",
              )}
            </p>
            <Link href={`/${locale}/delivery`}>
              {text(locale, "Delivery terms", "شروط التوصيل")}
            </Link>
            {" · "}
            <Link href={`/${locale}/returns`}>
              {text(locale, "Returns policy", "سياسة الإرجاع")}
            </Link>
          </aside>
        )}
        {!product.sample && (
          <BuyingGuides
            category={product.category}
            locale={locale}
            productSlug={product.slug}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }}
        />
        {launchReady() &&
          productSchema &&
          !product.sample &&
          checkout?.configuration.checkoutEnabled &&
          (await isStoreIndexable()) &&
          checkout.settings &&
          (checkout.settings.taxRateBps === 0 ||
            checkout.settings.pricesIncludeTax === true) && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: safeJsonLd(productSchema) }}
            />
          )}
      </section>
      {related.length > 0 && (
        <section
          className="section container"
          aria-labelledby="related-products-heading"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {text(locale, "A FEW MORE DISCOVERIES", "اكتشافات أخرى")}
              </p>
              <h2 id="related-products-heading">
                {text(locale, "You might also love.", "قد تحبّ أيضًا.")}
              </h2>
            </div>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard product={item} locale={locale} key={item.id} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
