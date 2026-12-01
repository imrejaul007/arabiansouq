import "server-only";
import type { Locale } from "./catalog";
import {
  browseHref,
  browseQuery,
  browseSort,
  type BrowseOptions,
} from "./browse";
import { CommerceError } from "./commerce/errors";
import { getCatalogPage } from "./store-catalog";

/** A bookmarked or edited cursor must not turn a collection into a server error. */
export async function getStorefrontCatalogPage(
  path: string,
  locale: Locale,
  options: BrowseOptions,
  redirect: (path: string) => never,
  lookup: typeof getCatalogPage = getCatalogPage,
) {
  try {
    return await lookup({
      locale,
      first: 24,
      query: browseQuery(options),
      after: options.after,
      ...browseSort(options),
    });
  } catch (error) {
    if (
      options.after &&
      error instanceof CommerceError &&
      error.code === "INVALID_INPUT"
    )
      redirect(browseHref(path, options));
    throw error;
  }
}
