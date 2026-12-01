import { brands, categories, type Product } from "./catalog";

export type BrowseParams = Record<string, string | string[] | undefined>;
export interface BrowseOptions {
  q: string;
  category: string;
  brand: string;
  budget: string;
  sort: string;
  after?: string;
}
const vendorNames: Record<Product["brand"], string> = {
  "al-mutalib": "Al Mutalib",
  "10-stone": "10 Stone",
  "al-rida": "Al Rida",
  "arabian-souq": "Arabian Souq",
};
const single = (value: string | string[] | undefined) =>
  typeof value === "string" ? value : "";

/** User text cannot inject provider search operators or expand request bounds. */
export function browseOptions(
  params: BrowseParams,
  fixed: { category?: string; brand?: string } = {},
): BrowseOptions {
  const category = fixed.category || single(params.category);
  const brand = fixed.brand || single(params.brand);
  const after = single(params.after);
  return {
    q: single(params.q)
      .normalize("NFKC")
      .replace(/[\u0000-\u001f\\"():*]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60),
    category: categories.some((item) => item.id === category)
      ? category
      : "all",
    brand: brands.some((item) => item.id === brand) ? brand : "all",
    budget: ["under250", "250to500", "over500"].includes(single(params.budget))
      ? single(params.budget)
      : "all",
    sort: ["low", "high", "name"].includes(single(params.sort))
      ? single(params.sort)
      : "curated",
    ...(after && after.length <= 1024 ? { after } : {}),
  };
}

export function browseQuery(options: BrowseOptions): string | undefined {
  const parts: string[] = [];
  if (options.category !== "all")
    parts.push(`product_type:${options.category}`);
  if (options.brand !== "all")
    parts.push(`vendor:"${vendorNames[options.brand as Product["brand"]]}"`);
  if (options.budget === "under250") parts.push("variants.price:<250");
  if (options.budget === "250to500")
    parts.push("variants.price:>=250", "variants.price:<=500");
  if (options.budget === "over500") parts.push("variants.price:>500");
  if (options.q) parts.push(`"${options.q}"`);
  return parts.join(" AND ") || undefined;
}

export function browseSort(options: BrowseOptions): {
  sortKey?: "TITLE" | "PRICE";
  reverse?: boolean;
} {
  if (options.sort === "low" || options.sort === "high")
    return { sortKey: "PRICE", reverse: options.sort === "high" };
  if (options.sort === "name") return { sortKey: "TITLE", reverse: false };
  return {};
}

export function browseHref(
  path: string,
  options: BrowseOptions,
  after?: string,
): string {
  const params = new URLSearchParams();
  for (const key of ["q", "category", "brand", "budget", "sort"] as const) {
    const value = options[key];
    if (value && value !== "all" && value !== "curated") params.set(key, value);
  }
  if (after) params.set("after", after);
  return params.size ? `${path}?${params.toString()}` : path;
}
