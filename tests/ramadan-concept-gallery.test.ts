import assert from "node:assert/strict";
import test from "node:test";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { createStoreCatalog } from "../src/lib/store-catalog";
import { CommerceError } from "../src/lib/commerce/errors";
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
