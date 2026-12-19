import {
  localize,
  type CategoryId,
  type Locale,
  type Product,
} from "./catalog";
import { productPath } from "./product-presentation";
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
export function retailSearchTerm(input: string) {
  const options = browseOptions({ q: input });
  return options.q.length >= 2 ? options.q : undefined;
}

export function retailSearchQuery(input: string) {
  const term = retailSearchTerm(input);
  return term ? browseQuery(browseOptions({ q: term })) : undefined;
}

export type RetailSuggestion = {
  path: string;
  name: string;
  enquiryOnly: boolean;
};

export function retailSuggestions(
  products: readonly Product[],
  locale: Locale,
): RetailSuggestion[] {
  return products
    .filter((product) => !product.sample || product.enquiryListing)
    .slice(0, 5)
    .map((product) => ({
      path: `/${locale}${productPath(product)}`,
      name: localize(product.name, locale),
      enquiryOnly: Boolean(product.enquiryListing),
    }));
}
