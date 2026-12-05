import assert from "node:assert/strict";
import test from "node:test";
import { readFile, readdir } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import type { DatabaseClient } from "../src/lib/db";
import {
  createStoreCatalog,
  parseCatalogQuery,
} from "../src/lib/store-catalog";
import { products as previewProducts } from "../src/lib/catalog";
import { CommerceError } from "../src/lib/commerce/errors";
import {
  readBrowsePage,
  readPublicBrowsePage,
} from "../src/lib/catalogue-page";
import { browseOptions } from "../src/lib/browse";
const isCode = (code: string) => (error: unknown) =>
  error instanceof CommerceError && error.code === code;
const id = (value: number) =>
  "10000000-0000-4000-8000-" + String(value).padStart(12, "0");
const vid = (value: number) =>
  "20000000-0000-4000-8000-" + String(value).padStart(12, "0");

test("native catalogue executes bounded filters and stable pagination against PostgreSQL", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  const migrationPath = new URL("../db/migrations/", import.meta.url);
  for (const name of (await readdir(migrationPath))
    .filter((name) => name.endsWith(".sql"))
    .sort())
    await pg.exec(await readFile(new URL(name, migrationPath), "utf8"));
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
        assert.equal(new Set(seen).size, 6);
        assert.equal(seen.length, 6);
        assert.ok(
          !seen.includes(id(6)) &&
            !seen.includes(id(7)) &&
            !seen.includes(id(8)) &&
            !seen.includes(id(9)),
        );
      }
    },
  );
  await t.test(
    "explicit sample previews remain unavailable and cannot enter gifting or available-only pages",
    async () => {
      await pg.query("UPDATE products SET gifting=$2::jsonb WHERE id=$1", [
        id(6),
        JSON.stringify({
          occasions: ["ramadan"],
          recipients: ["for-her"],
          productType: "attar",
          sizeRequired: false,
          giftPackagingIncluded: false,
        }),
      ]);
      const preview = await catalog.getCatalogPage({
        locale: "en",
        includeSamples: true,
        includeVariants: true,
      });
      assert.equal(preview.products.length, 7);
      const sample = preview.products.find((product) => product.id === id(6));
      assert.equal(sample?.sample, true);
      assert.ok(sample?.variants.every((variant) => !variant.available));
      assert.ok(
        (await catalog.getCatalogPage({ locale: "en" })).products.every(
          (product) => !product.sample,
        ),
      );
      for (const filters of [
        { availableOnly: true },
        { gifting: { occasion: "ramadan" as const } },
        { gifting: { recipient: "for-her" as const } },
        { gifting: { productType: "attar" as const } },
        { gifting: { sizeKnown: true } },
        { gifting: { sizeKnown: false } },
      ]) {
        const page = await catalog.getCatalogPage({
          locale: "en",
          includeSamples: true,
          ...filters,
        });
        assert.ok(page.products.every((product) => !product.sample));
      }
      const first = await catalog.getCatalogPage({
        locale: "en",
        first: 1,
        includeSamples: true,
      });
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "en",
          first: 1,
          after: first.pageInfo.endCursor!,
        }),
        isCode("INVALID_INPUT"),
      );
      const next = await catalog.getCatalogPage({
        locale: "en",
        first: 1,
        includeSamples: true,
        after: first.pageInfo.endCursor!,
      });
      assert.notEqual(next.products[0].id, first.products[0].id);
      await assert.rejects(
        catalog.getCatalogPage({
          locale: "en",
          includeSamples: "true" as unknown as boolean,
        }),
        isCode("INVALID_INPUT"),
      );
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
      assert.equal(first.price, 150);
      assert.deepEqual(first.priceRange, { min: 150, max: 150 });
      assert.equal(first.priceVaries, false);
      assert.equal(
        listing.products.find((p) => p.id === id(2))?.priceVaries,
        false,
      );
      assert.equal(first.variants[0].sku, "TEST-SECOND");
      const detail = await catalog.getStoreProduct("piece-1", "ar");
      assert.equal(detail?.variants.length, 2);
      assert.equal(detail?.priceVaries, false);
      assert.ok(detail?.variants.every((v) => v.commerceVariantId));
      assert.ok(detail?.variants.every((v) => v.sku));
      assert.equal(await catalog.getStoreProduct("INVALID", "en"), null);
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
    "price variation reflects genuinely available options",
    async () => {
      await pg.query("UPDATE variants SET stock_on_hand=2 WHERE id=$1", [
        vid(1),
      ]);
      try {
        const listing = await catalog.getCatalogPage({
          locale: "en",
          query: '"Piece 01"',
        });
        const product = listing.products.find((item) => item.id === id(1))!;
        assert.equal(product.price, 100);
        assert.equal(product.priceVaries, true);
        assert.deepEqual(product.priceRange, { min: 100, max: 150 });
        assert.equal(
          (await catalog.getStoreProduct("piece-1", "en"))?.priceVaries,
          true,
        );
      } finally {
        await pg.query("UPDATE variants SET stock_on_hand=0 WHERE id=$1", [
          vid(1),
        ]);
      }
    },
  );
  await t.test(
    "available-only selection skips a sold-out first item and budget filters use available options",
    async () => {
      await pg.query("UPDATE variants SET stock_on_hand=0 WHERE id=$1", [
        vid(10),
      ]);
      try {
        const all = await catalog.getCatalogPage({ locale: "en", first: 1 });
        assert.equal(all.products[0].id, id(10));
        assert.equal(all.products[0].variants[0].available, false);
        const available = await catalog.getCatalogPage({
          locale: "en",
          first: 1,
          availableOnly: true,
        });
        assert.notEqual(available.products[0].id, id(10));
        assert.equal(available.products[0].variants[0].available, true);
        await assert.rejects(
          catalog.getCatalogPage({
            locale: "en",
            availableOnly: true,
            after: all.pageInfo.endCursor!,
          }),
          isCode("INVALID_INPUT"),
        );
        const cheap = await catalog.getCatalogPage({
          locale: "en",
          query: '"Piece 01" AND price:<150',
        });
        assert.equal(cheap.products.length, 0);
        const matching = await catalog.getCatalogPage({
          locale: "en",
          query: '"Piece 01" AND price:>=150 AND price:<=150',
        });
        assert.deepEqual(
          matching.products.map((p) => p.id),
          [id(1)],
        );
      } finally {
        await pg.query("UPDATE variants SET stock_on_hand=5 WHERE id=$1", [
          vid(10),
        ]);
      }
    },
  );
  await t.test(
    "typed gift shopping lists only sellable matching variants at the requested AED boundaries",
    async () => {
      await pg.exec("BEGIN");
      try {
        // The same fashion category contains genuine abayas, a jalabiya and a sample.
        for (const index of [1, 2, 3, 4, 6, 10]) {
          await pg.query(
            "UPDATE products SET category='fashion', gifting=jsonb_set(gifting, '{productType}', to_jsonb($2::text)) WHERE id=$1",
            [id(index), index === 2 ? "jalabiya" : "abaya"],
          );
        }
        for (const [index, priceMinor, onHand, reserved] of [
          [1, 2500, 3, 0], // Cheap, available variant on the multivariant abaya.
          [11, 35000, 2, 0], // Its only sellable variant in the 250–500 band.
          [2, 34000, 3, 0], // Same category and budget, different product type.
          [3, 35000, 3, 3], // All units are reserved.
          [4, 34999, 2, 0], // One fil below the whole-AED ceiling.
          [6, 35000, 2, 0], // A sample with apparent stock.
          [10, 35000, 2, 0], // Another abaya exactly at the ceiling.
        ]) {
          await pg.query(
            "UPDATE variants SET price_minor=$2, stock_on_hand=$3, stock_reserved=$4 WHERE id=$1",
            [vid(index), priceMinor, onHand, reserved],
          );
        }
        await pg.query(
          `INSERT INTO variants(id,product_id,sku,label,price_minor,stock_on_hand) VALUES
           ($1,$2,'TEST-SOLD-OUT', $3::jsonb, 30000, 0),
           ($4,$5,'TEST-ABOVE-500', $3::jsonb, 50001, 2)`,
          [
            vid(12),
            id(1),
            JSON.stringify({ en: "Option", ar: "خيار" }),
            vid(13),
            id(10),
          ],
        );
        const browse = async (budget: string) =>
          (
            await readPublicBrowsePage(
              "en",
              browseOptions({ type: "abaya", budget, sort: "low" }),
              { indexable: async () => true, readPage: catalog.getCatalogPage },
            )
          ).result.products;

        const band = await browse("250to500");
        assert.deepEqual(
          band.map((p) => p.id),
          [id(4), id(1), id(10)],
        );
        const multi = band.find((p) => p.id === id(1))!;
        assert.equal(multi.price, 350);
        assert.deepEqual(multi.priceRange, { min: 350, max: 350 });
        assert.equal(multi.priceVaries, false);
        assert.deepEqual(
          multi.variants.map((v) => [
            v.commerceVariantId,
            v.price,
            v.available,
          ]),
          [[vid(11), 350, true]],
        );

        const untyped = await readPublicBrowsePage(
          "en",
          browseOptions({ budget: "250to500", sort: "low" }),
          { indexable: async () => true, readPage: catalog.getCatalogPage },
        );
        const sameGift = untyped.result.products.find((p) => p.id === id(1));
        assert.equal(sameGift?.variants[0].commerceVariantId, vid(11));
        assert.deepEqual(sameGift?.priceRange, { min: 350, max: 350 });

        const strict = await browse("under350");
        assert.deepEqual(
          strict.map((p) => [p.id, p.price]),
          [
            [id(1), 25],
            [id(4), 349.99],
          ],
        );
        assert.deepEqual(strict[0].priceRange, { min: 25, max: 25 });
        const inclusive = await browse("upto350");
        assert.deepEqual(
          inclusive.map((p) => [p.id, p.price]),
          [
            [id(1), 25],
            [id(4), 349.99],
            [id(10), 350],
          ],
        );
        assert.deepEqual(inclusive[0].priceRange, { min: 25, max: 350 });

        const above = await browse("over500");
        assert.deepEqual(
          above.map((p) => [p.id, p.price, p.variants[0].commerceVariantId]),
          [[id(10), 500.01, vid(13)]],
        );
      } finally {
        await pg.exec("ROLLBACK");
      }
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
      const recovered = await readBrowsePage(
        "ar",
        browseOptions({ after: first.pageInfo.endCursor! }),
        catalog.getCatalogPage,
      );
      assert.equal(recovered.resetCursor, true);
      assert.equal(recovered.options.after, undefined);
      assert.ok(recovered.result.products.length > 0);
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
    previewProducts.map((product) => ({
      ...product,
      variants: product.variants.map((variant) => ({
        ...variant,
        available: true,
      })),
    })),
  );
  assert.equal(
    (await catalog.getCatalogPage({ locale: "en" })).products.length,
    0,
  );
  const first = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    query: "category:fragrance",
    includeSamples: true,
  });
  assert.equal(first.products.length, 2);
  assert.ok(
    first.products.every((p) => p.sample && p.category === "fragrance"),
  );
  assert.ok(
    first.products.every((p) =>
      p.variants.every((variant) => !variant.available),
    ),
  );
  assert.ok(
    (
      await catalog.getStoreProduct(first.products[0].slug, "en")
    )?.variants.every((variant) => !variant.available),
  );
  const second = await catalog.getCatalogPage({
    locale: "en",
    first: 2,
    query: "category:fragrance",
    includeSamples: true,
    after: first.pageInfo.endCursor!,
  });
  assert.ok(
    second.products.every(
      (p) => !first.products.some((prior) => prior.id === p.id),
    ),
  );
  await assert.rejects(
    catalog.getCatalogPage({
      locale: "en",
      query: "category:fragrance",
      after: first.pageInfo.endCursor!,
    }),
    isCode("INVALID_INPUT"),
  );
  for (const filters of [
    { availableOnly: true },
    { gifting: { sizeKnown: false } },
  ])
    assert.equal(
      (
        await catalog.getCatalogPage({
          locale: "en",
          includeSamples: true,
          ...filters,
        })
      ).products.length,
      0,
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
