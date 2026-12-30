import {
  CatalogueInterruption,
  catalogueUnavailable,
  unavailableMetadata,
  failedLookup,
} from "@/components/catalogue-interruption";
import { photoLabel } from "@/lib/supplier-photos";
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
import {
  hasPublicProductDetails,
  itemPage,
  productAnswers,
  productSummary,
} from "@/lib/product-discovery";
import { getCatalogPage, getStoreProduct } from "@/lib/store-catalog";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import {
  enquirySourceSlug,
  publicProductSlug,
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
  const source = enquirySourceSlug(slug);
  if (!current && source !== slug) {
    const design = await getStoreProduct(source, locale);
    return design?.enquiryListing && publicProductSlug(design) === slug
      ? design
      : null;
  }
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
  const product = await loadProduct(slug, locale).catch(failedLookup);
  if (product === undefined) return unavailableMetadata;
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

  const explicit =
    typeof search.variant === "string" ? search.variant : undefined;
  const { title, description } = productSummary(product, locale, explicit);
  const variant = selectedProductVariant(product, explicit);
  const images = productImages(product, getSiteUrl(), variant?.id);
  const imageAlt =
    (product.sample
      ? photoLabel(
          images[0]?.replace(getSiteUrl(), "") ?? "",
          product,
          locale,
        ) + " · "
      : "") +
    `${title}${variant && explicit !== variant.id ? ` — ${localize(variant.label, locale)}` : ""}`;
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
      index:
        launchReady() && hasPublicProductDetails(product) && !search.enquiry,
      "max-image-preview": "large",
      "max-snippet": -1,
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
  const product = await loadProduct(slug, locale).catch(failedLookup);
  if (product === undefined) return <CatalogueInterruption locale={locale} />;
  if (!product) notFound();
  if (slug !== product.slug && slug !== publicProductSlug(product))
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
  if (slug !== publicProductSlug(product)) {
    const target = new URL(productUrl(product, locale));
    if (requestedVariant) target.searchParams.set("variant", requestedVariant);
    if (query.enquiry === "received")
      target.searchParams.set("enquiry", "received");
    redirect(target.pathname + target.search);
  }
  const variant = selectedProductVariant(product, requestedVariant);
  const canRequest = Boolean(
    variant &&
    variant.price > 0 &&
    product.slug.length <= 78 &&
    isDatabaseConfigured() &&
    (!product.sample || product.enquiryListing),
  );
  const whatsapp = /^\+[1-9]\d{7,14}$/.test(
    process.env.PUBLIC_WHATSAPP_NUMBER ?? "+971503764345",
  )
    ? (process.env.PUBLIC_WHATSAPP_NUMBER ?? "+971503764345").slice(1)
    : undefined;
  const details = await Promise.all([
    getStoreBrand(product.brand),
    getCatalogPage({
      locale,
      first: 5,
      includeEnquiries: true,
      query: `product_type:${product.category}`,
    })
      .then((page) => page.products)
      .catch(() => []),
    product.sample ? null : checkoutDetails(),
  ]).catch(catalogueUnavailable);
  if (!details) return <CatalogueInterruption locale={locale} />;
  const [brand, candidates, checkout] = details;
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

  const showOffer =
    launchReady() &&
    productSchema &&
    !product.sample &&
    checkout?.configuration.checkoutEnabled &&
    checkout.settings &&
    (checkout.settings.taxRateBps === 0 ||
      checkout.settings.pricesIncludeTax === true) &&
    (await isStoreIndexable().catch(() => false));
  const answers = hasPublicProductDetails(product)
    ? productAnswers(
        product,
        locale,
        Boolean(variant?.available && checkout?.configuration.checkoutEnabled),
        Boolean(whatsapp),
      )
    : [];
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
          checkoutEnabled={checkout?.configuration.checkoutEnabled === true}
          whatsapp={whatsapp}
          siteUrl={getSiteUrl()}
          key={`${product.id}:${variant?.id}`}
          product={product}
          locale={locale}
          selectedVariantId={variant?.id}
          inlineEnquiry={canRequest}
          giftBoxPreview={design ? { canEnquire } : undefined}
        />
        <PackComparison product={product} locale={locale} />
        {canRequest && variant && (
          <GiftEnquiry
            locale={locale}
            pack={{
              unitPrice: variant.price,
              slug: product.slug + "-" + variant.id,
              title: [
                product.name[locale],
                variant.label[locale],
                formatPrice(variant.price, locale),
              ].join(" · "),
            }}
            initialMessage={[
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
            {canEnquire && !canRequest && (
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
        {answers.length > 0 && (
          <section className="prose-card" aria-labelledby="product-questions">
            <h2 id="product-questions">
              {text(
                locale,
                "Price, orders and delivery",
                "السعر والطلب والتوصيل",
              )}
            </h2>
            {answers.map(({ question, answer }) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: safeJsonLd(
                  itemPage(
                    product,
                    locale,
                    getSiteUrl(),
                    canonical,
                    answers,
                    showOffer ? productSchema?.["@id"] : undefined,
                    requestedVariant,
                  ),
                ),
              }}
            />
          </section>
        )}
        {showOffer && (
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
