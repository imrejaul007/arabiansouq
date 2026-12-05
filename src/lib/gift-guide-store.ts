import "server-only";
import type { Locale, Product } from "./catalog";
import { guideProductTypes, type GiftGuide } from "./content/gift-guide-types";
import { isStoreIndexable } from "./site-indexing";
import { getCatalogPage } from "./store-catalog";

type GiftSelection = { available: Product[]; references: Product[] };

// References link to public specifications when the store has no matching offer.
// Stock, component quantities, sample status and price limits are catalogue rules.
export async function getGiftGuideProducts(
  locale: Locale,
  guide: GiftGuide,
  readPage = getCatalogPage,
  storeReady = isStoreIndexable,
): Promise<GiftSelection> {
  const types = guideProductTypes(guide);
  if (!types.length) return { available: [], references: [] };
  try {
    const shoppingReady = await storeReady();
    const lookup = (availableOnly: boolean) =>
      Promise.all(
        types.map(async (productType) => {
          const page = await readPage({
            locale,
            first: 2,
            includeSamples: false,
            availableOnly,
            gifting: {
              productType,
              sizeKnown: guide.sizeUnknown ? false : undefined,
            },
            ...(guide.belowAed === undefined
              ? {}
              : { query: `price:<${guide.belowAed}` }),
          });
          return page.products;
        }),
      );
    const available = shoppingReady ? (await lookup(true)).flat() : [];
    // A budget page only features currently qualifying offers.
    const references =
      available.length || guide.belowAed !== undefined
        ? []
        : (await lookup(false)).flat();
    return { available, references };
  } catch (error) {
    console.error(
      "Gift guide catalogue lookup failed.",
      error instanceof Error ? error.name : "Catalogue error",
    );
    return { available: [], references: [] };
  }
}
