import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient } from "../src/lib/db";
import {
  createStoreCatalog,
  parseCatalogQuery,
} from "../src/lib/store-catalog";
import { products as previewProducts } from "../src/lib/catalog";
import { CommerceError } from "../src/lib/commerce/errors";
const isCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;
const id = (value: number) =>
  "10000000-0000-4000-8000-" + String(value).padStart(12, "0");
const vid = (value: number) =>
  "20000000-0000-4000-8000-" + String(value).padStart(12, "0");

test("native catalogue executes bounded filters and stable pagination against PostgreSQL", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  await pg.exec(
    await readFile(
      new URL("../db/migrations/001_catalogue.sql", import.meta.url),
      "utf8",
    ),
  );
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const database: DatabaseClient = {
    query: async (sql, values = []) => {
      calls.push({ sql, values });
      const result = await pg.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  };
  const catalog = createStoreCatalog(database, () => true);
  for (const brand of ["test-house", "new-arabian-house", "hidden-house"])
    await pg.query(
      "INSERT INTO brands(id,name,wordmark,active) VALUES($1,$2::jsonb,'TEST',$3)",
      [
        brand,
        JSON.stringify({ en: brand, ar: "دار الاختبار" }),
        brand !== "hidden-house",
      ],
    );
  for (let index = 1; index <= 10; index++) {
    const name =
      index === 2
        ? "Piece 01"
        : index === 10
          ? "100% special"
          : "Piece " + String(index).padStart(2, "0");
    await pg.query(
      "INSERT INTO products(id,slug,name,description,brand_id,category,status,is_sample) VALUES($1,$2,$3::jsonb,$3::jsonb,$4,$5,$6,$7)",
      [
        id(index),
        "piece-" + index,
        JSON.stringify({ en: name, ar: "قطعة " + index }),
        index === 7
          ? "hidden-house"
          : index === 4
            ? "new-arabian-house"
            : "test-house",
        index === 4 ? "jewellery" : "fragrance",
        index === 8 ? "DRAFT" : index === 9 ? "ARCHIVED" : "ACTIVE",
        index === 6,
      ],
    );
    await pg.query(
      "INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand) VALUES($1,$2,$3,$4::jsonb,$5,$6)",
      [
        vid(index),
        id(index),
        "TEST-" + index,
        JSON.stringify({ en: "Option", ar: "خيار" }),
        index * 10000,
        index === 1 ? 0 : 5,
      ],
    );
  }
  await pg.query(
    "INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand) VALUES($1,$2,'TEST-SECOND',$3::jsonb,15000,3)",
    [
      vid(11),
      id(1),
      JSON.stringify({ en: "Second available option", ar: "خيار ثان متوفّر" }),
    ],
  );
  await t.test(
    "keyset paging stays unique across equal sort keys and descending prices",
    async () => {
      for (const sorting of [
        { sortKey: "TITLE" as const },
        { sortKey: "PRICE" as const, reverse: true },
      ]) {
        const seen: string[] = [];
        let after: string | undefined;
        do {
          const page = await catalog.getCatalogPage({
            locale: "en",
            first: 2,
            after,
            ...sorting,
          });
          assert.ok(page.products.length <= 2);
          seen.push(...page.products.map((p) => p.id));
          after = page.pageInfo.hasNextPage
            ? page.pageInfo.endCursor!
            : undefined;
        } while (after);
        assert.equal(new Set(seen).size, 7);
        assert.equal(seen.length, 7);
        assert.ok(
          !seen.includes(id(7)) &&
            !seen.includes(id(8)) &&
            !seen.includes(id(9)),
        );
      }
    },
  );
  await t.test(
    "filters include new brands and literal SQL wildcard searches",
    async () => {
      const brand = await catalog.getCatalogPage({
        locale: "ar",
        query:
          "brand:new-arabian-house AND category:jewellery AND price:>=400 AND price:<=400",
      });
      assert.deepEqual(
        brand.products.map((p) => p.slug),
        ["piece-4"],
      );
      assert.equal(brand.products[0].brandName?.en, "new-arabian-house");
      assert.deepEqual(
        (
          await catalog.getCatalogPage({ locale: "en", query: '"100%"' })
        ).products.map((p) => p.slug),
        ["piece-10"],
      );
      assert.equal(
        (await catalog.getCatalogPage({ locale: "en", query: "' OR 1=1 --" }))
          .products.length,
        0,
      );
      assert.ok(calls.every((call) => !call.sql.includes("' OR 1=1 --")));
    },
  );
  await t.test(
    "listings expose a bounded available representative while details include exact variants",
    async () => {
      const listing = await catalog.getCatalogPage({
        locale: "en",
        query: '"Piece 01"',
      });
      const first = listing.products.find((p) => p.id === id(1))!;
      assert.equal(first.variants.length, 1);
      assert.equal(first.variants[0].commerceVariantId, vid(11));
      assert.equal(first.variants[0].available, true);
      assert.equal(first.price, 100);
      assert.equal(first.priceVaries, true);
      assert.equal(
        listing.products.find((p) => p.id === id(2))?.priceVaries,
        false,
      );
      const detail = await catalog.getStoreProduct("piece-1", "ar");
      assert.equal(detail?.variants.length, 2);
      assert.equal(detail?.priceVaries, true);
      assert.ok(detail?.variants.every((v) => v.commerceVariantId));
      const sample = await catalog.getStoreProduct("piece-6", "en");
      assert.equal(sample?.sample, true);
      assert.equal(sample?.variants[0].available, false);
      assert.equal(await catalog.getStoreProduct("piece-8", "en"), null);
      await pg.query("UPDATE variants SET active=false WHERE product_id=$1", [
        id(5),
      ]);
      assert.equal(await catalog.getStoreProduct("piece-5", "en"), null);
    },
  );
  await t.test(
    "cursors cannot be reused for a different locale, filter or sort",
    async () => {
      const first = await catalog.getCatalogPage({ locale: "en", first: 1 });
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "ar",
          first: 1,
          after: first.pageInfo.endCursor!,
        }),
        isCode("INVALID_INPUT"),
      );
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "en",
          first: 1,
          query: "brand:new-arabian-house",
          after: first.pageInfo.endCursor!,
        }),
        isCode("INVALID_INPUT"),
      );
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "en",
          first: 1,
          sortKey: "PRICE",
          after: first.pageInfo.endCursor!,
        }),
        isCode("INVALID_INPUT"),
      );
    },
  );
});
test("preview pages remain bounded and never call a database", async () => {
  const catalog = createStoreCatalog(
    {
      query: async () => {
        throw new Error("Database must not be used");
      },
    },
    () => false,
    previewProducts,
  );
  const first = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    query: "category:fragrance",
  });
  assert.equal(first.products.length, 2);
  assert.ok(
    first.products.every((p) => p.sample && p.category === "fragrance"),
  );
  const second = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    query: "category:fragrance",
    after: first.pageInfo.endCursor!,
  });
  assert.ok(
    second.products.every(
      (p) => !first.products.some((prior) => prior.id === p.id),
    ),
  );
  for (const first of [0, 1.5, 51, Infinity])
    await assert.rejects(
      catalog.getCatalogPage({ locale: "en", first }),
      isCode("INVALID_INPUT"),
    );
  for (const after of [
    "wrong-cursor",
    "preview:-1",
    "preview:1.5",
    "preview:10001",
  ])
    await assert.rejects(
      catalog.getCatalogPage({ locale: "en", after }),
      isCode("INVALID_INPUT"),
    );
});
test("native query parser rejects unsupported operators and overlong input", () => {
  assert.deepEqual(
    parseCatalogQuery(
      "category:fragrance AND brand:new-house AND price:>=12.25",
    ),
    {
      terms: [],
      category: "fragrance",
      brand: "new-house",
      min: 1225,
      minExclusive: false,
    },
  );
  for (const value of [
    "vendor:unapproved",
    "category:unknown",
    "x".repeat(513),
    "price:>=not-a-price",
  ])
    assert.throws(() => parseCatalogQuery(value), isCode("INVALID_INPUT"));
});
test("configured database failures never replace inventory with sample products", async () => {
  const catalog = createStoreCatalog(
    {
      query: async () => {
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      },
    },
    () => true,
  );
  await assert.rejects(
    catalog.getCatalog("en"),
    isCode("PROVIDER_UNAVAILABLE"),
  );
  await assert.rejects(
    catalog.getStoreProduct("piece-1", "en"),
    isCode("PROVIDER_UNAVAILABLE"),
  );
});

test("malformed public product handles resolve as missing without querying the database", async () => {
  let calls = 0;
  const catalog = createStoreCatalog(
    {
      query: async () => {
        calls++;
        throw new Error("Invalid handles must not query the database");
      },
    },
    () => true,
  );
  for (const slug of [
    "../outside",
    "with space",
    "<script>",
    "x".repeat(201),
    "",
  ]) {
    assert.equal(await catalog.getStoreProduct(slug, "en"), null);
  }
  assert.equal(calls, 0);
});
