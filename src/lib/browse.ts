import { cities, sets, briefs, ceilings, customGiftCeiling } from "./shopping";
import { isGiftEvidenceQuestion } from "./gift-evidence-questions";
import { giftFamilyMember } from "./gift-family-members";
import { parseProductInterests } from "./gift-product-interests";
import {
  giftTypeCategory,
  isGiftProductType,
  type GiftProductType,
} from "./gifting";
import { categories } from "./catalog";

export const searchQueryMaxLength = 200;

export type BrowseParams = Record<string, string | string[] | undefined>;
// Only these published recipient and occasion slugs belong in a shopper's brief.
// Keep the client-side switch and filters independent of the long editorial copy.
const recipientSlugs = new Set(
  "for-sister for-brother for-siblings for-family for-mother for-father for-parents for-grandparents for-daughter for-son for-wife for-husband for-in-laws for-aunt for-uncle for-cousin for-friend for-colleague for-teacher for-hosts for-couples for-newlyweds for-neighbours for-oud-lovers for-new-mother for-niece for-nephew for-sister-in-law for-brother-in-law for-a-visitor-to-the-uae for-her for-him for-a-teenager for-a-manager for-a-mentor for-a-partner for-a-child for-a-newborn for-new-parents becoming-an-older-sibling for-new-father for-a-stepparent for-a-caregiver".split(
    " ",
  ),
);
const occasionSlugs = new Set(
  "birthday graduation anniversary housewarming thank-you eid engagement retirement new-job-or-promotion first-salary moving-away for-the-bride for-the-groom mothers-day fathers-day valentines-day emirati-womens-day uae-national-day diwali christmas secret-santa baptism hospital-visit".split(
    " ",
  ),
);

export type BrowseGiftContext = Partial<
  Record<"for" | "member" | "occasion" | "city" | "interest", string>
>;

function unique(source: URLSearchParams, key: string) {
  const values = source.getAll(key);
  return values.length === 1 ? values[0] : undefined;
}

/** Validate compact, locale-independent choices; never transport free text. */
export function browseGiftContext(
  source: URLSearchParams | BrowseParams,
): BrowseGiftContext | undefined {
  const value = (key: string) =>
    source instanceof URLSearchParams
      ? unique(source, key)
      : single(source[key]);
  const gift: BrowseGiftContext = {};
  const person = value("for");
  const occasion = value("occasion");
  const city = value("city");
  if (person && recipientSlugs.has(person)) gift.for = person;
  const member = giftFamilyMember(gift.for, value("member"));
  if (member) gift.member = member.key;
  if (occasion && occasionSlugs.has(occasion)) gift.occasion = occasion;
  if (city && cities.some(([slug]) => slug === city)) gift.city = city;
  const interests = parseProductInterests(value("interest"), gift.for);
  if (interests.length) gift.interest = interests.join(",");
  return Object.keys(gift).length ? gift : undefined;
}

export interface BrowseOptions {
  q: string;
  category: string;
  brand: string;
  budget: string;
  sort: string;
  stocked?: "1";
  type?: GiftProductType;
  gift?: BrowseGiftContext;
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
  const gift = browseGiftContext(params);
  const options: BrowseOptions = {
    ...(gift ? { gift } : {}),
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
    ...(params.stocked === "1" ? { stocked: "1" as const } : {}),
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
  if (params.apply !== "filters") return options;
  // A native GET form submits all controls together. Apply the same edit rules
  // as hydrated navigation, and start a fresh page for the new filters.
  if (
    options.type &&
    options.category !== "all" &&
    giftTypeCategory[options.type] !== options.category
  )
    delete options.type;
  delete options.after;
  if (!gift) return options;
  const initialType = single(params.initialType);
  const initialCategory = single(params.initialCategory);
  return editedBrowseOptions(
    {
      ...options,
      q: "",
      type: isGiftProductType(initialType) ? initialType : undefined,
      category: categories.some((category) => category.id === initialCategory)
        ? initialCategory
        : "all",
    },
    options,
  );
}

export function catalogueGiftEnquiryPath(
  options: Pick<BrowseOptions, "type" | "budget" | "gift">,
) {
  const query = new URLSearchParams({ topic: "gift-advice" });
  const gift = browseGiftContext(options.gift ?? {});
  for (const [key, value] of Object.entries(gift ?? {})) {
    if (key !== "interest") query.set(key, value);
  }
  const original = parseProductInterests(gift?.interest, gift?.for);
  const [active] = parseProductInterests(options.type, gift?.for);
  const interests =
    active && !original.includes(active)
      ? [active]
      : !options.type || active
        ? original
        : [];
  if (interests.length) query.set("interest", interests.join(","));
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

/** Keep the audience when changing departments, but drop a superseded choice. */
export function editedBrowseOptions(
  previous: BrowseOptions,
  next: BrowseOptions,
): BrowseOptions {
  if (previous.q !== next.q) return { ...next, gift: undefined };
  if (
    !next.gift ||
    (previous.type === next.type && previous.category === next.category)
  )
    return next;
  const { interest: _prior, ...audience } = next.gift;
  return { ...next, gift: Object.keys(audience).length ? audience : undefined };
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
    "stocked",
  ] as const) {
    const value = options[key];
    if (value && value !== "all" && value !== "curated") params.set(key, value);
  }
  for (const [key, value] of Object.entries(
    browseGiftContext(options.gift ?? {}) ?? {},
  ))
    params.set(key, value);
  if (after) params.set("after", after);
  return params.size ? `${path}?${params.toString()}` : path;
}

