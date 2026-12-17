import "server-only";
import { cataloguePhotos } from "./supplier-photos";
import { catalogueImage } from "./product-photos";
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
import {
  customerProductNotes,
  hasGiftBoxPlanningPrices,
} from "./product-presentation";
import { minorAmount } from "./commerce/quote";
import { safeProductSlug } from "./bag-state";
import { UUID } from "./commerce/validation";
import {
  variantAvailableStockSql,
  variantSellableSql,
} from "./commerce/inventory";
import {
  giftProductTypes,
  giftRecipients,
  type GiftProductType,
  type GiftRecipient,
} from "./gifting";

export interface CatalogPageOptions {
  locale: Locale;
  first?: number;
  after?: string;
  query?: string;
  sortKey?: "RELEVANCE" | "TITLE" | "PRICE";
  reverse?: boolean;
  availableOnly?: boolean;
  includeSamples?: boolean;
  includeEnquiries?: boolean;
  includeVariants?: boolean;
  excludeGiftSets?: boolean;
  gifting?: {
    occasion?: "ramadan" | "eid";
    recipient?: GiftRecipient;
    productType?: GiftProductType;
    sizeKnown?: boolean;
  };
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
    availableOnly = false,
    includeSamples = false,
    includeEnquiries = false,
    includeVariants = false,
    excludeGiftSets = false,
    gifting = {},
  } = value;
  if (
    !isLocale(locale) ||
    !Number.isInteger(first) ||
    first < 1 ||
    first > 50 ||
    (after !== undefined &&
      (typeof after !== "string" || after.length > 1024)) ||
    !["RELEVANCE", "TITLE", "PRICE"].includes(sortKey) ||
    typeof reverse !== "boolean" ||
    typeof availableOnly !== "boolean" ||
    typeof includeSamples !== "boolean" ||
    typeof includeEnquiries !== "boolean" ||
    typeof includeVariants !== "boolean" ||
    typeof excludeGiftSets !== "boolean" ||
    !gifting ||
    typeof gifting !== "object" ||
    Array.isArray(gifting) ||
    Object.keys(gifting).some(
      (key) =>
        !["occasion", "recipient", "productType", "sizeKnown"].includes(key),
    ) ||
    (gifting.occasion !== undefined &&
      gifting.occasion !== "ramadan" &&
      gifting.occasion !== "eid") ||
    (gifting.recipient !== undefined &&
      !giftRecipients.includes(gifting.recipient)) ||
    (gifting.productType !== undefined &&
      !giftProductTypes.includes(gifting.productType)) ||
    (gifting.sizeKnown !== undefined && typeof gifting.sizeKnown !== "boolean")
  )
    throw new CommerceError("INVALID_INPUT");
  const filters = parseCatalogQuery(filterQuery);
  // Sample browsing is an explicit setup preview. Availability and gifting
  // requests always require genuine products, even if a caller also opts in.
  const showSamples =
    includeSamples &&
    !availableOnly &&
    gifting.occasion === undefined &&
    gifting.recipient === undefined &&
    gifting.productType === undefined &&
    gifting.sizeKnown === undefined;
  return {
    locale,
    first,
    after,
    filters,
    sort: sortKey === "PRICE" ? "PRICE" : "TITLE",
    reverse,
    availableOnly,
    includeSamples: showSamples,
    includeEnquiries: includeEnquiries && !availableOnly,
    includeVariants,
    excludeGiftSets,
    gifting,
    fingerprint: createHash("sha256")
      .update(
        JSON.stringify({
          locale,
          filters,
          sortKey,
          reverse,
          availableOnly,
          includeSamples: showSamples,
          includeEnquiries: includeEnquiries && !availableOnly,
          excludeGiftSets,
          gifting: {
            occasion: gifting.occasion,
            recipient: gifting.recipient,
            productType: gifting.productType,
            sizeKnown: gifting.sizeKnown,
          },
        }),
      )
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
    ...(typeof v.sku === "string" && v.sku ? { sku: v.sku } : {}),
    label: v.label,
    price: row.planning_prices ? 0 : minorAmount(v.price_minor) / 100,
    available: Boolean(
      !row.is_sample && v.active && Number(v.available_stock) > 0,
    ),
    ...(!row.is_sample || row.enquiry_listing
      ? {
          recordedUnits: Math.max(
            0,
            Number(
              row.is_sample && v.inventory_mode === "components"
                ? v.boxed_on_hand
                : v.available_stock,
            ) || 0,
          ),
        }
      : {}),
    commerceVariantId: v.id,
    attributes: v.attributes ?? {},
    inventoryMode: v.inventory_mode ?? "standalone",
    // Sample recipes may include private draft records and unset merchant SKUs.
    ...(!row.is_sample && Array.isArray(v.components) && v.components.length
      ? { components: v.components }
      : {}),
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
    priceRange: {
      min: minorAmount(row.min_price) / 100,
      max: minorAmount(row.max_price ?? row.min_price) / 100,
    },
    priceVaries:
      minorAmount(row.max_price ?? row.min_price) !==
      minorAmount(row.min_price),
    image: catalogueImage(row.slug, row.is_sample, row.image),
    gallery: row.gallery || [],
    specs: row.specs || [],
    notes: row.notes || [],
    ...(row.badge ? { badge: row.badge } : {}),
    variants,
    sample: row.is_sample,
    ...(row.is_sample && row.enquiry_listing ? { enquiryListing: true } : {}),
    featured: row.featured,
    gifting: row.gifting
      ? {
          ...row.gifting,
          sizeRequired:
            row.requires_size === true || row.gifting.sizeRequired === true,
        }
      : undefined,
  };
  if (dto.sample && dto.enquiryListing && !dto.gallery.length) {
    for (const v of dto.variants) {
      if (v.attributes?.image) continue;
      const photos = cataloguePhotos(dto.slug, v.sku, row.image);
      if (photos.length) v.referencePhotos = photos;
    }
    if (dto.variants.every((v) => v.referencePhotos?.length)) {
      const first = dto.variants.reduce((a, b) => (b.price < a.price ? b : a));
      dto.image = first.referencePhotos![0];
      dto.gallery = first.referencePhotos!.slice(1);
    }
  }
  dto.notes = customerProductNotes(dto);
  return dto;
}
function previewPage(
  list: readonly Product[],
  o: ReturnType<typeof options>,
): StoreCatalogPage {
  const f = o.filters;
  let offset = 0;
  if (o.after) {
    const m = /^preview:([a-f0-9]{24}):(\d+)$/.exec(o.after);
    if (!m || m[1] !== o.fingerprint || Number(m[2]) > 10000)
      throw new CommerceError("INVALID_INPUT");
    offset = Number(m[2]);
  }
  const filtered = list
    .map(unavailableSample)
    .filter(
      (p) =>
        (o.includeSamples || !p.sample) &&
        (!o.availableOnly ||
          (!p.sample && p.variants.some((v) => v.available))) &&
        (!o.excludeGiftSets ||
          (p.gifting?.productType !== "gift-set" &&
            p.variants.some(
              (v) =>
                v.inventoryMode !== "components" &&
                (!o.availableOnly || v.available),
            ))) &&
        (!o.gifting.occasion ||
          Boolean(p.gifting?.occasions.includes(o.gifting.occasion))) &&
        (!o.gifting.recipient ||
          Boolean(p.gifting?.recipients.includes(o.gifting.recipient))) &&
        (!o.gifting.productType ||
          p.gifting?.productType === o.gifting.productType) &&
        (o.gifting.sizeKnown !== false || !p.gifting?.sizeRequired) &&
        (!f.category || p.category === f.category) &&
        (!f.brand || p.brand === f.brand) &&
        ((f.min === undefined && f.max === undefined) ||
          !hasGiftBoxPlanningPrices(p)) &&
        p.variants.some(
          (v) =>
            (f.min === undefined ||
              (f.minExclusive
                ? v.price * 100 > f.min
                : v.price * 100 >= f.min)) &&
            (f.max === undefined ||
              (f.maxExclusive
                ? v.price * 100 < f.max
                : v.price * 100 <= f.max)),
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
      endCursor: page.length ? `preview:${o.fingerprint}:${next}` : null,
    },
  };
}
function unavailableSample(product: Product): Product {
  if (!product.sample) return product;
  const planningPrices = hasGiftBoxPlanningPrices(product);
  return {
    ...product,
    ...(planningPrices
      ? { price: 0, priceRange: { min: 0, max: 0 }, priceVaries: false }
      : {}),
    variants: product.variants.map((variant) => ({
      ...variant,
      ...(planningPrices ? { price: 0 } : {}),
      available: false,
    })),
  };
}
function catalogVariantSql(alias: string, excludeGiftSets = false) {
  return `${variantSellableSql(alias)}${excludeGiftSets ? ` AND ${alias}.inventory_mode='standalone'` : ""}`;
}
function variantPriceClause(alias: string, bounds: readonly string[]) {
  return bounds
    .map((bound) => " AND " + alias + ".price_minor" + bound)
    .join("");
}
function variantProjection(
  parent: "page" | "p",
  full: boolean,
  excludeGiftSets = false,
  priceBounds: readonly string[] = [],
) {
  return `coalesce((SELECT jsonb_agg(x) FROM (SELECT v.id,v.sku,v.label,v.price_minor,v.active,v.attributes,v.inventory_mode,
    v.boxed_on_hand,
    ${variantAvailableStockSql("v")} AS available_stock${
      full
        ? `,
    COALESCE((SELECT jsonb_agg(jsonb_build_object('variantId',cv.id,'productId',cv.product_id,'sku',cv.sku,
      'productName',cp.name,'variantLabel',cv.label,'attributes',cv.attributes,'quantity',vc.quantity) ORDER BY cv.id)
      FROM variant_components vc JOIN variants cv ON cv.id=vc.component_variant_id JOIN products cp ON cp.id=cv.product_id
      WHERE vc.parent_variant_id=v.id),'[]'::jsonb) AS components`
        : ""
    }
    FROM variants v WHERE v.product_id=${parent}.id AND ${catalogVariantSql("v", excludeGiftSets)}${variantPriceClause("v", priceBounds)}
    ORDER BY ${full ? "v.created_at,v.id" : `(${variantAvailableStockSql("v")}>0) DESC,v.price_minor,v.id`}
    LIMIT ${full ? "2001" : "1"})x),'[]'::jsonb) AS variants`;
}
// A design can have several variants. Evaluate its planning-price status before
// the compact catalogue projection selects just one. Pagination and budget
// filters must use the same public price basis as the product sent to clients.
const pricingSql = (
  excludeGiftSets = false,
  priceBounds: readonly string[] = [],
) => `SELECT
  CASE WHEN totals.planning_prices THEN 0 ELSE totals.min_price END AS min_price,
  CASE WHEN totals.planning_prices THEN 0 ELSE totals.max_price END AS max_price,
  totals.planning_prices
  FROM (
    SELECT p.is_sample AND NOT p.enquiry_listing AND bool_or(v.sku LIKE 'CONCEPT-RAM27-%') AS planning_prices,
      COALESCE(min(v.price_minor) FILTER(WHERE ${variantAvailableStockSql("v")}>0),min(v.price_minor)) AS min_price,
      COALESCE(max(v.price_minor) FILTER(WHERE ${variantAvailableStockSql("v")}>0),max(v.price_minor)) AS max_price
    FROM variants v WHERE v.product_id=p.id AND ${catalogVariantSql("v", excludeGiftSets)}${variantPriceClause("v", priceBounds)}
  ) totals`;
