import assert from "node:assert/strict";
import test from "node:test";
import { randomUUID } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient } from "../src/lib/db";
import type { AdminDatabase } from "../src/lib/admin/database";
import { saveAdminProduct } from "../src/lib/admin/native";
import {
  parseProductInput,
  parseVariantAttributes,
  type ProductInput,
  type VariantInput,
} from "../src/lib/admin/validation";
import { AdminError } from "../src/lib/admin/errors";
import { createStoreCatalog } from "../src/lib/store-catalog";
import { hasIndexableProducts } from "../src/lib/site-indexing";
import { createOrderService } from "../src/lib/commerce/orders";
import { readQuote, signQuote } from "../src/lib/commerce/quote";
import { CommerceError } from "../src/lib/commerce/errors";
import type { CheckoutInput } from "../src/lib/commerce/types";
import {
  createPaymentAdapter,
  type PaymentOrder,
  type PaymentSession,
} from "../src/lib/commerce/payments";

const secret = "gift-stock-integration-only-0123456789abcdef";
const bilingual = (en: string) => ({ en, ar: `اختبار ${en}` });
const invalid = (error: unknown) =>
  error instanceof AdminError && error.code === "INVALID_INPUT";
const changed = (error: unknown) =>
  error instanceof CommerceError && error.code === "CART_CHANGED";

