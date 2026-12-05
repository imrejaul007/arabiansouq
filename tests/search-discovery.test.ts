import test from "node:test";
import assert from "node:assert/strict";
import { researchListing, getResearchGuide } from "../src/lib/research-library";
import { localeNavigationHref } from "../src/lib/locale-navigation";
import { buyingTerms } from "../src/lib/buying-terms";
import { giftEditorialPaths } from "../src/lib/gift-guides";
import { giftBuyingPaths } from "../src/lib/content/gift-buying";
test("research pagination preserves language and distinct reviewed entries", () => {
  const a = researchListing({}),
    b = researchListing({ topic: "all", page: "2" });
  assert.ok(a && b);
  assert.equal(b.path, "/research?page=2");
  assert.ok(
    b.items.every(
      (g) => g.editorialStatus === "reviewed" && !a.items.includes(g),
    ),
  );
  assert.equal(
    localeNavigationHref("/en/research", "ar", "?page=2&tracking=x"),
    "/ar/research?page=2",
  );
  for (const page of ["0", "-1", "1.2", "999999", ["2", "1"]])
    assert.equal(researchListing({ page }), null);
  assert.equal(researchListing({ topic: "missing" }), null);
});
test("glossary anchors are unique and point to bilingual published guides", () => {
  assert.equal(new Set(buyingTerms.map((t) => t[0])).size, buyingTerms.length);
  for (const [, en, ar, e, a, path] of buyingTerms) {
    assert.ok(en && ar && e && a);
    if (path.startsWith("research/"))
      assert.equal(
        getResearchGuide(path.split("/")[1])?.editorialStatus,
        "reviewed",
      );
    else
      assert.ok(
        [...giftEditorialPaths, ...giftBuyingPaths].some(
          (p) => p === "/" + path,
        ),
        path,
      );
  }
});

import { buildStoreSitemap } from "../src/lib/sitemap-data";
test("only canonical research pagination is permitted in static sitemap paths", async () => {
  const base = "https://www.arabiansouq.online";
  const build = (path: string) =>
    buildStoreSitemap({
      base,
      enabled: true,
      includeEditorialWithoutProducts: true,
      staticPaths: [path],
      readPage: async () => ({
        products: [],
        pageInfo: { hasNextPage: false, endCursor: null },
      }),
    });
  const pages = await build("/research?page=2");
  assert.equal(
    pages[0].alternates?.languages?.en,
    base + "/en/research?page=2",
  );
  for (const path of [
    "/research?page=1",
    "/research?page=02",
    "/research?topic=oud",
    "/research?page=2&sort=x",
    "/shop?page=2",
  ])
    await assert.rejects(build(path), /Invalid sitemap/);
});