// A set containing a merchant-marked sized garment needs the recipient's size
// even if its own discovery checkbox was missed or a component changed later.
const requiresSizeSql = `(COALESCE(p.gifting->>'sizeRequired','false')='true' OR EXISTS(
  SELECT 1 FROM variants sv JOIN variant_components sc ON sc.parent_variant_id=sv.id
  JOIN variants cv ON cv.id=sc.component_variant_id JOIN products cp ON cp.id=cv.product_id
  WHERE sv.product_id=p.id AND ${variantSellableSql("sv")} AND sv.inventory_mode='components' AND cp.gifting->>'sizeRequired'='true'))`;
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
    if (!o.includeSamples)
      conditions.push(
        o.includeEnquiries
          ? "(p.is_sample=false OR p.enquiry_listing)"
          : "p.is_sample=false",
      );
    const f = o.filters;
    if (o.includeSamples && (f.min !== undefined || f.max !== undefined))
      conditions.push("NOT pricing.planning_prices");
    if (o.availableOnly)
      conditions.push(
        `EXISTS(SELECT 1 FROM variants av WHERE av.product_id=p.id AND ${catalogVariantSql("av", o.excludeGiftSets)} AND ${variantAvailableStockSql("av")}>0)`,
      );
    if (o.excludeGiftSets)
      conditions.push("p.gifting->>'productType' IS DISTINCT FROM 'gift-set'");
    if (o.gifting.occasion)
      conditions.push(
        `p.gifting->'occasions' @> ${param(JSON.stringify([o.gifting.occasion]))}::jsonb`,
      );
    if (o.gifting.recipient)
      conditions.push(
        `p.gifting->'recipients' @> ${param(JSON.stringify([o.gifting.recipient]))}::jsonb`,
      );
    if (o.gifting.productType)
      conditions.push(
        `p.gifting->>'productType'=${param(o.gifting.productType)}`,
      );
    if (o.gifting.sizeKnown === false)
      conditions.push(`NOT ${requiresSizeSql}`);
    if (f.category) conditions.push("p.category=" + param(f.category));
    if (f.brand) conditions.push("p.brand_id=" + param(f.brand));
    for (const term of f.terms) {
      const p = param("%" + term.replace(/[\\%_]/g, "\\$&") + "%");
      conditions.push(
        `(p.name->>'en' ILIKE ${p} OR p.name->>'ar' ILIKE ${p} OR p.description->>'en' ILIKE ${p} OR p.description->>'ar' ILIKE ${p} OR b.name->>'en' ILIKE ${p} OR b.name->>'ar' ILIKE ${p})`,
      );
    }
    const price = [
      "fv.product_id=p.id",
      catalogVariantSql("fv", o.excludeGiftSets),
      // A sold-out cheap option must not put an available expensive item into
      // a lower budget edit. Fully sold-out products retain their real prices.
      `(${variantAvailableStockSql("fv")}>0 OR NOT EXISTS(SELECT 1 FROM variants av WHERE av.product_id=p.id AND ${catalogVariantSql("av", o.excludeGiftSets)} AND ${variantAvailableStockSql("av")}>0))`,
    ];
    const bounds: string[] = [];
    if (f.min !== undefined)
      bounds.push((f.minExclusive ? ">" : ">=") + param(f.min));
    if (f.max !== undefined)
      bounds.push((f.maxExclusive ? "<" : "<=") + param(f.max));
    conditions.push(
      "EXISTS(SELECT 1 FROM variants fv WHERE " +
        price.join(" AND ") +
        variantPriceClause("fv", bounds) +
        ")",
    );
    // The price, sort key and compact SKU on an available result must agree with its filter.
    const shownBounds =
      (o.availableOnly || o.includeEnquiries) && !o.includeVariants
        ? bounds
        : [];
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
   SELECT p.*,b.name AS brand_name,pricing.min_price,pricing.max_price,pricing.planning_prices,${requiresSizeSql} AS requires_size
   FROM products p JOIN brands b ON b.id=p.brand_id
   JOIN LATERAL (${pricingSql(o.excludeGiftSets, shownBounds)}) pricing ON pricing.min_price IS NOT NULL
   WHERE ${conditions.join(" AND ")}
  ), page AS (SELECT * FROM eligible ${cursorWhere} ORDER BY ${sortValue} ${direction},id ${direction} LIMIT ${param(o.first + 1)})
  SELECT page.*,${variantProjection("page", o.includeVariants, o.excludeGiftSets, shownBounds)}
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
    // A malformed public path is a missing resource, not a storefront crash.
    if (!safeProductSlug(slug)) return null;
    if (!configured()) {
      const product = previewProducts.find((p) => p.slug === slug);
      return product ? unavailableSample(product) : null;
    }
    const result = await database.query(
      `SELECT p.*,b.name AS brand_name,pricing.min_price,pricing.max_price,pricing.planning_prices,${requiresSizeSql} AS requires_size,
   ${variantProjection("p", true)}
   FROM products p JOIN brands b ON b.id=p.brand_id
   JOIN LATERAL (${pricingSql()}) pricing ON pricing.min_price IS NOT NULL
   WHERE p.slug=$1 AND p.status='ACTIVE' AND b.active=true AND p.category=ANY($2::text[])`,
      [slug, categories.map((c) => c.id)],
    );
    return result.rows[0] ? normalized(result.rows[0]) : null;
  }
  /**
   * Only illustrative, non-purchasable 2027 gift concepts. Never use this
   * method for quotes, recommendations, stock counts or product feeds.
   * Genuine merchandise always comes from the stock-gated catalogue.
   */
  async function getRamadanConceptPreviews(locale: Locale): Promise<Product[]> {
    if (!isLocale(locale)) throw new CommerceError("INVALID_INPUT");
    if (!configured()) return [];
    const result = await database.query(
      `SELECT p.*,b.name AS brand_name,pricing.min_price,pricing.max_price,pricing.planning_prices,
       ${requiresSizeSql} AS requires_size,
       ${variantProjection("p", false)}
       FROM products p JOIN brands b ON b.id=p.brand_id
       JOIN LATERAL (${pricingSql()}) pricing ON pricing.min_price IS NOT NULL
       WHERE p.category='gifts' AND p.status='ACTIVE' AND p.is_sample=true
         AND b.active=true AND p.slug LIKE 'ramadan-%'
         AND p.gifting->>'productType'='gift-set'
         AND p.gifting->'occasions' @> '["ramadan"]'::jsonb
         AND EXISTS(
           SELECT 1 FROM variants v WHERE v.product_id=p.id
             AND v.active=true AND v.sku LIKE 'CONCEPT-RAM27-%'
         )
       ORDER BY p.slug LIMIT 20`,
    );
    return result.rows.map((row) => unavailableSample(normalized(row)));
  }
  return {
    getCatalogPage,
    getCatalog,
    getStoreProduct,
    getRamadanConceptPreviews,
  };
}
const catalog = createStoreCatalog();
export const getCatalogPage = catalog.getCatalogPage;
export const getCatalog = catalog.getCatalog;
export const getStoreProduct = catalog.getStoreProduct;
export const getRamadanConceptPreviews = catalog.getRamadanConceptPreviews;