test("fixed gift sets share physical inventory and preserve exact order contents", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const migrations = new URL("../db/migrations/", import.meta.url);
  for (const file of (await readdir(migrations))
    .filter((file) => /^\d{3}_.*\.sql$/.test(file))
    .sort())
    await pg.exec(await readFile(new URL(file, migrations), "utf8"));
  const adapt = (source: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await source.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const database: AdminDatabase = {
    ...adapt(pg),
    isConfigured: () => true,
    transaction: (operation) => pg.transaction((tx) => operation(adapt(tx))),
  };
  await pg.query(
    "INSERT INTO brands(id,name,wordmark) VALUES('fixture-house',$1::jsonb,'FIXTURE')",
    [JSON.stringify(bilingual("Fixture house"))],
  );
  await pg.query(
    "INSERT INTO commerce_settings(key,value) VALUES('checkout',$1::jsonb)",
    [
      JSON.stringify({
        enabled: true,
        currency: "AED",
        taxRateBps: 0,
        taxShipping: false,
        shippingZones: [{ country: "AE", feeMinor: 0 }],
        policiesApproved: true,
      }),
    ],
  );
  const catalog = createStoreCatalog(database, () => true);
  const sessions = new Map<string, PaymentSession>();
  const service = createOrderService({
    database,
    transaction: database.transaction,
    ready: async () => true,
    secret: () => secret,
    appUrl: () => "https://arabiansouq.example",
    payment: {
      async create(order: PaymentOrder) {
        const session: PaymentSession = {
          id: `cs_test_${order.id.replaceAll("-", "")}`,
          url: `https://checkout.stripe.com/c/pay/${order.id}`,
          status: "open",
          payment_status: "unpaid",
          amount_total: order.quote.totalMinor,
          currency: "aed",
          client_reference_id: order.id,
          metadata: { order_id: order.id },
          payment_intent: null,
          livemode: false,
        };
        sessions.set(session.id, session);
        return structuredClone(session);
      },
      async get(id: string) {
        return structuredClone(sessions.get(id)!);
      },
      async expire(id: string) {
        const session = { ...sessions.get(id)!, status: "expired", url: null };
        sessions.set(id, session);
        return structuredClone(session);
      },
      async getRefundState() {
        throw new Error("No refund lookup expected");
      },
      async getRefundStateForIntent() {
        throw new Error("No refund lookup expected");
      },
    },
  });
  function definition(
    slug: string,
    overrides: Partial<VariantInput> = {},
    product: Partial<ProductInput> = {},
  ): ProductInput {
    return {
      slug,
      name: bilingual(slug),
      description: bilingual("Fixture only"),
      story: bilingual("Fixture only"),
      brandId: "fixture-house",
      category: "fragrance",
      status: "ACTIVE",
      image: "/images/fragrance.webp",
      gallery: [],
      specs: [],
      notes: [],
      badge: null,
      featured: false,
      isSample: false,
      variants: [
        {
          sku: slug.toUpperCase(),
          label: bilingual("Standard"),
          priceMinor: 1000,
          stockOnHand: 5,
          active: true,
          ...overrides,
        },
      ],
      ...product,
    };
  }
  async function create(
    slug: string,
    overrides: Partial<VariantInput> = {},
    product: Partial<ProductInput> = {},
  ) {
    const saved = await saveAdminProduct(
      definition(slug, overrides, product),
      database,
    );
    const variant = (
      await database.query(
        "SELECT id FROM variants WHERE product_id=$1 ORDER BY id",
        [saved.id],
      )
    ).rows[0];
    return { productId: saved.id, variantId: variant.id as string, slug };
  }
  async function editable(id: string): Promise<ProductInput> {
    const product = (
      await database.query(
        `SELECT id,xmin::text AS revision,slug,name,description,story,brand_id AS "brandId",category,status,image,gallery,specs,notes,badge,featured,is_sample AS "isSample",gifting FROM products WHERE id=$1`,
        [id],
      )
    ).rows[0];
    const variants = (
      await database.query(
        `SELECT id,xmin::text AS revision,sku,label,price_minor::int AS "priceMinor",stock_on_hand AS "stockOnHand",active,attributes,inventory_mode AS "inventoryMode",sold_individually AS "soldIndividually",
      COALESCE((SELECT jsonb_agg(jsonb_build_object('variantId',component_variant_id,'quantity',quantity) ORDER BY component_variant_id) FROM variant_components WHERE parent_variant_id=v.id),'[]'::jsonb) AS components FROM variants v WHERE product_id=$1 ORDER BY id`,
        [id],
      )
    ).rows;
    return parseProductInput({ ...product, variants });
  }
  async function composition(
    productId: string,
    components: { variantId: string; quantity: number }[],
  ) {
    const product = await editable(productId);
    product.variants[0].components = components;
    await saveAdminProduct(product, database);
  }
  async function stock(id: string) {
    return (
      await database.query(
        "SELECT stock_on_hand,stock_reserved FROM variants WHERE id=$1",
        [id],
      )
    ).rows[0];
  }
  async function quote(lines: CheckoutInput["lines"]) {
    return readQuote({ lines, country: "AE", locale: "en" }, database);
  }
  async function request(
    lines: CheckoutInput["lines"],
  ): Promise<CheckoutInput> {
    return {
      lines,
      locale: "en",
      idempotencyKey: randomUUID(),
      quoteToken: signQuote(await quote(lines), secret),
      customer: { name: "Fixture buyer", email: "fixture@example.invalid" },
      shippingAddress: {
        line1: "Fixture only",
        city: "Fixture",
        country: "AE",
      },
    };
  }
  async function reset() {
    await pg.exec(
      "TRUNCATE products,variants,orders,order_items,payment_events,audit_log RESTART IDENTITY CASCADE",
    );
    sessions.clear();
  }
  const metadata = {
    occasions: ["ramadan"] as ("ramadan" | "eid")[],
    recipients: ["for-her"] as const,
    productType: "gift-set" as const,
    sizeRequired: false,
    giftPackagingIncluded: true,
  };
  async function fixture() {
    await reset();
    const perfume = await create("perfume", {
      stockOnHand: 5,
      attributes: { volumeMl: 12 },
    });
    const box = await create("box", {
      priceMinor: 0,
      stockOnHand: 2,
      soldIndividually: false,
    });
    const other = await create("other", {
      stockOnHand: 9,
      attributes: { weightG: 1.15 },
    });
    const gift = await create(
      "gift",
      {
        priceMinor: 8000,
        stockOnHand: 0,
        inventoryMode: "components",
        components: [
          { sku: "PERFUME", quantity: 2 },
          { sku: "BOX", quantity: 1 },
        ],
      },
      {
        category: "gifts",
        gifting: { ...metadata, recipients: [...metadata.recipients] },
      },
    );
    return { perfume, box, other, gift };
  }

  await t.test(
    "owner persistence validates truthful dimensions and rejects nested, duplicate, cyclic, or missing components",
    async () => {
      const { gift, perfume, box } = await fixture();
      const saved = await editable(gift.productId);
      assert.deepEqual(saved.gifting, { ...metadata, recipients: ["for-her"] });
      assert.equal(
        (await editable(perfume.productId)).variants[0].attributes?.volumeMl,
        12,
      );
      assert.equal(parseVariantAttributes({ weightG: 1.15 }).weightG, 1.15);
      for (const attributes of [
        { size: "" },
        { material: { en: "Gold", ar: "" } },
        { volumeMl: -1 },
        { lengthCm: 1.001 },
        { unknown: "x" },
      ])
        assert.throws(() => parseVariantAttributes(attributes), invalid);
      const attempts = [
        [{ sku: "MISSING", quantity: 1 }],
        [{ variantId: gift.variantId, quantity: 1 }],
        [
          { variantId: perfume.variantId, quantity: 1 },
          { sku: "PERFUME", quantity: 1 },
        ],
      ];
      for (const components of attempts) {
        const input = await editable(gift.productId);
        input.variants[0].components = components;
        await assert.rejects(saveAdminProduct(input, database), invalid);
      }
      await assert.rejects(
        saveAdminProduct(
          definition("nested", {
            stockOnHand: 0,
            inventoryMode: "components",
            components: [{ variantId: gift.variantId, quantity: 1 }],
          }),
          database,
        ),
        invalid,
      );
      const referenced = await editable(perfume.productId);
      referenced.variants[0] = {
        ...referenced.variants[0],
        stockOnHand: 0,
        inventoryMode: "components",
        components: [{ variantId: box.variantId, quantity: 1 }],
      };
      await assert.rejects(saveAdminProduct(referenced, database), invalid);
      assert.equal(
        (await editable(gift.productId)).variants[0].components?.length,
        2,
      );
      await assert.rejects(
        saveAdminProduct(definition("free", { priceMinor: 0 }), database),
        invalid,
      );
      await assert.rejects(
        quote([{ variantId: box.variantId, quantity: 1 }]),
        changed,
      );
    },
  );

  await t.test(
    "catalogue discovery and budget filters use complete component availability and typed metadata",
    async () => {
      const { gift, box, perfume } = await fixture();
      const product = await editable(gift.productId);
      product.variants.push({
        sku: "GIFT-LARGE",
        label: bilingual("Large"),
        priceMinor: 16000,
        stockOnHand: 0,
        active: true,
        inventoryMode: "components",
        components: [{ variantId: box.variantId, quantity: 3 }],
        attributes: { size: "L", lengthCm: 140 },
      });
      await saveAdminProduct(product, database);
      const page = await catalog.getCatalogPage({
        locale: "en",
        availableOnly: true,
        includeVariants: true,
        gifting: {
          occasion: "ramadan",
          recipient: "for-her",
          productType: "gift-set",
          sizeKnown: false,
        },
        query: "price:<=80",
      });
      assert.deepEqual(
        page.products.map((p) => p.id),
        [gift.productId],
      );
      assert.equal(page.products[0].variants.length, 2);
      assert.equal(
        page.products[0].variants.filter((v) => v.available).length,
        1,
      );
      assert.deepEqual(page.products[0].priceRange, { min: 80, max: 80 });
      assert.ok(
        page.products[0].variants.find((v) => v.sku === "GIFT-LARGE")
          ?.attributes?.lengthCm === 140,
      );
      assert.equal(
        page.products[0].variants.find((v) => v.sku === "GIFT")?.components
          ?.length,
        2,
      );
      assert.equal(await catalog.getStoreProduct("box", "en"), null);
      const individual = await catalog.getCatalogPage({
        locale: "en",
        first: 1,
        availableOnly: true,
        includeVariants: true,
        excludeGiftSets: true,
      });
      assert.notEqual(individual.products[0].id, gift.productId);
      assert.ok(
        individual.products[0].variants.every(
          (variant) => variant.inventoryMode === "standalone",
        ),
      );
      assert.equal(
        (
          await catalog.getCatalogPage({
            locale: "en",
            gifting: { recipient: "parents" },
          })
        ).products.length,
        0,
      );
      await database.query(
        "UPDATE products SET gifting=jsonb_set(gifting,'{sizeRequired}','true'::jsonb) WHERE id=$1",
        [perfume.productId],
      );
      assert.equal(
        (
          await catalog.getCatalogPage({
            locale: "en",
            availableOnly: true,
            gifting: { occasion: "ramadan", sizeKnown: false },
          })
        ).products.length,
        0,
      );
      assert.equal(
        (await catalog.getStoreProduct("gift", "en"))?.gifting?.sizeRequired,
        true,
      );
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "en",
          after: page.pageInfo.endCursor!,
          gifting: { occasion: "eid" },
        }),
        changedCursor,
      );
      await database.query("UPDATE variants SET stock_on_hand=0 WHERE id=$1", [
        box.variantId,
      ]);
      assert.equal(
        (
          await catalog.getCatalogPage({
            locale: "en",
            availableOnly: true,
            gifting: { occasion: "ramadan" },
          })
        ).products.length,
        0,
      );
      assert.equal(
        (await catalog.getStoreProduct("gift", "en"))?.variants.some(
          (v) => v.available,
        ),
        false,
      );
    },
  );

  await t.test(
    "one quote aggregates direct sales and multiple sets sharing the same SKU",
    async () => {
      const { gift, perfume } = await fixture();
      const otherGift = await create("second-gift", {
        stockOnHand: 0,
        priceMinor: 9000,
        inventoryMode: "components",
        components: [{ variantId: perfume.variantId, quantity: 3 }],
      });
      assert.equal(
        (
          await quote([
            { variantId: gift.variantId, quantity: 1 },
            { variantId: perfume.variantId, quantity: 3 },
          ])
        ).subtotalMinor,
        11000,
      );
      await assert.rejects(
        quote([
          { variantId: gift.variantId, quantity: 2 },
          { variantId: perfume.variantId, quantity: 2 },
        ]),
        changed,
      );
      await assert.rejects(
        quote([
          { variantId: gift.variantId, quantity: 2 },
          { variantId: otherGift.variantId, quantity: 1 },
        ]),
        changed,
      );
      await database.query("UPDATE variants SET active=false WHERE id=$1", [
        perfume.variantId,
      ]);
      await assert.rejects(
        quote([{ variantId: gift.variantId, quantity: 1 }]),
        changed,
      );
    },
  );

  await t.test(
    "an internal priced SKU cannot make an empty public store indexable",
    async () => {
      await reset();
      await create("internal", {
        soldIndividually: false,
        priceMinor: 1500,
        stockOnHand: 4,
      });
      assert.equal(await hasIndexableProducts(database), false);
      assert.equal(
        (await catalog.getCatalogPage({ locale: "en" })).products.length,
        0,
      );
      await create("public", { stockOnHand: 0 });
      assert.equal(await hasIndexableProducts(database), true);
    },
  );

  await t.test(
    "a changed composition or dimension invalidates an old quote before stock is held",
    async () => {
      const { gift, perfume, box } = await fixture();
      const stale = await request([{ variantId: gift.variantId, quantity: 1 }]);
      await composition(gift.productId, [
        { variantId: perfume.variantId, quantity: 1 },
        { variantId: box.variantId, quantity: 1 },
      ]);
      await assert.rejects(service.createCheckout(stale), changed);
      const dimensionQuote = await request([
        { variantId: gift.variantId, quantity: 1 },
      ]);
      const component = await editable(perfume.productId);
      component.variants[0].attributes = { volumeMl: 6 };
      await saveAdminProduct(component, database);
      await assert.rejects(service.createCheckout(dimensionQuote), changed);
      const labelQuote = await request([
        { variantId: gift.variantId, quantity: 1 },
      ]);
      const labelChange = await editable(perfume.productId);
      labelChange.variants[0].label = bilingual("Different exact option");
      await saveAdminProduct(labelChange, database);
      await assert.rejects(service.createCheckout(labelQuote), changed);
      assert.equal(
        (await database.query("SELECT count(*)::int AS total FROM orders"))
          .rows[0].total,
        0,
      );
      assert.deepEqual(await stock(perfume.variantId), {
        stock_on_hand: 5,
        stock_reserved: 0,
      });
    },
  );

  await t.test(
    "reservations aggregate once and cancellation releases the historical composition after an owner edit",
    async () => {
      const { gift, perfume, box, other } = await fixture();
      const input = await request([
        { variantId: gift.variantId, quantity: 1 },
        { variantId: perfume.variantId, quantity: 1 },
      ]);
      const checkout = await service.createCheckout(input);
      assert.equal(
        (await service.createCheckout(input)).orderId,
        checkout.orderId,
      );
      assert.deepEqual(await stock(perfume.variantId), {
        stock_on_hand: 5,
        stock_reserved: 3,
      });
      assert.deepEqual(await stock(box.variantId), {
        stock_on_hand: 2,
        stock_reserved: 1,
      });
      assert.deepEqual(await stock(gift.variantId), {
        stock_on_hand: 0,
        stock_reserved: 0,
      });
      const inventory = (
        await database.query(
          "SELECT variant_id,quantity FROM order_inventory WHERE order_id=$1 ORDER BY variant_id",
          [checkout.orderId],
        )
      ).rows;
      assert.equal(
        inventory.find((row) => row.variant_id === perfume.variantId)?.quantity,
        3,
      );
      await composition(gift.productId, [
        { variantId: other.variantId, quantity: 4 },
        { variantId: box.variantId, quantity: 1 },
      ]);
      const publicOrder = await service.getPublicOrder(
        checkout.orderId,
        checkout.accessToken,
      );
      const snapshot = publicOrder.lines.find(
        (line) => line.variantId === gift.variantId,
      )!;
      assert.equal(
        snapshot.components?.find((c) => c.variantId === perfume.variantId)
          ?.quantity,
        2,
      );
      assert.equal(
        snapshot.components?.find((c) => c.variantId === perfume.variantId)
          ?.attributes?.volumeMl,
        12,
      );
      assert.ok(
        !snapshot.components?.some((c) => c.variantId === other.variantId),
      );
      await service.cancelOrder(checkout.orderId);
      await assert.rejects(
        service.cancelOrder(checkout.orderId),
        (error: unknown) =>
          error instanceof CommerceError && error.code === "INVALID_TRANSITION",
      );
      assert.deepEqual(await stock(perfume.variantId), {
        stock_on_hand: 5,
        stock_reserved: 0,
      });
      assert.deepEqual(await stock(box.variantId), {
        stock_on_hand: 2,
        stock_reserved: 0,
      });
      assert.deepEqual(await stock(other.variantId), {
        stock_on_hand: 9,
        stock_reserved: 0,
      });
    },
  );

  await t.test(
    "competing stale quotes cannot oversell shared components and a verified payment consumes snapshots once",
    async () => {
      const { gift, perfume, box, other } = await fixture();
      const first = await request([{ variantId: gift.variantId, quantity: 2 }]);
      const competing = await request([
        { variantId: perfume.variantId, quantity: 2 },
      ]);
      const checkout = await service.createCheckout(first);
      await assert.rejects(service.createCheckout(competing), changed);
      await composition(gift.productId, [
        { variantId: other.variantId, quantity: 1 },
      ]);
      const session = [...sessions.values()].find(
        (value) => value.metadata.order_id === checkout.orderId,
      )!;
      const paid = {
        ...session,
        status: "complete",
        payment_status: "paid",
        payment_intent: "pi_giftfixture",
        url: null,
      };
      sessions.set(session.id, paid);
      const event = {
        id: "evt_giftfixture",
        type: "checkout.session.completed",
        livemode: false,
        data: { object: paid },
      };
      await service.processPaymentEvent(event, false);
      await service.processPaymentEvent(event, false);
      assert.deepEqual(await stock(perfume.variantId), {
        stock_on_hand: 1,
        stock_reserved: 0,
      });
      assert.deepEqual(await stock(box.variantId), {
        stock_on_hand: 0,
        stock_reserved: 0,
      });
      assert.deepEqual(await stock(other.variantId), {
        stock_on_hand: 9,
        stock_reserved: 0,
      });
      assert.equal(
        (await service.getPublicOrder(checkout.orderId, checkout.accessToken))
          .status,
        "paid",
      );
    },
  );
});

