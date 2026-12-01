import "server-only";
import { createHash } from "node:crypto";
import { query, isDatabaseConfigured, type DatabaseClient } from "@/lib/db";
import {
  products as sampleProducts,
  categories,
  isLocale,
  type Product,
  type Locale,
} from "./catalog";
import { CommerceError } from "./commerce/errors";
import { minorAmount } from "./commerce/quote";
import { safeProductSlug } from "./bag-state";
import { UUID } from "./commerce/validation";

export interface CatalogPageOptions {
  locale: Locale;
  first?: number;
  after?: string;
  query?: string;
  sortKey?: "RELEVANCE" | "TITLE" | "PRICE";
  reverse?: boolean;
}
export interface StoreCatalogPage {
  products: Product[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
}
export interface CatalogFilters {
  category?: string;
  brand?: string;
  min?: number;
  max?: number;
  minExclusive?: boolean;
  maxExclusive?: boolean;
  terms: string[];
}
export function parseCatalogQuery(value = ""): CatalogFilters {
  if (value.length > 512) throw new CommerceError("INVALID_INPUT");
  const filters: CatalogFilters = { terms: [] };
  let rest = value.replace(
    /\b(?:category|product_type):([a-z-]+)/g,
    (_m, id: string) => {
      if (!categories.some((c) => c.id === id))
        throw new CommerceError("INVALID_INPUT");
      filters.category = id;
      return "";
    },
  );
  rest = rest.replace(
    /\bbrand:([a-z0-9][a-z0-9-]{0,99})/g,
    (_m, id: string) => {
      filters.brand = id;
      return "";
    },
  );
  rest = rest.replace(
    /\b(?:price|variants\.price):(>=|<=|>|<)(\d+(?:\.\d{1,2})?)/g,
    (_m, op: string, raw: string) => {
      const value = Math.round(Number(raw) * 100);
      if (!Number.isSafeInteger(value) || value > 99999999)
        throw new CommerceError("INVALID_INPUT");
      if (op.startsWith(">")) {
        filters.min = value;
        filters.minExclusive = op === ">";
      } else {
        filters.max = value;
        filters.maxExclusive = op === "<";
      }
      return "";
    },
  );
  rest = rest
    .replace(/\bAND\b/g, " ")
    .replace(/"/g, " ")
    .trim();
  if (/[\u0000-\u001F:()\\]/.test(rest))
    throw new CommerceError("INVALID_INPUT");
  filters.terms = rest
    .normalize("NFKC")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 12);
  return filters;
}
function options(value: CatalogPageOptions) {
  const {
    locale,
    first = 24,
    after,
    query: filterQuery,
    sortKey = "TITLE",
    reverse = false,
  } = value;
  if (
    !isLocale(locale) ||
    !Number.isInteger(first) ||
    first < 1 ||
    first > 50 ||
    (after !== undefined &&
      (typeof after !== "string" || after.length > 1024)) ||
    !["RELEVANCE", "TITLE", "PRICE"].includes(sortKey) ||
    typeof reverse !== "boolean"
  )
    throw new CommerceError("INVALID_INPUT");
  const filters = parseCatalogQuery(filterQuery);
  return {
    locale,
    first,
    after,
    filters,
    sort: sortKey === "PRICE" ? "PRICE" : "TITLE",
    reverse,
    fingerprint: createHash("sha256")
      .update(JSON.stringify({ locale, filters, sortKey, reverse }))
      .digest("hex")
      .slice(0, 24),
  };
}
function normalized(row: Record<string, any>): Product {
  if (
    !safeProductSlug(row.slug) ||
    !row.name?.en ||
    !row.name?.ar ||
    !Array.isArray(row.variants) ||
    !row.variants.length ||
    row.variants.length > 2000
  )
    throw new CommerceError("PROVIDER_UNAVAILABLE");
  const variants = row.variants.map((v: Record<string, any>) => ({
    id: v.id,
    label: v.label,
    price: minorAmount(v.price_minor) / 100,
    available: Boolean(
      !row.is_sample &&
      v.active &&
      Number(v.stock_on_hand) - Number(v.stock_reserved) > 0,
    ),
    commerceVariantId: v.id,
  }));
  const dto: Product = {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    story: row.story,
    brand: row.brand_id,
    brandName: row.brand_name,
    category: row.category,
    price: minorAmount(row.min_price) / 100,
    priceVaries: minorAmount(row.max_price) !== minorAmount(row.min_price),
    image: row.image,
    gallery: row.gallery || [],
    specs: row.specs || [],
    notes: row.notes || [],
    ...(row.badge ? { badge: row.badge } : {}),
    variants,
    sample: row.is_sample,
    featured: row.featured,
  };
  return dto;
}
function previewPage(
  list: readonly Product[],
  o: ReturnType<typeof options>,
): StoreCatalogPage {
  const f = o.filters;
  let offset = 0;
  if (o.after) {
    const m = /^preview:(\d+)$/.exec(o.after);
    if (!m || Number(m[1]) > 10000) throw new CommerceError("INVALID_INPUT");
    offset = Number(m[1]);
  }
  const filtered = list.filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.brand || p.brand === f.brand) &&
      p.variants.some(
        (v) =>
          (f.min === undefined ||
            (f.minExclusive
              ? v.price * 100 > f.min
              : v.price * 100 >= f.min)) &&
          (f.max === undefined ||
            (f.maxExclusive ? v.price * 100 < f.max : v.price * 100 <= f.max)),
      ) &&
      f.terms.every((t) =>
        [
          p.name.en,
          p.name.ar,
          p.description.en,
          p.description.ar,
          p.brand,
          p.category,
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(t.toLocaleLowerCase()),
      ),
  );
  filtered.sort((a, b) =>
    o.sort === "PRICE"
      ? a.price - b.price
      : a.name[o.locale].localeCompare(b.name[o.locale], o.locale),
  );
  if (o.reverse) filtered.reverse();
  const page = filtered.slice(offset, offset + o.first),
    next = offset + page.length;
  return {
    products: page,
    pageInfo: {
      hasNextPage: next < filtered.length,
      endCursor: page.length ? "preview:" + next : null,
    },
  };
}
export function createStoreCatalog(
  database: DatabaseClient = { query },
  configured: () => boolean = isDatabaseConfigured,
  previewProducts: readonly Product[] = sampleProducts,
) {
  async function getCatalogPage(
    value: CatalogPageOptions,
  ): Promise<StoreCatalogPage> {
    const o = options(value);
    if (!configured()) return previewPage(previewProducts, o);
    const values: unknown[] = [];
    const param = (v: unknown) => {
      values.push(v);
      return "$" + values.length;
    };
    const conditions = [
      "p.status='ACTIVE'",
      "b.active=true",
      "p.category=ANY(" + param(categories.map((c) => c.id)) + "::text[])",
    ];
    const f = o.filters;
    if (f.category) conditions.push("p.category=" + param(f.category));
    if (f.brand) conditions.push("p.brand_id=" + param(f.brand));
    for (const term of f.terms) {
      const p = param("%" + term.replace(/[\\%_]/g, "\\$&") + "%");
      conditions.push(
        `(p.name->>'en' ILIKE ${p} OR p.name->>'ar' ILIKE ${p} OR p.description->>'en' ILIKE ${p} OR p.description->>'ar' ILIKE ${p} OR b.name->>'en' ILIKE ${p} OR b.name->>'ar' ILIKE ${p})`,
      );
    }
    const price = ["fv.product_id=p.id", "fv.active=true"];
    if (f.min !== undefined)
      price.push(
        "fv.price_minor" + (f.minExclusive ? ">" : ">=") + param(f.min),
      );
    if (f.max !== undefined)
      price.push(
        "fv.price_minor" + (f.maxExclusive ? "<" : "<=") + param(f.max),
      );
    conditions.push(
      "EXISTS(SELECT 1 FROM variants fv WHERE " + price.join(" AND ") + ")",
    );
    const sortValue =
      o.sort === "PRICE" ? "min_price" : "name->>" + param(o.locale);
    let cursorWhere = "";
    if (o.after) {
      try {
        const cursor = JSON.parse(
          Buffer.from(o.after, "base64url").toString("utf8"),
        );
        if (
          cursor.f !== o.fingerprint ||
          typeof cursor.id !== "string" ||
          !UUID.test(cursor.id) ||
          !(o.sort === "PRICE"
            ? typeof cursor.key === "string" &&
              /^\d+$/.test(cursor.key) &&
              Number.isSafeInteger(Number(cursor.key)) &&
              Number(cursor.key) <= 100000000
            : typeof cursor.key === "string" && cursor.key.length <= 500)
        )
          throw Error();
        cursorWhere = `WHERE (${sortValue},id) ${o.reverse ? "<" : ">"} (${param(cursor.key)}::${o.sort === "PRICE" ? "bigint" : "text"},${param(cursor.id)}::uuid)`;
      } catch {
        throw new CommerceError("INVALID_INPUT");
      }
    }
    const direction = o.reverse ? "DESC" : "ASC";
    const rows = await database.query(
      `WITH eligible AS (
   SELECT p.*,b.name AS brand_name,prices.min_price,prices.max_price
   FROM products p JOIN brands b ON b.id=p.brand_id
   CROSS JOIN LATERAL (SELECT min(v.price_minor) AS min_price,max(v.price_minor) AS max_price FROM variants v WHERE v.product_id=p.id AND v.active=true) prices
   WHERE ${conditions.join(" AND ")}
  ), page AS (SELECT * FROM eligible ${cursorWhere} ORDER BY ${sortValue} ${direction},id ${direction} LIMIT ${param(o.first + 1)})
  SELECT page.*,coalesce((SELECT jsonb_agg(x) FROM (SELECT v.id,v.label,v.price_minor,v.stock_on_hand,v.stock_reserved,v.active FROM variants v WHERE v.product_id=page.id AND v.active=true ORDER BY (v.stock_on_hand-v.stock_reserved>0) DESC,v.price_minor,v.id LIMIT 1)x),'[]'::jsonb) AS variants
  FROM page ORDER BY ${sortValue} ${direction},id ${direction}`,
      values,
    );
    const visible = rows.rows.slice(0, o.first),
      last = visible.at(-1);
    return {
      products: visible.map((row) => normalized(row)),
      pageInfo: {
        hasNextPage: rows.rows.length > o.first,
        endCursor: last
          ? Buffer.from(
              JSON.stringify({
                f: o.fingerprint,
                key:
                  o.sort === "PRICE"
                    ? String(last.min_price)
                    : last.name[o.locale],
                id: last.id,
              }),
            ).toString("base64url")
          : null,
      },
    };
  }
  async function getCatalog(locale: Locale, limit = 24, filterQuery?: string) {
    return (await getCatalogPage({ locale, first: limit, query: filterQuery }))
      .products;
  }
  async function getStoreProduct(
    slug: string,
    locale: Locale,
  ): Promise<Product | null> {
    if (!isLocale(locale)) throw new CommerceError("INVALID_INPUT");
    // A malformed public handle is a missing resource, not a server failure.
    if (!safeProductSlug(slug)) return null;
    if (!configured())
      return previewProducts.find((p) => p.slug === slug) || null;
    const result = await database.query(
      `SELECT p.*,b.name AS brand_name,prices.min_price,prices.max_price,
   coalesce((SELECT jsonb_agg(x) FROM (SELECT v.id,v.label,v.price_minor,v.stock_on_hand,v.stock_reserved,v.active FROM variants v WHERE v.product_id=p.id AND v.active=true ORDER BY v.created_at,v.id LIMIT 2001)x),'[]'::jsonb) AS variants
   FROM products p JOIN brands b ON b.id=p.brand_id
   CROSS JOIN LATERAL (SELECT min(v.price_minor) AS min_price,max(v.price_minor) AS max_price FROM variants v WHERE v.product_id=p.id AND v.active=true) prices
   WHERE p.slug=$1 AND p.status='ACTIVE' AND b.active=true AND p.category=ANY($2::text[]) AND EXISTS(SELECT 1 FROM variants v WHERE v.product_id=p.id AND v.active=true)`,
      [slug, categories.map((c) => c.id)],
    );
    return result.rows[0] ? normalized(result.rows[0]) : null;
  }
  return { getCatalogPage, getCatalog, getStoreProduct };
}
const catalog = createStoreCatalog();
export const getCatalogPage = catalog.getCatalogPage;
export const getCatalog = catalog.getCatalog;
export const getStoreProduct = catalog.getStoreProduct;
