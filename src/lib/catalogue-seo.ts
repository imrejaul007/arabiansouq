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
    isIndexableBrowse(page.options, fixed) &&
    ((editorial && !page.options.after) ||
      (page.result.products.some((product) => !product.sample) &&
        (await isStoreIndexable())));
  return {
    ...metadata,
    robots: { index: indexable, follow: launchReady() },
  };
}