function changedCursor(error: unknown) {
  return error instanceof CommerceError && error.code === "INVALID_INPUT";
}

test("the gift migration backfills existing held inventory without changing physical stock", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const migrations = new URL("../db/migrations/", import.meta.url);
  for (const file of (await readdir(migrations))
    .filter((file) => /^00[1-5]_.*\.sql$/.test(file))
    .sort())
    await pg.exec(await readFile(new URL(file, migrations), "utf8"));
  const productId = randomUUID(),
    variantId = randomUUID(),
    orderId = randomUUID();
  await pg.query(
    "INSERT INTO brands(id,name,wordmark) VALUES('legacy-house',$1::jsonb,'TEST')",
    [JSON.stringify(bilingual("Legacy"))],
  );
  await pg.query(
    "INSERT INTO products(id,slug,name,brand_id,category,status,is_sample) VALUES($1,'legacy',$2::jsonb,'legacy-house','fragrance','ACTIVE',false)",
    [productId, JSON.stringify(bilingual("Legacy"))],
  );
  await pg.query(
    "INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand,stock_reserved) VALUES($1,$2,'LEGACY',$3::jsonb,1000,5,2)",
    [variantId, productId, JSON.stringify(bilingual("Legacy"))],
  );
  await pg.query(
    `INSERT INTO orders(id,email,customer_name,locale,currency,subtotal_minor,shipping_minor,tax_minor,total_minor,shipping_address,idempotency_key,request_fingerprint,access_token_hash,reserved_until,payment_session_id)
    VALUES($1,'fixture@example.invalid','Fixture','en','AED',2000,0,0,2000,'{}',gen_random_uuid(),'fixture','fixture',now()+interval '1 hour','cs_test_legacy')`,
    [orderId],
  );
  await pg.query(
    "INSERT INTO order_items(id,order_id,product_id,variant_id,product_name,variant_label,sku,unit_price_minor,quantity) VALUES(gen_random_uuid(),$1,$2,$3,$4::jsonb,$4::jsonb,'LEGACY',1000,2)",
    [orderId, productId, variantId, JSON.stringify(bilingual("Legacy"))],
  );
  await pg.exec(
    await readFile(new URL("006_gift_sets.sql", migrations), "utf8"),
  );
  await pg.exec(
    await readFile(new URL("007_tax_price_mode.sql", migrations), "utf8"),
  );
  assert.deepEqual(
    (await pg.query("SELECT prices_include_tax,tax_rate_bps FROM orders")).rows,
    [{ prices_include_tax: false, tax_rate_bps: null }],
  );
  assert.deepEqual(
    (await pg.query("SELECT order_id,variant_id,quantity FROM order_inventory"))
      .rows,
    [{ order_id: orderId, variant_id: variantId, quantity: 2 }],
  );
  assert.deepEqual(
    (await pg.query("SELECT stock_on_hand,stock_reserved FROM variants")).rows,
    [{ stock_on_hand: 5, stock_reserved: 2 }],
  );
  const adapt = (source: Pick<PGlite, "query">): DatabaseClient => ({
    query: async (sql, values = []) => {
      const result = await source.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  });
  const service = createOrderService({
    database: adapt(pg),
    transaction: (operation) => pg.transaction((tx) => operation(adapt(tx))),
    payment: {
      ...createPaymentAdapter({}),
      async expire() {
        return {
          id: "cs_test_legacy",
          url: null,
          status: "expired",
          payment_status: "unpaid",
          amount_total: 2000,
          currency: "aed",
          client_reference_id: orderId,
          metadata: { order_id: orderId },
          payment_intent: null,
          livemode: false,
        };
      },
    },
  });
  await service.cancelOrder(orderId);
  assert.deepEqual(
    (await pg.query("SELECT stock_on_hand,stock_reserved FROM variants")).rows,
    [{ stock_on_hand: 5, stock_reserved: 0 }],
  );
});
