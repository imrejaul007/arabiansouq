import "server-only";
import type { MetadataRoute } from "next";
import { getPublishedInfoSlugs } from "./content-store";
import {
  getPublishedGuides,
  getPublishedLandingPages,
} from "./editorial-store";
import { giftBuyingPaths } from "./content/gift-buying";
import { ramadanGuidebookPaths } from "./content/ramadan-guidebook";
import { giftEditorialPaths } from "./gift-guides";
import { getSiteUrl, launchReady } from "./site";
import { getReviewedResearchGuides } from "./research-library";
import { isStoreIndexable } from "./site-indexing";
import { buildStoreSitemap, publishedEditorialPaths } from "./sitemap-data";
import { getCatalogPage } from "./store-catalog";

export async function getPublishedSitemap(): Promise<MetadataRoute.Sitemap> {
  if (!launchReady()) return [];
  const [publishedGuides, infoSlugs, commercialReady] = await Promise.all([
    getPublishedGuides(),
    getPublishedInfoSlugs({ strict: true }),
    isStoreIndexable(),
  ]);
  const [landings, builder] = commercialReady
    ? await Promise.all([
        getPublishedLandingPages(),
        getCatalogPage({
          locale: "en",
          first: 1,
          availableOnly: true,
          excludeGiftSets: true,
        }),
      ])
    : [[], null];
  const { staticPaths, staticLastModified } = publishedEditorialPaths(
    publishedGuides,
    infoSlugs,
    landings,
  );
  staticPaths.push(
    ...giftEditorialPaths,
    ...ramadanGuidebookPaths,
    ...giftBuyingPaths,
  );
  const reviewed = getReviewedResearchGuides();
  if (reviewed.length > 0) {
    staticPaths.push(
      "/research",
      ...reviewed.map((guide) => `/research/${guide.slug}`),
    );
  }
  if (builder?.products.some((product) => !product.sample))
    staticPaths.push("/gift-builder");
  return buildStoreSitemap({
    base: getSiteUrl(),
    enabled: true,
    staticPaths,
    staticLastModified,
    includeEditorialWithoutProducts: true,
    includeCatalogueNavigation: commercialReady,
    readPage: commercialReady
      ? getCatalogPage
      : async () => ({
          products: [],
          pageInfo: { hasNextPage: false, endCursor: null },
        }),
  });
}
