import "server-only";
import { randomUUID } from "node:crypto";
import { query } from "../db";
import { AdminError } from "./errors";
import {
  parseBrandInput,
  parseProductInput,
  inputUuid,
  inputRecord,
} from "./validation";
import { parseCommerceSettings } from "../commerce/settings";
import { getCommerceStatus } from "../commerce";
import { isPublicSiteOrigin, launchReady } from "../site";
import { writeAudit } from "./audit";
import { hasPublishedSalesPolicies } from "../content-store";
import { adminDatabaseConnection, type AdminDatabase } from "./database";
import { variantAvailableStockSql } from "../commerce/inventory";
export { writeAudit } from "./audit";

export async function adminDatabase<T>(
  operation: () => Promise<T>,
  database: AdminDatabase = adminDatabaseConnection,
): Promise<T> {
  if (!database.isConfigured()) throw new AdminError("UNAVAILABLE", 503);
  try {
    return await operation();
  } catch (error) {
    if (error instanceof AdminError) throw error;
    const code =
      typeof error === "object" && error
        ? (error as { code?: unknown }).code
        : null;
    if (code === "23505") throw new AdminError("CONFLICT", 409);
    if (code === "23503" || code === "23514")
      throw new AdminError("INVALID_INPUT", 400);
    throw new AdminError("DATABASE_ERROR", 503);
  }
}
const productProjection = `p.id,p.xmin::text AS revision,p.slug,p.name,p.description,p.story,p.brand_id AS "brandId",p.category,p.status,p.image,p.gallery,p.specs,p.notes,p.badge,p.featured,p.gifting,p.is_sample AS "isSample",p.enquiry_listing AS "enquiryListing",p.updated_at AS "updatedAt",
  COALESCE((SELECT jsonb_agg(jsonb_build_object('id',v.id,'revision',v.xmin::text,'sku',v.sku,'label',v.label,'priceMinor',v.price_minor,'stockOnHand',v.stock_on_hand,'stockReserved',v.stock_reserved,'active',v.active,
    'attributes',v.attributes,'inventoryMode',v.inventory_mode,'soldIndividually',v.sold_individually,'availableStock',${variantAvailableStockSql("v")},
    'components',COALESCE((SELECT jsonb_agg(jsonb_build_object('sku',cv.sku,'quantity',vc.quantity) ORDER BY cv.id) FROM variant_components vc JOIN variants cv ON cv.id=vc.component_variant_id WHERE vc.parent_variant_id=v.id),'[]'::jsonb)) ORDER BY v.created_at,v.id) FROM variants v WHERE v.product_id=p.id),'[]'::jsonb) AS variants`;

