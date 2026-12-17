import assert from "node:assert/strict";
import test from "node:test";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { createStoreCatalog } from "../src/lib/store-catalog";
import { CommerceError } from "../src/lib/commerce/errors";
import { products } from "../src/lib/catalog";
import { giftConceptGroup } from "../src/lib/ramadan-concept-groups";

test("Ramadan preview gallery excludes genuine offers and non-campaign samples", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  const migrationPath = new URL("../db/migrations/", import.meta.url);
  for (const filename of (await readdir(migrationPath))
    .filter((name) => name.endsWith(".sql"))
    .sort())
    await db.exec(await readFile(new URL(filename, migrationPath), "utf8"));

  await db.query(
    "INSERT INTO brands(id,name,wordmark) VALUES('arabian-souq',$1::jsonb,'ARABIAN SOUQ')",
    [JSON.stringify({ en: "Arabian SouQ", ar: "السوق العربي" })],
  );
  const sampleGifting = JSON.stringify({
    occasions: ["ramadan", "eid"],
    recipients: ["for-her"],
    productType: "gift-set",
    sizeRequired: false,
    giftPackagingIncluded: false,
  });
  const candidates = [
    {
      slug: "ramadan-abaya-and-attar-gift-set",
      sku: "CONCEPT-RAM27-06",
      isSample: true,
      status: "ACTIVE",
    },
    {
      slug: "ramadan-jewellery-and-attar-gift-set",
      sku: "REAL-RAMADAN-01",
      isSample: false,
      status: "ACTIVE",
    },
    {
      slug: "ramadan-four-oud-woods-gift-set",
      sku: "CONCEPT-RAM27-03",
      isSample: true,
      status: "DRAFT",
    },
    {
      slug: "existing-catalogue-sample",
      sku: "LEGACY-PREVIEW-01",
      isSample: true,
      status: "ACTIVE",
    },
    {
      slug: "concept-ramadan-four-oud-wood-selection",
      sku: "CONCEPT-RAM27-04",
      isSample: true,
      status: "ACTIVE",
    },
  ];
  for (const item of candidates) {
    const record = await db.query<{ id: string }>(
      "INSERT INTO products(slug,name,description,brand_id,category,status,is_sample,gifting) VALUES($1,$2::jsonb,$3::jsonb,'arabian-souq','gifts',$4,$5,$6::jsonb) RETURNING id",
      [
        item.slug,
        JSON.stringify({ en: item.slug, ar: "مجموعة هدايا" }),
        JSON.stringify({ en: "Gift concept", ar: "تصوّر هدية" }),
        item.status,
        item.isSample,
        sampleGifting,
      ],
    );
    await db.query(
      "INSERT INTO variants(product_id,sku,label,price_minor,stock_on_hand) VALUES($1,$2,$3::jsonb,15000,5)",
      [
        record.rows[0].id,
        item.sku,
        JSON.stringify({ en: "Option", ar: "خيار" }),
      ],
    );
  }
  // A compact card can select a different, less expensive active option.
  await db.query(
    `INSERT INTO variants(product_id,sku,label,price_minor,stock_on_hand)
     SELECT id,'OTHER-PREVIEW-OPTION',$1::jsonb,10000,5 FROM products WHERE slug=$2`,
    [
      JSON.stringify({ en: "Another option", ar: "خيار آخر" }),
      candidates[0].slug,
    ],
  );
  const catalog = createStoreCatalog(
    { query: (sql, params) => db.query(sql, params) as never },
    () => true,
  );
  const found = await catalog.getRamadanConceptPreviews("en");
  assert.deepEqual(
    found.map((item) => item.slug),
    ["ramadan-abaya-and-attar-gift-set"],
  );
  assert.equal(found[0].sample, true);
  assert.ok(found[0].variants.every((variant) => !variant.available));
  const design = await catalog.getStoreProduct(candidates[0].slug, "en");
  assert.ok(design);
  assert.equal(design.variants.length, 2);
  for (const item of [found[0], design]) {
    assert.equal(item.price, 0);
    assert.deepEqual(item.priceRange, { min: 0, max: 0 });
    assert.equal(item.priceVaries, false);
    assert.ok(
      item.variants.every(
        (variant) => variant.price === 0 && !variant.available,
      ),
    );
  }
  for (const slug of [
    "existing-catalogue-sample",
    "ramadan-jewellery-and-attar-gift-set",
  ]) {
    assert.equal((await catalog.getStoreProduct(slug, "en"))?.price, 150);
  }
  const first = await catalog.getCatalogPage({
    locale: "en",
    includeSamples: true,
    sortKey: "PRICE",
    first: 1,
  });
  assert.equal(first.products[0].price, 0);
  assert.equal(
    JSON.parse(Buffer.from(first.pageInfo.endCursor!, "base64url").toString())
      .key,
    "0",
  );
  for (const query of ["price:>=0", "price:<=200"]) {
    const budget = await catalog.getCatalogPage({
      locale: "en",
      includeSamples: true,
      query,
    });
    assert.ok(
      budget.products.some((item) => item.slug === "existing-catalogue-sample"),
    );
    assert.ok(budget.products.every((item) => item.slug !== design.slug));
  }
  // Private records keep their positive planning amounts for the owner's review.
  assert.deepEqual(
    (
      await db.query(
        "SELECT price_minor::int AS price FROM variants WHERE product_id=$1 ORDER BY price_minor",
        [design.id],
      )
    ).rows,
    [{ price: 10000 }, { price: 15000 }],
  );
  assert.equal(
    (await catalog.getRamadanConceptPreviews("ar"))[0].name.ar,
    "مجموعة هدايا",
  );
  assert.deepEqual(
    await createStoreCatalog(undefined, () => false).getRamadanConceptPreviews(
      "en",
    ),
    [],
  );
  await db.query("UPDATE products SET enquiry_listing=true WHERE id=$1", [
    design.id,
  ]);
  const released = await catalog.getStoreProduct(design.slug, "ar");
  assert.equal(released?.enquiryListing, true);
  assert.deepEqual(released?.priceRange, { min: 100, max: 150 });
  assert.ok(released?.variants.every((v) => !v.available));
  const browse = await catalog.getCatalogPage({
    locale: "en",
    includeEnquiries: true,
    query: "price:<125",
  });
  assert.deepEqual(
    browse.products.map((p) => p.slug),
    [design.slug],
  );
  assert.equal(browse.products[0].price, 100);
  assert.equal((await catalog.getRamadanConceptPreviews("ar"))[0].price, 100);
  for (const options of [{}, { includeEnquiries: true, availableOnly: true }]) {
    const page = await catalog.getCatalogPage({ locale: "en", ...options });
    assert.ok(page.products.every((p) => !p.sample));
  }
  await assert.rejects(
    catalog.getRamadanConceptPreviews("xx" as "en"),
    (e: unknown) => e instanceof CommerceError && e.code === "INVALID_INPUT",
  );
  assert.equal(
    giftConceptGroup("ramadan-abaya-tasbih-attar-gift-set"),
    "fashion",
  );
  assert.equal(
    giftConceptGroup("ramadan-jewellery-and-attar-gift-set"),
    "jewellery",
  );
  assert.equal(
    giftConceptGroup("ramadan-ramadan-family-deluxe-gift-set"),
    "family",
  );
  assert.equal(
    giftConceptGroup("ramadan-tasbih-and-dehnal-oud-gift-set"),
    "oud",
  );
});