/** The category/brand already represented by the path is never a second filter. */
export function scopedBrowseHref(
  path: string,
  options: BrowseOptions,
  fixed: BrowseScope = {},
  after?: string,
) {
  return browseHref(
    path,
    {
      ...options,
      category: fixed.category ? "all" : options.category,
      brand: fixed.brand ? "all" : options.brand,
    },
    after,
  );
}

export function browseCanonicalPath(
  path: string,
  options: BrowseOptions,
  fixed: BrowseScope = {},
) {
  return scopedBrowseHref(
    path,
    {
      ...options,
      gift: undefined,
      sort: options.after ? options.sort : "curated",
    },
    fixed,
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
    !options.gift &&
    !options.type &&
    !options.stocked &&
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
  if (context === "browse" && unique(source, "apply") === "filters") {
    const params: BrowseParams = {};
    for (const key of new Set(source.keys())) {
      const values = source.getAll(key);
      if (Object.hasOwn(Object.prototype, key)) continue;
      params[key] = values.length === 1 ? values[0] : values;
    }
    return browseHref("", browseOptions(params));
  }
  const result = new URLSearchParams();
  const giftAdvice = unique(source, "topic") === "gift-advice";
  if (context === "contact" && giftAdvice) result.set("topic", "gift-advice");
  if (context === "contact" || context === "browse") {
    for (const [key, values] of [
      ["city", cities.map((c) => c[0])],
      ["idea", [...sets, ...briefs].map((c) => c[0])],
      ["limit", ceilings.map(String)],
    ] as const) {
      const value = unique(source, key);
      if (value && values.some((v) => v === value)) result.set(key, value);
    }
  }
  if (context === "contact") {
    if (giftAdvice) {
      const destination = unique(source, "destination");
      if (destination && /^[A-Z]{2}$/.test(destination))
        result.set("destination", destination);
      const question = unique(source, "question");
      if (isGiftEvidenceQuestion(question)) result.set("question", question);
      const type = unique(source, "type");
      if (type === "tasbih" || type === "gift-set") result.set("type", type);
      const custom = customGiftCeiling(unique(source, "maxAed"));
      if (!result.has("limit")) {
        if (custom) result.set("maxAed", String(custom));
        else if (customGiftCeiling(unique(source, "budgetAed")))
          result.set("budgetAed", source.get("budgetAed")!);
      }
      const range = unique(source, "range");
      if (
        !result.has("limit") &&
        !result.has("maxAed") &&
        !result.has("budgetAed") &&
        (range === "250to500" || range === "over500")
      )
        result.set("range", range);
      for (const [key, value] of Object.entries(
        browseGiftContext(source) ?? {},
      ))
        result.set(key, value);
    }
    for (const key of ["piece", "option"]) {
      const value = unique(source, key);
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
  if (context === "browse") {
    const type = unique(source, "type");
    if (isGiftProductType(type)) result.set("type", type);
    if (unique(source, "stocked") === "1") result.set("stocked", "1");
    for (const [key, value] of Object.entries(browseGiftContext(source) ?? {}))
      result.set(key, value);
  }
  const allowed =
    context === "product"
      ? ["variant"]
      : context === "order"
        ? ["token"]
        : context === "gift"
          ? ["recipient", "type", "budget", "size"]
          : ["q", "category", "brand", "budget", "sort"];
  for (const key of allowed) {
    const value = unique(source, key);
    if (!value || value.length > 200) continue;
    if (
      context === "browse" &&
      key === "budget" &&
      !browsePriceCeiling(value) &&
      value !== "250to500" &&
      value !== "over500"
    )
      continue;
    result.set(key, value);
  }
  return result.size ? `?${result.toString()}` : "";
}
