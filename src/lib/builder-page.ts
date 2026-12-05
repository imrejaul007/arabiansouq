import { getCatalogPage } from "./store-catalog";
import type { Locale } from "./catalog";
export const builderCategories = [
  "fragrance",
  "oud",
  "jewellery",
  "fashion",
  "gifts",
];
export async function builderPage(
  locale: Locale,
  category: string,
  after?: string,
  read = getCatalogPage,
) {
  const page = await read({
    locale,
    first: 12,
    after,
    query: "category:" + category,
    availableOnly: true,
    includeSamples: false,
    includeVariants: true,
    excludeGiftSets: true,
  });
  const products = page.products
    .filter((p) => !p.sample && p.gifting?.productType !== "gift-set")
    .map((p) => ({
      ...p,
      variants: p.variants.filter(
        (v) => v.inventoryMode !== "components" && v.available && v.price > 0,
      ),
    }))
    .filter((p) => p.variants.length);
  return {
    category,
    products,
    next: page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null,
  };
}