export async function getAdminOverview() {
  return adminDatabase(async () => {
    const result = await query(`SELECT
      (SELECT count(*)::int FROM products WHERE NOT is_sample) AS products,
      (SELECT count(*)::int FROM products WHERE is_sample) AS samples,
      (SELECT count(*)::int FROM brands WHERE active) AS brands,
      (SELECT count(*)::int FROM orders WHERE created_at>=now()-interval '60 days') AS orders,
      (SELECT count(*)::int FROM orders WHERE status='paid' AND fulfillment_status IN ('unfulfilled','processing')) AS "awaitingFulfillment",
      (SELECT count(*)::int FROM orders WHERE status='payment_review') AS "paymentReview",
      (SELECT count(*)::int FROM variants v JOIN products p ON p.id=v.product_id WHERE v.active AND p.status='ACTIVE' AND NOT p.is_sample AND ${variantAvailableStockSql("v")}<=3) AS "lowStock"`);

    const [seasonal, policyReady, configured] = await Promise.all([
      query(`SELECT
        (SELECT count(*)::int FROM products WHERE category='gifts' AND is_sample) AS "sampleGiftConcepts",
        (SELECT count(*)::int FROM products WHERE category='gifts' AND status='DRAFT' AND is_sample) AS "draftGiftConcepts",
        (SELECT count(*)::int FROM products WHERE category='gifts' AND status='ACTIVE' AND NOT is_sample AND gifting->>'productType'='gift-set') AS "realGiftSets",
        (SELECT count(*)::int FROM products WHERE status='ACTIVE' AND NOT is_sample AND gifting->'occasions' ? 'ramadan') AS "ramadanProducts",
        (SELECT count(*)::int FROM variants v
          JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
          WHERE p.category='gifts' AND p.status='ACTIVE' AND NOT p.is_sample AND b.active
            AND v.active AND v.sold_individually AND v.price_minor>0
            AND ${variantAvailableStockSql("v")}>0) AS "availableGiftOptions",
        (SELECT count(*)::int FROM editorial_entries WHERE kind='guide' AND status='published') AS "publishedGuides",
        (SELECT count(*)::int FROM editorial_entries WHERE kind='landing' AND status='draft') AS "draftRecipientPages"`),
      hasPublishedSalesPolicies({ strict: true }),
      query("SELECT value FROM commerce_settings WHERE key='checkout'"),
    ]);
    let deliveryAE = false;
    let checkoutConfigured = false;
    try {
      const settings = configured.rows[0]?.value
        ? parseCommerceSettings(configured.rows[0].value)
        : null;
      deliveryAE = Boolean(
        settings?.shippingZones.some((zone) => zone.country === "AE"),
      );
      checkoutConfigured = Boolean(
        getCommerceStatus().checkoutEnabled &&
        settings?.enabled &&
        settings.policiesApproved &&
        policyReady &&
        deliveryAE,
      );
    } catch {
      // Invalid merchant settings cannot be presented as launch-ready.
    }
    const data = seasonal.rows[0] ?? {};
    return {
      counts: result.rows[0],
      ordersWindowDays: 60,
      ramadan: {
        sampleGiftConcepts: Number(data.sampleGiftConcepts ?? 0),
        draftGiftConcepts: Number(data.draftGiftConcepts ?? 0),
        realGiftSets: Number(data.realGiftSets ?? 0),
        ramadanProducts: Number(data.ramadanProducts ?? 0),
        availableGiftOptions: Number(data.availableGiftOptions ?? 0),
        publishedGuides: Number(data.publishedGuides ?? 0),
        draftRecipientPages: Number(data.draftRecipientPages ?? 0),
        policiesPublished: Boolean(policyReady),
        deliveryAEConfigured: deliveryAE,
        checkoutConfigured,
        editorialIndexingEnabled: launchReady(),
      },
    };
  });
}
export async function listAdminProducts({
  page,
  pageSize,
  q,
}: {
  page: number;
  pageSize: number;
  q: string;
}) {
  return adminDatabase(async () => {
    const pattern = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    const where = `($1='' OR p.name->>'en' ILIKE $2 ESCAPE '\\' OR p.name->>'ar' ILIKE $2 ESCAPE '\\' OR p.slug ILIKE $2 ESCAPE '\\' OR EXISTS(SELECT 1 FROM variants s WHERE s.product_id=p.id AND s.sku ILIKE $2 ESCAPE '\\'))`;
    const [count, items] = await Promise.all([
      query(`SELECT count(*)::int AS total FROM products p WHERE ${where}`, [
        q,
        pattern,
      ]),
      query(
        `SELECT ${productProjection} FROM products p WHERE ${where} ORDER BY p.updated_at DESC,p.id LIMIT $3 OFFSET $4`,
        [q, pattern, pageSize, (page - 1) * pageSize],
      ),
    ]);
    return {
      items: items.rows,
      total: Number(count.rows[0].total),
      page,
      pageSize,
    };
  });
}
export async function getAdminProduct(id: string) {
  inputUuid(id);
  return adminDatabase(async () => {
    const result = await query(
      `SELECT ${productProjection} FROM products p WHERE p.id=$1`,
      [id],
    );
    if (!result.rows[0]) throw new AdminError("NOT_FOUND", 404);
    return result.rows[0];
  });
}
export async function saveAdminProduct(
  value: unknown,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const product = parseProductInput(value);
  return adminDatabase(
    () =>
      database.transaction(async (client) => {
        // Serialize catalogue composition edits, including mode changes to a
        // physical SKU referenced by another product. Checkout still locks only
        // the selected variants and their physical inventory in UUID order.
        await client.query(
          "SELECT pg_advisory_xact_lock(hashtextextended('arabian:catalogue-composition',0))",
        );
        const brand = await client.query(
          "SELECT id,active FROM brands WHERE id=$1 FOR SHARE",
          [product.brandId],
        );
        if (
          !brand.rows[0] ||
          (product.status === "ACTIVE" && !brand.rows[0].active)
        )
          throw new AdminError("INVALID_INPUT", 400);
        const id = product.id ?? randomUUID();
        if (product.id) {
          const current = await client.query(
            "SELECT id,slug,xmin::text AS revision FROM products WHERE id=$1 FOR NO KEY UPDATE",
            [id],
          );
          if (!current.rows[0]) throw new AdminError("NOT_FOUND", 404);
          if (current.rows[0].revision !== product.revision)
            throw new AdminError("STALE_RECORD", 409);
          if (current.rows[0].slug !== product.slug)
            throw new AdminError("INVALID_INPUT", 400);
        }
        const values = [
          id,
          product.slug,
          JSON.stringify(product.name),
          JSON.stringify(product.description),
          JSON.stringify(product.story),
          product.brandId,
          product.category,
          product.status,
          product.image,
          JSON.stringify(product.gallery),
          JSON.stringify(product.specs),
          JSON.stringify(product.notes),
          product.badge ? JSON.stringify(product.badge) : null,
          product.featured,
          product.isSample,
          JSON.stringify(product.gifting),
          product.isSample ? (product.enquiryListing ?? null) : false,
        ];
        if (product.id) {
          await client.query(
            `UPDATE products SET name=$3::jsonb,description=$4::jsonb,story=$5::jsonb,brand_id=$6,category=$7,status=$8,image=$9,gallery=$10::jsonb,specs=$11::jsonb,notes=$12::jsonb,badge=$13::jsonb,featured=$14,is_sample=$15,gifting=$16::jsonb,enquiry_listing=coalesce($17::boolean,enquiry_listing),updated_at=now() WHERE id=$1 AND slug=$2`,
            values,
          );
        } else {
          await client.query(
            `INSERT INTO products(id,slug,name,description,story,brand_id,category,status,image,gallery,specs,notes,badge,featured,is_sample,gifting,enquiry_listing) VALUES($1,$2,$3::jsonb,$4::jsonb,$5::jsonb,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,$13::jsonb,$14,$15,$16::jsonb,coalesce($17::boolean,false))`,
            values,
          );
        }
        const adjustments: {
          variantId: string;
          previous: unknown;
          next: unknown;
        }[] = [];
        // All inventory writers lock existing variants in UUID order.
        const variants = product.variants
          .map((variant) => ({
            ...variant,
            persistedId: variant.id ?? randomUUID(),
          }))
          .sort((left, right) =>
            (left.id ?? "~")
              .toLowerCase()
              .localeCompare((right.id ?? "~").toLowerCase()),
          );
        for (const variant of variants) {
          const variantId = variant.persistedId;
          if (variant.inventoryMode === "components") {
            const referenced = await client.query(
              "SELECT 1 FROM variant_components WHERE component_variant_id=$1 LIMIT 1",
              [variantId],
            );
            if (referenced.rows.length)
              throw new AdminError("INVALID_INPUT", 400);
          }
          if (variant.id) {
            const current = await client.query(
              `SELECT stock_on_hand,stock_reserved,price_minor,active,attributes,inventory_mode,sold_individually,xmin::text AS revision,
                (SELECT jsonb_agg(jsonb_build_object('variantId',component_variant_id,'quantity',quantity) ORDER BY component_variant_id) FROM variant_components WHERE parent_variant_id=variants.id) AS components
                FROM variants WHERE id=$1 AND product_id=$2 FOR NO KEY UPDATE`,
              [variantId, id],
            );
            if (!current.rows[0]) throw new AdminError("INVALID_INPUT", 400);
            if (current.rows[0].revision !== variant.revision)
              throw new AdminError("STALE_RECORD", 409);
            if (variant.stockOnHand < Number(current.rows[0].stock_reserved))
              throw new AdminError("RESERVED_STOCK", 409);
            await client.query(
              "UPDATE variants SET sku=$3,label=$4::jsonb,price_minor=$5,stock_on_hand=$6,active=$7,attributes=$8::jsonb,inventory_mode=$9,sold_individually=$10,updated_at=now() WHERE id=$1 AND product_id=$2",
              [
                variantId,
                id,
                variant.sku,
                JSON.stringify(variant.label),
                variant.priceMinor,
                variant.stockOnHand,
                variant.active,
                JSON.stringify(variant.attributes),
                variant.inventoryMode,
                variant.soldIndividually,
              ],
            );
            adjustments.push({
              variantId,
              previous: current.rows[0],
              next: {
                priceMinor: variant.priceMinor,
                stockOnHand: variant.stockOnHand,
                active: variant.active,
                attributes: variant.attributes,
                inventoryMode: variant.inventoryMode,
                soldIndividually: variant.soldIndividually,
                components: variant.components,
              },
            });
          } else {
            await client.query(
              "INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand,stock_reserved,active,attributes,inventory_mode,sold_individually) VALUES($1,$2,$3,$4::jsonb,$5,$6,0,$7,$8::jsonb,$9,$10)",
              [
                variantId,
                id,
                variant.sku,
                JSON.stringify(variant.label),
                variant.priceMinor,
                variant.stockOnHand,
                variant.active,
                JSON.stringify(variant.attributes),
                variant.inventoryMode,
                variant.soldIndividually,
              ],
            );
            adjustments.push({
              variantId,
              previous: null,
              next: {
                priceMinor: variant.priceMinor,
                stockOnHand: variant.stockOnHand,
                active: variant.active,
                attributes: variant.attributes,
                inventoryMode: variant.inventoryMode,
                soldIndividually: variant.soldIndividually,
                components: variant.components,
              },
            });
          }
        }
        // Resolve SKUs only after every submitted variant exists. Components
        // must be physical, so nested sets and cycles are rejected atomically.
        for (const variant of variants) {
          const resolved = new Set<string>();
          const components: { variantId: string; quantity: number }[] = [];
          for (const reference of variant.components ?? []) {
            const found = await client.query(
              `SELECT v.id,v.inventory_mode,v.active,p.status,p.is_sample,b.active AS brand_active
                FROM variants v JOIN products p ON p.id=v.product_id JOIN brands b ON b.id=p.brand_id
                WHERE ${reference.variantId ? "v.id=$1::uuid" : "v.sku=$1"}`,
              [reference.variantId ?? reference.sku],
            );
            const component = found.rows[0];
            if (
              !component ||
              component.id === variant.persistedId ||
              component.inventory_mode !== "standalone" ||
              resolved.has(component.id) ||
              (product.status === "ACTIVE" &&
                !product.isSample &&
                variant.active &&
                (!component.active ||
                  component.status !== "ACTIVE" ||
                  component.is_sample ||
                  !component.brand_active))
            )
              throw new AdminError("INVALID_INPUT", 400);
            resolved.add(component.id);
            components.push({
              variantId: component.id,
              quantity: reference.quantity,
            });
          }
          await client.query(
            "DELETE FROM variant_components WHERE parent_variant_id=$1",
            [variant.persistedId],
          );
          for (const component of components)
            await client.query(
              "INSERT INTO variant_components(parent_variant_id,component_variant_id,quantity) VALUES($1,$2,$3)",
              [variant.persistedId, component.variantId, component.quantity],
            );
        }
        if (product.status === "ACTIVE" && !product.isSample) {
          // An omitted existing option remains in the catalogue. Check the
          // persisted set as well as the submitted options before publishing.
          const prices = await client.query(
            "SELECT count(*)::int AS active_count,count(*) FILTER(WHERE sold_individually AND price_minor<=0)::int AS unpriced_count FROM variants WHERE product_id=$1 AND active=true",
            [id],
          );
          if (!prices.rows[0].active_count || prices.rows[0].unpriced_count)
            throw new AdminError("INVALID_INPUT", 400);
        }
        await writeAudit(
          client,
          product.id ? "product.updated" : "product.created",
          "product",
          id,
          {
            status: product.status,
            brandId: product.brandId,
            isSample: product.isSample,
            enquiryListing: product.enquiryListing,
            gifting: product.gifting,
            variants: adjustments,
          },
        );
        return { id, slug: product.slug };
      }),
    database,
  );
}
export async function listAdminBrands() {
  return adminDatabase(async () => {
    const result = await query(
      'SELECT id,xmin::text AS revision,name,tagline,description,image,wordmark,active,updated_at AS "updatedAt" FROM brands ORDER BY created_at,id LIMIT 501',
    );
    if (result.rows.length > 500) throw new AdminError("LIMIT_EXCEEDED", 400);
    return { items: result.rows };
  });
}
export async function saveAdminBrand(
  value: unknown,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const brand = parseBrandInput(value);
  return adminDatabase(
    () =>
      database.transaction(async (client) => {
        const existing = await client.query(
          "SELECT id,active,xmin::text AS revision FROM brands WHERE id=$1 FOR UPDATE",
          [brand.id],
        );
        if (existing.rows[0]) {
          if (brand.revision === undefined)
            throw new AdminError("CONFLICT", 409);
          if (existing.rows[0].revision !== brand.revision)
            throw new AdminError("STALE_RECORD", 409);
        } else if (brand.revision !== undefined) {
          throw new AdminError("NOT_FOUND", 404);
        }
        if (!brand.active) {
          const active = await client.query(
            "SELECT id FROM products WHERE brand_id=$1 AND status='ACTIVE' LIMIT 1",
            [brand.id],
          );
          if (active.rows.length) throw new AdminError("BRAND_IN_USE", 409);
        }
        await client.query(
          existing.rows.length
            ? "UPDATE brands SET name=$2::jsonb,tagline=$3::jsonb,description=$4::jsonb,image=$5,wordmark=$6,active=$7,updated_at=now() WHERE id=$1"
            : "INSERT INTO brands(id,name,tagline,description,image,wordmark,active) VALUES($1,$2::jsonb,$3::jsonb,$4::jsonb,$5,$6,$7)",
          [
            brand.id,
            JSON.stringify(brand.name),
            JSON.stringify(brand.tagline),
            JSON.stringify(brand.description),
            brand.image,
            brand.wordmark,
            brand.active,
          ],
        );
        await writeAudit(
          client,
          existing.rows.length ? "brand.updated" : "brand.created",
          "brand",
          brand.id,
          { active: brand.active },
        );
        return { id: brand.id };
      }),
    database,
  );
}
export async function listAdminOrders({
  page,
  pageSize,
  q,
}: {
  page: number;
  pageSize: number;
  q: string;
}) {
  return adminDatabase(async () => {
    const pattern = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    const where = `($1='' OR order_number ILIKE $2 ESCAPE '\\' OR email ILIKE $2 ESCAPE '\\')`;
    const [count, items] = await Promise.all([
      query(`SELECT count(*)::int AS total FROM orders WHERE ${where}`, [
        q,
        pattern,
      ]),
      query(
        `SELECT id,order_number AS "orderNumber",customer_name AS "customerName",email,status,fulfillment_status AS "fulfillmentStatus",total_minor AS "totalMinor",currency,created_at AS "createdAt" FROM orders WHERE ${where} ORDER BY created_at DESC,id LIMIT $3 OFFSET $4`,
        [q, pattern, pageSize, (page - 1) * pageSize],
      ),
    ]);
    return {
      items: items.rows,
      total: Number(count.rows[0].total),
      page,
      pageSize,
    };
  });
}
export async function getAdminOrder(id: string) {
  inputUuid(id);
  return adminDatabase(async () => {
    const [order, items] = await Promise.all([
      query(
        `SELECT id,order_number AS "orderNumber",customer_name AS "customerName",email,phone,status,fulfillment_status AS "fulfillmentStatus",reservation_status AS "reservationStatus",payment_review_reason AS "paymentReviewReason",refunded_minor AS "refundedMinor",refund_pending_minor AS "refundPendingMinor",refund_approved_minor AS "refundApprovedMinor",payment_intent_id AS "paymentIntentId",payment_session_id AS "paymentSessionId",reconcile_attempts AS "reconcileAttempts",reconcile_after AS "reconcileAfter",reconcile_last_error AS "reconcileLastError",shipping_address AS "shippingAddress",gift_note AS "giftNote",subtotal_minor AS "subtotalMinor",shipping_minor AS "shippingMinor",tax_minor AS "taxMinor",prices_include_tax AS "pricesIncludeTax",tax_rate_bps AS "taxRateBps",total_minor AS "totalMinor",currency,created_at AS "createdAt",paid_at AS "paidAt",fulfilled_at AS "fulfilledAt" FROM orders WHERE id=$1`,
        [id],
      ),
      query(
        `SELECT oi.id,oi.product_name AS "productName",oi.variant_label AS "variantLabel",oi.sku,oi.quantity,oi.unit_price_minor AS "unitPriceMinor",oi.variant_attributes AS attributes,
          COALESCE((SELECT jsonb_agg(jsonb_build_object('variantId',c.variant_id,'productId',c.product_id,'sku',c.sku,
            'productName',c.product_name,'variantLabel',c.variant_label,'attributes',c.variant_attributes,'quantity',c.quantity_per_set) ORDER BY c.variant_id)
            FROM order_item_components c WHERE c.order_item_id=oi.id),'[]'::jsonb) AS components
          FROM order_items oi WHERE oi.order_id=$1 ORDER BY oi.id`,
        [id],
      ),
    ]);
    if (!order.rows[0]) throw new AdminError("NOT_FOUND", 404);
    return { ...order.rows[0], items: items.rows };
  });
}
export async function listAdminAudit({
  page,
  pageSize,
}: {
  page: number;
  pageSize: number;
}) {
  return adminDatabase(async () => {
    const [count, items] = await Promise.all([
      query("SELECT count(*)::int AS total FROM audit_log"),
      query(
        'SELECT id,actor,action,entity_type AS "entityType",entity_id AS "entityId",details,created_at AS "createdAt" FROM audit_log ORDER BY created_at DESC,id LIMIT $1 OFFSET $2',
        [pageSize, (page - 1) * pageSize],
      ),
    ]);
    return {
      items: items.rows,
      total: Number(count.rows[0].total),
      page,
      pageSize,
    };
  });
}
export async function getAdminSettings() {
  return adminDatabase(async () => {
    const [result, policiesPublished] = await Promise.all([
      query(
        "SELECT value,xmin::text AS revision FROM commerce_settings WHERE key='checkout'",
      ),
      hasPublishedSalesPolicies(),
    ]);
    const settings = result.rows[0]?.value
      ? parseCommerceSettings(result.rows[0].value)
      : null;
    return {
      commerce: settings,
      revision: result.rows[0]?.revision ?? null,
      readiness: {
        database: true,
        paymentCredentials:
          /^sk_(test|live)_[A-Za-z0-9]+$/.test(
            process.env.STRIPE_SECRET_KEY ?? "",
          ) &&
          /^whsec_[A-Za-z0-9]+$/.test(process.env.STRIPE_WEBHOOK_SECRET ?? ""),
        checkoutGate: process.env.COMMERCE_CHECKOUT_ENABLED === "true",
        checkoutAvailable: Boolean(
          getCommerceStatus().checkoutEnabled &&
          settings?.enabled &&
          settings.policiesApproved &&
          policiesPublished,
        ),
        policiesPublished,
        indexingGate: launchReady(),
        originConfigured: isPublicSiteOrigin(process.env.APP_URL ?? ""),
        imageStorage: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      },
    };
  });
}
export async function saveAdminSettings(
  value: unknown,
  database: AdminDatabase = adminDatabaseConnection,
) {
  const input = inputRecord(value, ["settings", "expectedRevision"]);
  if (
    input.expectedRevision !== null &&
    (typeof input.expectedRevision !== "string" ||
      !/^\d{1,20}$/.test(input.expectedRevision))
  )
    throw new AdminError("INVALID_INPUT", 400);
  const settings = parseCommerceSettings(input.settings);
  if (settings.enabled && !(await hasPublishedSalesPolicies()))
    throw new AdminError("POLICIES_REQUIRED", 409);
  return adminDatabase(
    () =>
      database.transaction(async (client) => {
        // Serialize first-time creation too, when there is no row to lock yet.
        await client.query("SELECT pg_advisory_xact_lock(684271602)");
        const current = await client.query(
          "SELECT xmin::text AS revision FROM commerce_settings WHERE key='checkout' FOR UPDATE",
        );
        if ((current.rows[0]?.revision ?? null) !== input.expectedRevision)
          throw new AdminError("STALE_RECORD", 409);
        await client.query(
          "INSERT INTO commerce_settings(key,value) VALUES('checkout',$1::jsonb) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()",
          [JSON.stringify(settings)],
        );
        await writeAudit(
          client,
          "checkout.settings_updated",
          "settings",
          "checkout",
          settings,
        );
        return { saved: true };
      }),
    database,
  );
}
