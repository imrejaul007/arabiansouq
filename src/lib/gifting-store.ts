import "server-only";
import type { Locale } from "./catalog";
import { getCatalogPage, type StoreCatalogPage } from "./store-catalog";
import { isDatabaseConfigured } from "./db";
import type { GiftPreferences } from "./gifting";
import { CommerceError } from "./commerce/errors";

export async function findRamadanGifts(
  locale: Locale,
  preferences: GiftPreferences = {},
  first = 12,
  after?: string,
  query?: string,
): Promise<StoreCatalogPage & { cursorReset?: boolean }> {
  if (!isDatabaseConfigured())
    return { products: [], pageInfo: { hasNextPage: false, endCursor: null } };
  const options = {
    locale,
    first,
    after,
    availableOnly: true,
    query: [query, preferences.budget ? `price:<=${preferences.budget}` : ""]
      .filter(Boolean)
      .join(" "),
    gifting: {
      occasion: "ramadan" as const,
      recipient: preferences.recipient,
      productType: preferences.productType,
      sizeKnown: preferences.sizeKnown,
    },
  };
  try {
    return await getCatalogPage(options);
  } catch (error) {
    if (
      after &&
      error instanceof CommerceError &&
      error.code === "INVALID_INPUT"
    )
      return {
        ...(await getCatalogPage({ ...options, after: undefined })),
        cursorReset: true,
      };
    throw error;
  }
}
