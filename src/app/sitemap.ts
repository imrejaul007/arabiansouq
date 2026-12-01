import type { MetadataRoute } from "next";
import { brands, categories, type Locale } from "@/lib/catalog";
import { getCommerceStatus, getProducts } from "@/lib/commerce/shopify";
import { guides } from "@/lib/editorial";
import { infoSlugs } from "@/lib/policies";
import { getSiteUrl, launchReady } from "@/lib/site";

export const dynamic = "force-dynamic";

// A complete catalogue or no sitemap: never publish a silently truncated feed.
// Larger catalogues should use explicit sitemap partitioning before raising this bound.
const MAX_PAGES_PER_LOCALE = 40;
const PAGE_SIZE = 50;
type SitemapProduct = { id: string; handle: string };

async function readAllProductHandles(
  locale: Locale,
): Promise<SitemapProduct[]> {
  const products: SitemapProduct[] = [];
  const seenIds = new Set<string>();
  const seenHandles = new Set<string>();
  const seenCursors = new Set<string>();
  let after: string | undefined;

  for (let page = 0; page < MAX_PAGES_PER_LOCALE; page++) {
    const result = await getProducts({ locale, first: PAGE_SIZE, after });
    for (const product of result.products) {
      if (
        !product.id ||
        !product.handle ||
        product.handle.length > 200 ||
        /[\u0000-\u001f/\\?#]/.test(product.handle) ||
        seenIds.has(product.id) ||
        seenHandles.has(product.handle)
      ) {
        throw new Error("Invalid or repeated catalogue identity");
      }
      seenIds.add(product.id);
      seenHandles.add(product.handle);
      products.push({ id: product.id, handle: product.handle });
    }
    if (!result.pageInfo.hasNextPage) return products;
    const cursor = result.pageInfo.endCursor;
    if (!cursor || seenCursors.has(cursor) || result.products.length === 0) {
      throw new Error("Invalid catalogue pagination");
    }
    seenCursors.add(cursor);
    after = cursor;
  }
  throw new Error("Catalogue exceeds sitemap pagination budget");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!launchReady() || !getCommerceStatus().configured) return [];
  const base = getSiteUrl();
  const origin = new URL(base);
  if (
    origin.protocol !== "https:" ||
    origin.hostname === "localhost" ||
    origin.hostname.endsWith(".localhost")
  )
    return [];

  try {
    const [arabicProducts, englishProducts] = await Promise.all([
      readAllProductHandles("ar"),
      readAllProductHandles("en"),
    ]);
    const staticPaths = [
      "",
      "/shop",
      "/gifts",
      "/brands",
      "/journal",
      ...categories.map((category) => `/collections/${category.id}`),
      ...brands.map((brand) => `/brands/${brand.id}`),
      ...infoSlugs.map((slug) => `/${slug}`),
      ...guides.map((guide) => `/journal/${guide.slug}`),
    ];
    const entries: MetadataRoute.Sitemap = [];
    for (const path of staticPaths) {
      const languages = {
        ar: `${base}/ar${path}`,
        en: `${base}/en${path}`,
        "x-default": `${base}/ar${path}`,
      };
      for (const locale of ["ar", "en"] as const) {
        entries.push({
          url: `${base}/${locale}${path}`,
          alternates: { languages },
        });
      }
    }

    const localizedProducts = { ar: arabicProducts, en: englishProducts };
    const handlesById = {
      ar: new Map(
        arabicProducts.map((product) => [product.id, product.handle]),
      ),
      en: new Map(
        englishProducts.map((product) => [product.id, product.handle]),
      ),
    };
    for (const locale of ["ar", "en"] as const) {
      for (const product of localizedProducts[locale]) {
        const languages: Record<string, string> = {};
        for (const language of ["ar", "en"] as const) {
          const handle = handlesById[language].get(product.id);
          if (handle)
            languages[language] =
              `${base}/${language}/products/${encodeURIComponent(handle)}`;
        }
        languages["x-default"] = languages.ar || languages.en;
        entries.push({
          url: `${base}/${locale}/products/${encodeURIComponent(product.handle)}`,
          alternates: { languages },
        });
      }
    }
    return entries;
  } catch {
    // No provider messages or secrets are emitted; operational monitoring can alert on this event.
    console.error(
      "Arabian SouQ sitemap unavailable: complete live catalogue could not be verified.",
    );
    return [];
  }
}
