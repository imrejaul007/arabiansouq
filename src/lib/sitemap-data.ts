import type { MetadataRoute } from "next";
import type { Locale, Product } from "./catalog";
import type { Guide } from "./editorial";
import { isPublicSiteOrigin } from "./site";
import { isProductImageUrl } from "./media";

const PAGE_SIZE = 50;
const MAX_PAGES_PER_LOCALE = 200;

export function publishedEditorialPaths(
  guides: readonly Pick<Guide, "slug" | "sample" | "status" | "updatedAt">[],
  infoSlugs: readonly string[],
  landings: readonly { path: string; updatedAt?: string }[],
) {
  const approved = guides.filter(
    (guide) => !guide.sample && guide.status === "published",
  );
  const approvedLandings = landings.filter(
    (page) => page.path !== "/ramadan-gifts" || approved.length > 0,
  );
  const staticPaths = [
    ...infoSlugs.map((slug) => `/${slug}`),
    ...(approved.length ? ["/journal", "/ramadan-gifts"] : []),
    ...approved.map((guide) => `/journal/${guide.slug}`),
    ...approvedLandings.map((page) => page.path),
  ];
  const staticLastModified: Record<string, string> = {};
  for (const guide of approved)
    if (guide.updatedAt)
      staticLastModified[`/journal/${guide.slug}`] = guide.updatedAt;
  for (const page of approvedLandings)
    if (page.updatedAt) staticLastModified[page.path] = page.updatedAt;
  return { staticPaths, staticLastModified };
}

type SitemapPage = {
  products: Product[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};
type ReadPage = (options: {
  locale: Locale;
  first: number;
  after?: string;
  includeVariants?: boolean;
}) => Promise<SitemapPage>;
type SitemapProduct = {
  id: string;
  slug: string;
  images: string[];
  category: Product["category"];
  brand: string;
};

function productImages(product: Product, base: string): string[] {
  // Category concept images are not photographs of a live SKU.
  const source = [
    product.image,
    ...product.gallery,
    ...product.variants.map((variant) => variant.attributes?.image),
  ];
  return [
    ...new Set(
      source.flatMap((value) => {
        if (!value || value.startsWith("/images/") || !isProductImageUrl(value))
          return [];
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
    const result = await readPage({
      locale,
      first: PAGE_SIZE,
      after,
      includeVariants: true,
    });
    for (const product of result.products) {
      if (product.sample && !product.enquiryListing) continue;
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
        images: product.sample ? [] : productImages(product, base),
        category: product.category,
        brand: product.brand,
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
  includeEditorialWithoutProducts = false,
  includeCatalogueNavigation = false,
  includePublicShop = false,
  staticLastModified = {},
}: {
  base: string;
  enabled: boolean;
  staticPaths: string[];
  readPage: ReadPage;
  includeEditorialWithoutProducts?: boolean;
  includeCatalogueNavigation?: boolean;
  includePublicShop?: boolean;
  staticLastModified?: Readonly<Record<string, string | Date>>;
}): Promise<MetadataRoute.Sitemap> {
  if (!enabled || !isPublicSiteOrigin(base)) return [];
  const [ar, en] = await Promise.all([
    readAllProducts("ar", base, readPage),
    readAllProducts("en", base, readPage),
  ]);
  if (!ar.length && !en.length && !includeEditorialWithoutProducts) return [];

  const entries: MetadataRoute.Sitemap = [];
  const paths = new Set(staticPaths);
  if (includeEditorialWithoutProducts) paths.add("");
  if (includePublicShop && ar.length && en.length) paths.add("/shop");
  if (includeCatalogueNavigation && (ar.length || en.length)) {
    paths.add("");
    paths.add("/shop");
    paths.add("/brands");
    for (const product of [...ar, ...en]) {
      paths.add(`/collections/${product.category}`);
      paths.add(`/brands/${encodeURIComponent(product.brand)}`);
      if (product.category === "gifts") paths.add("/gifts");
    }
  }
  for (const path of paths) {
    if (
      path !== "" &&
      !/^\/research\?page=(?:[2-9]|[1-9]\d+)$/.test(path) &&
      !/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(path)
    )
      throw new Error("Invalid sitemap page path");
    const languages = {
      ar: `${base}/ar${path}`,
      en: `${base}/en${path}`,
      "x-default": `${base}/ar${path}`,
    };
    for (const locale of ["ar", "en"] as const)
      entries.push({
        url: `${base}/${locale}${path}`,
        alternates: { languages },
        ...(staticLastModified[path]
          ? { lastModified: staticLastModified[path] }
          : {}),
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

const escapeXml = (value: unknown): string =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export function sitemapXml(entries: MetadataRoute.Sitemap): string {
  const urls = entries.map((entry) => {
    const modified = entry.lastModified
      ? `<lastmod>${escapeXml(new Date(entry.lastModified).toISOString())}</lastmod>`
      : "";
    const languages = Object.entries(entry.alternates?.languages ?? {})
      .map(([language, url]) =>
        url
          ? `<xhtml:link rel="alternate" hreflang="${escapeXml(language)}" href="${escapeXml(url)}"/>`
          : "",
      )
      .join("");
    const images = (entry.images ?? [])
      .map(
        (url) =>
          `<image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`,
      )
      .join("");
    return `<url><loc>${escapeXml(entry.url)}</loc>${modified}${languages}${images}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join("")}</urlset>`;
}

/** A storage outage must not replace the last healthy feed with an empty 200. */
export async function sitemapResponse(
  read: () => Promise<MetadataRoute.Sitemap>,
): Promise<Response> {
  try {
    return new Response(sitemapXml(await read()), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    console.error("Arabian SouQ sitemap is temporarily unavailable.");
    return new Response("Sitemap temporarily unavailable. Please retry.", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "Retry-After": "60",
      },
    });
  }
}

export const SITEMAP_CHUNK_SIZE = 1000;

export function sitemapIndexXml(base: string, count: number): string {
  if (!isPublicSiteOrigin(base)) throw new Error("Invalid sitemap origin");
  const locations = Array.from(
    { length: Math.ceil(count / SITEMAP_CHUNK_SIZE) },
    (_, index) =>
      `<sitemap><loc>${escapeXml(base)}/sitemaps/${index + 1}.xml</loc></sitemap>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locations.join("")}</sitemapindex>`;
}

export function sitemapChunk(
  entries: MetadataRoute.Sitemap,
  page: number,
): MetadataRoute.Sitemap {
  if (!Number.isSafeInteger(page) || page < 1) return [];
  return entries.slice(
    (page - 1) * SITEMAP_CHUNK_SIZE,
    page * SITEMAP_CHUNK_SIZE,
  );
}
