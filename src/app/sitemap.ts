import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";
import { getStoreBrands } from "@/lib/brands";
import { guides } from "@/lib/editorial";
import { getPublishedInfoSlugs } from "@/lib/content-store";
import { getSiteUrl } from "@/lib/site";
import { isStoreIndexable } from "@/lib/site-indexing";
import { buildStoreSitemap } from "@/lib/sitemap-data";
import { getCatalog, getCatalogPage } from "@/lib/store-catalog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!(await isStoreIndexable())) return [];
  try {
    const [brands, infoSlugs, availableGifts] = await Promise.all([
      getStoreBrands(),
      getPublishedInfoSlugs(),
      getCatalog("en", 1, "category:gifts"),
    ]);
    return await buildStoreSitemap({
      base: getSiteUrl(),
      enabled: true,
      readPage: getCatalogPage,
      staticPaths: [
        "",
        "/shop",
        "/gifts",
        ...(availableGifts.some((gift) => !gift.sample)
          ? ["/ramadan-gifts"]
          : []),
        "/brands",
        "/journal",
        ...categories.map((category) => `/collections/${category.id}`),
        ...brands.map((brand) => `/brands/${encodeURIComponent(brand.id)}`),
        ...infoSlugs.map((slug) => `/${slug}`),
        ...guides.map((guide) => `/journal/${guide.slug}`),
      ],
    });
  } catch {
    // A partial feed must never silently replace the complete public catalogue.
    console.error(
      "Arabian SouQ sitemap unavailable: complete live catalogue could not be verified.",
    );
    return [];
  }
}
