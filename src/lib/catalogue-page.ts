import "server-only";
import { cache } from "react";
import type { Locale } from "./catalog";
import {
  browseOptions,
  browseQuery,
  browseSort,
  type BrowseOptions,
  type BrowseParams,
  type BrowseScope,
} from "./browse";
import { CommerceError } from "./commerce/errors";
import { getCatalogPage } from "./store-catalog";
import { isStoreIndexable } from "./site-indexing";

/** Recover invalid/stale cursors without hiding actual database failures. */
export async function readBrowsePage(
  locale: Locale,
  options: BrowseOptions,
  readPage: typeof getCatalogPage = getCatalogPage,
) {
  const request = {
    locale,
    first: 24,
    query: browseQuery(options),
    ...(options.stocked ? { availableOnly: true } : {}),
    ...(options.type ? { gifting: { productType: options.type } } : {}),
    ...browseSort(options),
  };
  try {
    const result = await readPage({ ...request, after: options.after });
    return { options, result, resetCursor: false };
  } catch (error) {
    if (
      !options.after ||
      !(error instanceof CommerceError) ||
      error.code !== "INVALID_INPUT"
    )
      throw error;
    const firstPageOptions: BrowseOptions = { ...options, after: undefined };
    const result = await readPage(request);
    return { options: firstPageOptions, result, resetCursor: true };
  }
}

/** Only explicitly released designs may appear alongside real catalogue items. */
export async function readPublicBrowsePage(
  locale: Locale,
  options: BrowseOptions,
  dependencies: {
    indexable: () => Promise<boolean>;
    readPage: typeof getCatalogPage;
  } = { indexable: isStoreIndexable, readPage: getCatalogPage },
) {
  const indexable = await dependencies.indexable();
  return readBrowsePage(locale, options, (request) =>
    dependencies.readPage({
      ...request,
      includeSamples: false,
      includeEnquiries: !options.stocked,
      ...(indexable && (options.budget !== "all" || options.type)
        ? { availableOnly: true }
        : {}),
    }),
  );
}

// Primitive cache keys share publication and catalogue reads within this render,
// without retaining prices, stock, or the preview decision across requests.
const read = cache((locale: Locale, options: string) =>
  readPublicBrowsePage(locale, JSON.parse(options) as BrowseOptions),
);

export function getBrowsePage(
  locale: Locale,
  params: BrowseParams,
  fixed: BrowseScope = {},
) {
  return read(locale, JSON.stringify(browseOptions(params, fixed)));
}
