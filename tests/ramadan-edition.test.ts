import test from "node:test";
import assert from "node:assert/strict";
import { articles, bySlug } from "../src/lib/content/ramadan-articles";
import manifest from "../content/ramadan-2027/manifest.json";
import { requestPolicies } from "../src/lib/request-policies";
import {
  salesPolicySlugs,
  hasPublishedSalesPolicies,
} from "../src/lib/content-store";
test("the complete Ramadan edition has distinct bilingual examples and valid links", () => {
  assert.equal(articles.length, 105);
  assert.deepEqual(
    articles.map((a) => a.slug),
    manifest.articles.map((m) => m.slug),
  );
  for (const l of ["en", "ar"] as const) {
    for (const k of ["title", "example", "check"] as const)
      assert.equal(new Set(articles.map((a) => a[k][l])).size, 105);
    for (const a of articles) {
      assert.ok(a.path.endsWith("/" + a.chapter.slug + "/" + a.slug));
      assert.ok(
        a.related.length === 2 &&
          a.related.every((s) => s !== a.slug && bySlug.has(s)),
        a.slug,
      );
      assert.ok(a.example[l].length > 40 && a.check[l].length > 15, a.slug);
      if (l === "ar") assert.match(a.example.ar, /\p{Script=Arabic}/u);
    }
  }
});
test("all request policies have bilingual copy without granting commercial approval", async () => {
  for (const slug of salesPolicySlugs)
    for (const l of ["en", "ar"] as const)
      assert.ok(requestPolicies[slug]!.body[l].length > 220);
  assert.equal(await hasPublishedSalesPolicies(), false);
});
