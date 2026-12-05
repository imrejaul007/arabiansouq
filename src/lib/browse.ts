import { cities, sets, briefs, ceilings, customGiftCeiling } from "./shopping";
import { giftFamilyMember } from "./gift-family-members";
import { parseProductInterests } from "./gift-product-interests";
import { isGiftProductType, type GiftProductType } from "./gifting";
import { categories } from "./catalog";

export const searchQueryMaxLength = 200;

export type BrowseParams = Record<string, string | string[] | undefined>;
export interface BrowseOptions {
  q: string;
  category: string;
  brand: string;
  budget: string;
  sort: string;
  type?: GiftProductType;
  after?: string;
}
export type BrowseScope = { category?: string; brand?: string };
const single = (value: string | string[] | undefined) =>
  typeof value === "string" ? value : "";

// A strict cap excludes the exact figure; "up to" includes it.
export function browsePriceCeiling(budget: string) {
  const match = /^(under|upto)([1-9][0-9]{0,5})$/.exec(budget);
  return match
    ? { amount: Number(match[2]), inclusive: match[1] === "upto" }
    : undefined;
}

/** User text cannot inject provider search operators or expand request bounds. */
export function browseOptions(
  params: BrowseParams,
  fixed: BrowseScope = {},
): BrowseOptions {
  const category = fixed.category || single(params.category);
  const brand = fixed.brand || single(params.brand);
  const after = single(params.after);
  const type = single(params.type);
  const budget = single(params.budget);
  return {
    q: single(params.q)
      .normalize("NFKC")
      .replace(/[\u0000-\u001f\\"():*]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, searchQueryMaxLength)
      .toWellFormed(),
    category: categories.some((item) => item.id === category)
      ? category
      : "all",
    brand:
      /^[a-z0-9][a-z0-9-]{0,99}$/.test(brand) && brand !== "all"
        ? brand
        : "all",
    ...(isGiftProductType(type) ? { type } : {}),
    budget:
      browsePriceCeiling(budget) ||
      budget === "250to500" ||
      budget === "over500"
        ? budget
        : "all",
    sort: ["low", "high", "name"].includes(single(params.sort))
      ? single(params.sort)
      : "curated",
    ...(after && after.length <= 1024 ? { after } : {}),
  };
}

export function catalogueGiftEnquiryPath(
  options: Pick<BrowseOptions, "type" | "budget">,
) {
  const query = new URLSearchParams({ topic: "gift-advice" });
  const [interest] = parseProductInterests(options.type);
  if (interest) query.set("interest", interest);
  else if (options.type) query.set("type", options.type);
  const cap = browsePriceCeiling(options.budget);
  if (cap)
    query.set(cap.inclusive ? "budgetAed" : "maxAed", String(cap.amount));
  else if (options.budget === "250to500" || options.budget === "over500")
    query.set("range", options.budget);
  return "/contact?" + query.toString() + "#gift-enquiry";
}

export function browseQuery(options: BrowseOptions): string | undefined {
  const parts: string[] = [];
  if (options.category !== "all") parts.push(`category:${options.category}`);
  if (options.brand !== "all") parts.push(`brand:${options.brand}`);
  const ceiling = browsePriceCeiling(options.budget);
  if (ceiling)
    parts.push((ceiling.inclusive ? "price:<=" : "price:<") + ceiling.amount);
  if (options.budget === "250to500") parts.push("price:>=250", "price:<=500");
  if (options.budget === "over500") parts.push("price:>500");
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
  for (const key of [
    "q",
    "category",
    "brand",
    "budget",
    "sort",
    "type",
  ] as const) {
    const value = options[key];
    if (value && value !== "all" && value !== "curated") params.set(key, value);
  }
  if (after) params.set("after", after);
  return params.size ? `${path}?${params.toString()}` : path;
}

/** A fixed category/brand is already represented by its path, not a duplicate query. */
export function browseCanonicalPath(
  path: string,
  options: BrowseOptions,
  fixed: BrowseScope = {},
): string {
  return browseHref(
    path,
    {
      ...options,
      category: fixed.category ? "all" : options.category,
      brand: fixed.brand ? "all" : options.brand,
    },
    options.after,
  );
}

/** Only the default collection and its real pagination are search landing pages. */
export function isIndexableBrowse(
  options: BrowseOptions,
  fixed: BrowseScope = {},
): boolean {
  return (
    !options.q &&
    !options.type &&
    options.budget === "all" &&
    options.sort === "curated" &&
    (options.category === "all" || options.category === fixed.category) &&
    (options.brand === "all" || options.brand === fixed.brand)
  );
}

/** Cursors are locale-bound; preserve only the context needed on the equivalent page. */
export function languageSearch(
  search: string,
  context: "browse" | "product" | "order" | "gift" | "contact" = "browse",
): string {
  const source = new URLSearchParams(search);
  const result = new URLSearchParams();
  if (context === "contact" && source.get("topic") === "gift-advice")
    result.set("topic", "gift-advice");
  if (context === "contact" || context === "browse") {
    for (const [key, values] of [
      ["city", cities.map((c) => c[0])],
      ["idea", [...sets, ...briefs].map((c) => c[0])],
      ["limit", ceilings.map(String)],
    ] as const) {
      const value = source.get(key);
      if (value && values.some((v) => v === value)) result.set(key, value);
    }
  }
  if (context === "contact") {
    if (source.get("topic") === "gift-advice") {
      const type = source.get("type");
      if (type === "tasbih" || type === "gift-set") result.set("type", type);
      const custom = customGiftCeiling(source.get("maxAed"));
      if (!result.has("limit")) {
        if (custom) result.set("maxAed", String(custom));
        else if (customGiftCeiling(source.get("budgetAed")))
          result.set("budgetAed", source.get("budgetAed")!);
      }
      const range = source.get("range");
      if (
        !result.has("limit") &&
        !result.has("maxAed") &&
        !result.has("budgetAed") &&
        (range === "250to500" || range === "over500")
      )
        result.set("range", range);
      for (const key of ["for", "occasion"]) {
        const value = source.get(key);
        if (value && /^[a-z][a-z0-9-]{0,80}$/.test(value))
          result.set(key, value);
      }
      const member = giftFamilyMember(result.get("for"), source.get("member"));
      if (member) result.set("member", member.key);
      if (source.getAll("interest").length === 1) {
        const interests = parseProductInterests(
          source.get("interest"),
          result.get("for"),
        );
        if (interests.length) result.set("interest", interests.join(","));
      }
    }
    for (const key of ["piece", "option"]) {
      const value = source.get(key);
      if (value && /^[a-z0-9-]{1,120}$/i.test(value)) result.set(key, value);
    }
    return result.size ? "?" + result.toString() : "";
  }
  const book = source.get("scope");
  if (
    context === "browse" &&
    (book === "ramadan-guidebook" || book === "gift-buying")
  )
    result.set("scope", book);
  if (context === "browse" && isGiftProductType(source.get("type")))
    result.set("type", source.get("type")!);
  const allowed =
    context === "product"
      ? ["variant"]
      : context === "order"
        ? ["token"]
        : context === "gift"
          ? ["recipient", "type", "budget", "size"]
          : ["q", "category", "brand", "budget", "sort"];
  for (const key of allowed) {
    const value = source.get(key);
    if (value && value.length <= 200) result.set(key, value);
  }
  return result.size ? `?${result.toString()}` : "";
}
