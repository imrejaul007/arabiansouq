import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { createBrandStore } from "../src/lib/brands";
import type { DatabaseClient } from "../src/lib/db";

test("every active house remains discoverable and directly addressable beyond the old 100-brand limit", async (t) => {
  const pg = new PGlite();
  t.after(() => pg.close());
  await pg.exec(
    await readFile(
      new URL("../db/migrations/001_catalogue.sql", import.meta.url),
      "utf8",
    ),
  );
  await pg.exec(`INSERT INTO brands(id,name,wordmark)
    SELECT 'house-'||n,jsonb_build_object('en','House '||n,'ar','دار '||n),'HOUSE'
    FROM generate_series(1,105) n`);
  await pg.exec("UPDATE brands SET active=false WHERE id='house-2'");
  let calls = 0;
  const database: DatabaseClient = {
    query: async (sql, values = []) => {
      calls++;
      const result = await pg.query(sql, values);
      return {
        ...result,
        rowCount: result.affectedRows ?? result.rows.length,
      } as never;
    },
  };
  const store = createBrandStore(database, () => true);
  assert.equal((await store.getStoreBrands()).length, 104);
  assert.equal((await store.getStoreBrand("house-105"))?.name.en, "House 105");
  assert.equal(await store.getStoreBrand("house-2"), undefined);
  assert.equal(await store.getStoreBrand("missing-house"), undefined);
  const prior = calls;
  for (const id of ["../bad", "bad' OR 1=1", "x".repeat(101)]) {
    assert.equal(await store.getStoreBrand(id), undefined);
  }
  assert.equal(calls, prior);
});
