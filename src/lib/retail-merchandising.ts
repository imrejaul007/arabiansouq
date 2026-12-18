import type { CategoryId, Product } from "./catalog";
import { browseOptions, browseQuery } from "./browse";

/** A shelf may show real products and explicitly released enquiry designs. */
export function retailShelfProducts(
  products: readonly Product[],
  category: CategoryId,
  excluded: ReadonlySet<string> = new Set(),
) {
  const seen = new Set(excluded);
  return products
    .filter((product) => {
      if (
        product.category !== category ||
        (product.sample && !product.enquiryListing) ||
        seen.has(product.id)
      )
        return false;
      seen.add(product.id);
      return true;
    })
    .slice(0, 4);
}

/** Use the same bounded, operator-safe search as the main catalogue. */
export function retailSearchQuery(input: string) {
  const options = browseOptions({ q: input });
  return options.q.length >= 2 ? browseQuery(options) : undefined;
}
