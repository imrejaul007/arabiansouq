import type { MetadataRoute } from "next";
import type { Locale, Product } from "./catalog";
import { isPublicSiteOrigin } from "./site";
import { isProductImageUrl } from "./media";

const PAGE_SIZE = 50;
const MAX_PAGES_PER_LOCALE = 40;

type SitemapPage = {
  products: Product[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};
type ReadPage = (options: {
  locale: Locale;
  first: number;
  after?: string;
}) => Promise<SitemapPage>;
type SitemapProduct = { id: string; slug: string; images: string[] };

function productImages(product: Product, base: string): string[] {
  // Category concept images are not photographs of a live SKU.
  const source = product.gallery.length
    ? product.gallery
    : product.image.startsWith("/images/")
      ? []
      : [product.image];
  return [
    ...new Set(
      source.flatMap((value) => {
        if (!isProductImageUrl(value)) return [];
        try {
          const url = new URL(value, base);
          if (!isPublicSiteOrigin(url.origin) || url.username || url.password)
            return [];
          return [url.toString()];
        } catch {
          return [];
        }
      }),
    ),
  ].slice(0, 8);
}

async function readAllProducts(
  locale: Locale,
  base: string,
  readPage: ReadPage,
): Promise<SitemapProduct[]> {
  const products: SitemapProduct[] = [];
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const seenCursors = new Set<string>();
  let after: string | undefined;

  for (let page = 0; page < MAX_PAGES_PER_LOCALE; page++) {
    const result = await readPage({ locale, first: PAGE_SIZE, after });
    for (const product of result.products) {
      if (product.sample) continue;
      if (
        !product.id ||
        !product.slug ||
        product.slug.length > 200 ||
        /[\u0000-\u001f/\\?#]/.test(product.slug) ||
        seenIds.has(product.id) ||
        seenSlugs.has(product.slug)
      )
        throw new Error("Invalid or repeated catalogue identity");
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      products.push({
        id: product.id,
        slug: product.slug,
        images: productImages(product, base),
      });
    }
    if (!result.pageInfo.hasNextPage) return products;
    const cursor = result.pageInfo.endCursor;
    if (!cursor || seenCursors.has(cursor))
      throw new Error("Invalid catalogue pagination");
    seenCursors.add(cursor);
    after = cursor;
  }
  throw new Error("Catalogue exceeds sitemap pagination budget");
}

/** The same normalized catalogue as the storefront is the only URL authority. */
export async function buildStoreSitemap({
  base,
  enabled,
  staticPaths,
  readPage,
}: {
  base: string;
  enabled: boolean;
  staticPaths: string[];
  readPage: ReadPage;
}): Promise<MetadataRoute.Sitemap> {
  if (!enabled || !isPublicSiteOrigin(base)) return [];
  const [ar, en] = await Promise.all([
    readAllProducts("ar", base, readPage),
    readAllProducts("en", base, readPage),
  ]);
  if (!ar.length && !en.length) return [];

  const entries: MetadataRoute.Sitemap = [];
  for (const path of new Set(staticPaths)) {
    const languages = {
      ar: `${base}/ar${path}`,
      en: `${base}/en${path}`,
      "x-default": `${base}/ar${path}`,
    };
    for (const locale of ["ar", "en"] as const)
      entries.push({
        url: `${base}/${locale}${path}`,
        alternates: { languages },
      });
  }

  const localized = { ar, en };
  const slugs = {
    ar: new Map(ar.map((product) => [product.id, product.slug])),
    en: new Map(en.map((product) => [product.id, product.slug])),
  };
  for (const locale of ["ar", "en"] as const) {
    for (const product of localized[locale]) {
      const languages: Record<string, string> = {};
      for (const language of ["ar", "en"] as const) {
        const slug = slugs[language].get(product.id);
        if (slug)
          languages[language] =
            `${base}/${language}/products/${encodeURIComponent(slug)}`;
      }
      languages["x-default"] = languages.ar || languages.en;
      entries.push({
        url: `${base}/${locale}/products/${encodeURIComponent(product.slug)}`,
        alternates: { languages },
        ...(product.images.length ? { images: product.images } : {}),
      });
    }
  }
  return entries;
}