test("a database-free preview with a planning SKU omits amounts; existing preview and retail prices remain readable", async () => {
  const fixture = products[0];
  const variant = {
    ...fixture.variants[0],
    price: 375,
    sku: "CONCEPT-RAM27-06",
  };
  const sample = {
    ...fixture,
    slug: "ramadan-abaya-and-attar-gift-set",
    sample: true,
    price: 375,
    variants: [variant],
  };
  const legacy = {
    ...fixture,
    slug: "legacy-preview",
    sample: true,
    price: 175,
    variants: [{ ...variant, sku: "LEGACY-PREVIEW", price: 175 }],
  };
  const retail = { ...sample, slug: "approved-retail", sample: false };
  const catalog = createStoreCatalog(undefined, () => false, [
    sample,
    legacy,
    retail,
  ]);
  const resolved = await catalog.getStoreProduct(sample.slug, "en");
  assert.equal(resolved?.price, 0);
  assert.deepEqual(resolved?.priceRange, { min: 0, max: 0 });
  assert.equal(resolved?.variants[0].price, 0);
  assert.equal((await catalog.getStoreProduct(legacy.slug, "en"))?.price, 175);
  assert.equal((await catalog.getStoreProduct(retail.slug, "en"))?.price, 375);
  const all = await catalog.getCatalogPage({
    locale: "en",
    includeSamples: true,
    sortKey: "PRICE",
  });
  assert.deepEqual(
    all.products.map((p) => p.price),
    [0, 175, 375],
  );
  const budget = await catalog.getCatalogPage({
    locale: "en",
    includeSamples: true,
    query: "price:>=0",
  });
  assert.ok(budget.products.every((p) => p.slug !== sample.slug));
  assert.equal(sample.price, 375);
});
