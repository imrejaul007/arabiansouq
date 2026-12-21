import "server-only";
import { categories, type Locale } from "./catalog";
import type { getBrowsePage } from "./catalogue-page";
import {
  browseCanonicalPath,
  isIndexableBrowse,
  type BrowseScope,
} from "./browse";
import { launchReady, pageMetadata } from "./site";
import { isStoreIndexable } from "./site-indexing";

/** A public enquiry catalogue is useful even before merchant checkout activation. */
export function publicShopLanding(
  page: Awaited<ReturnType<typeof getBrowsePage>>,
) {
  return (
    !page.options.after &&
    !page.resetCursor &&
    isIndexableBrowse(page.options) &&
    page.result.products.some(
      (product) => !product.sample || product.enquiryListing === true,
    )
  );
}

export async function catalogueMetadata(
  locale: Locale,
  title: string,
  description: string,
  path: string,
  page: Awaited<ReturnType<typeof getBrowsePage>>,
  fixed: BrowseScope = {},
  editorial = false,
) {
  const category = categories.find((c) => c.id === fixed.category);
  const metadata = pageMetadata(
    locale,
    title,
    description,
    browseCanonicalPath(path, page.options, fixed),
    {
      includeLanguageAlternates: !page.options.after,
      ...(category
        ? { image: category.image, imageAlt: category.name[locale] }
        : {}),
    },
  );
  const indexable =
    launchReady() &&
    !page.resetCursor &&
    isIndexableBrowse(page.options, fixed) &&
    ((editorial && !page.options.after) ||
      (path === "/shop" && publicShopLanding(page)) ||
      (page.result.products.some((product) => !product.sample) &&
        (await isStoreIndexable())));
  return {
    ...metadata,
    robots: { index: indexable, follow: launchReady() },
  };
}
