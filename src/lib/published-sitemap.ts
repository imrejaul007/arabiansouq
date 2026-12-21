import { articles as ramadanArticles } from "./content/ramadan-articles";
import { publicProductSlug } from "./product-presentation";
import { hasPublicProductDetails } from "./product-discovery";
import { categories } from "./catalog";
import { getStoreBrands } from "./brands";
import { editorialHousePaths } from "./house-profiles";
import { activeMarkets, marketPath } from "./international-coverage";
import { collectionGuides, guidePath } from "./collection-guides";
import "server-only";
import { activeCoverage } from "./destination-coverage";
import {
  budgets,
  budgetPath,
  getBudgetPage,
  canListBudget,
} from "./budget-pages";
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
import {
  researchListing,
  researchPath,
  getReviewedResearchGuides,
} from "./research-library";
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
    ...categories.map((c) => "/collections/" + c.id),
    ...editorialHousePaths(await getStoreBrands()),
    "/locations",
    "/international",
    ...(await activeMarkets()).map((m) => marketPath(m.country)),
    "/glossary",
    "/answers",
    ...collectionGuides.map(guidePath),
    ...giftBuyingPaths,
    ...giftEditorialPaths,
    ...ramadanGuidebookPaths,
    ...ramadanArticles.map((a) => a.path),
  );
  if (commercialReady) {
    for (const id of (await activeCoverage()).keys())
      staticPaths.push("/locations/" + id);
    const eligible = await Promise.all(
      budgets.map(async ([n]) =>
        canListBudget(await getBudgetPage("en", n)) ? budgetPath(n) : null,
      ),
    );
    for (const path of eligible) if (path) staticPaths.push(path);
  }
  const reviewed = getReviewedResearchGuides();
  if (reviewed.length > 0) {
    staticPaths.push(
      ...Array.from({ length: researchListing({})!.totalPages }, (_, i) =>
        researchPath("all", i + 1),
      ),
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
    includePublicShop: true,
    // Catalogue information can be published without enabling checkout or a merchant feed.
    readPage: async (options) => {
      const page = await getCatalogPage({ ...options, includeEnquiries: true });
      return {
        ...page,
        products: page.products
          .filter(hasPublicProductDetails)
          .map((p) => ({ ...p, slug: publicProductSlug(p) })),
      };
    },
  });
}
