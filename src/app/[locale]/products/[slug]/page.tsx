import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { cache } from "react";
import {
  categories,
  isLocale,
  localize,
  type Locale,
  type Product,
} from "@/lib/catalog";
import { checkoutConfiguration } from "@/lib/commerce/settings";
import { getStoreBrand } from "@/lib/brands";
import { isProductImageUrl } from "@/lib/media";
import { getCatalog, getStoreProduct } from "@/lib/store-catalog";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import {
  pageMetadata,
  text,
  safeJsonLd,
  getSiteUrl,
  launchReady,
} from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Deduplicate metadata and page lookups for this render without caching stock
// or prices across requests.
const loadProduct = cache((slug: string, locale: Locale) =>
  getStoreProduct(slug, locale),
);
const productPath = (product: Product) =>
  `/products/${encodeURIComponent(product.slug)}`;
const productUrl = (product: Product, locale: Locale) =>
  `${getSiteUrl()}/${locale}${productPath(product)}`;

function absoluteImages(product: Product): string[] {
  // The live catalogue's fallback editorial image is not verified SKU photography.
  const source = product.sample
    ? [product.image, ...product.gallery]
    : product.gallery.length
      ? product.gallery
      : product.image.startsWith("/images/")
        ? []
        : [product.image];
  return [
    ...new Set(
      source.flatMap((image) => {
        if (!isProductImageUrl(image)) return [];
        try {
          const url = new URL(image, getSiteUrl());
          return url.protocol === "https:" || url.protocol === "http:"
            ? [url.toString()]
            : [];
        } catch {
          return [];
        }
      }),
    ),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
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
  const images = absoluteImages(product);
  const metadata = pageMetadata(
    locale,
    title,
    description,
    productPath(product),
    { image: images[0] ?? null, imageAlt: title },
  );
  return {
    ...metadata,
    alternates: { canonical, languages },
    ...(product.sample ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      ...metadata.openGraph,
      url: canonical,
      images: images.slice(0, 4).map((url) => ({ url, alt: title })),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const product = await loadProduct(slug, locale);
  if (!product) notFound();
  if (slug !== product.slug)
    permanentRedirect(`/${locale}${productPath(product)}`);

  const brand = await getStoreBrand(product.brand);
  const category = categories.find((item) => item.id === product.category)!;
  const canonical = productUrl(product, locale);
  let related: Product[] = [];
  try {
    const candidates = await getCatalog(
      locale,
      5,
      `product_type:${product.category}`,
    );
    related = candidates
      .filter(
        (item) => item.id !== product.id && item.category === product.category,
      )
      .slice(0, 4);
  } catch {
    // Recommendations are optional; their request must not hide the main item.
  }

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
  const offers = product.variants.map((variant) => ({
    "@type": "Offer",
    "@id": `${canonical}#offer-${encodeURIComponent(variant.id)}`,
    name: localize(variant.label, locale),
    price: variant.price,
    priceCurrency: "AED",
    url: canonical,
    availability: variant.available
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
  }));
  const images = absoluteImages(product);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonical}#product`,
    url: canonical,
    name: localize(product.name, locale),
    description: localize(product.description, locale),
    ...(images.length ? { image: images } : {}),
    brand: {
      "@type": "Brand",
      name: localize(
        brand?.name ??
          product.brandName ?? { en: product.brand, ar: product.brand },
        locale,
      ),
    },
    // Preserve exact variant prices/availability without inventing ratings or IDs.
    // Google specifically advises against AggregateOffer for product variants.
    offers: offers.length === 1 ? offers[0] : offers,
  };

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
        <ProductDetail product={product} locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbs) }}
        />
        {launchReady() &&
          !product.sample &&
          (await checkoutConfiguration()).checkoutEnabled && (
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
