import assert from "node:assert/strict";
import test from "node:test";
import { crawlDepths, pageLinks } from "./search-links.mjs";
const origin = "https://example.org";
test("only follow local visible anchor targets in the same language", () => {
  assert.deepEqual(
    [
      ...pageLinks(
        origin + "/ar/shop",
        `
    <a href="oud#oil">دهن العود</a><a href="/ar/oud">عود</a>
    <a href="/en/oil">English</a><a href="//example.net/ar/shop">Other</a>
    <script>"<a href='/ar/script'>"</script><!-- <a href="/ar/comment"> -->
    <a data-href="/ar/data"></a><a href='/ar/skip' rel='external nofollow'>skip</a>
    <a href='/ar/shop?page=2&amp;size=3'>التالي</a>`,
      ),
    ],
    [origin + "/ar/oud", origin + "/ar/shop?page=2&size=3"],
  );
});
test("disconnected cycles and links through unlisted pages do not count", () => {
  const graph = new Map(
    [
      ["/en", ["/en/shop", "/en/missing"]],
      ["/en/shop", ["/en/item", "/en"]],
      ["/en/item", ["/en/shop"]],
      ["/ar", []],
      ["/ar/a", ["/ar/b"]],
      ["/ar/b", ["/ar/a"]],
    ].map(([url, links]) => [
      origin + url,
      new Set(links.map((l) => origin + l)),
    ]),
  );
  const depths = crawlDepths(origin, graph);
  assert.equal(depths.get(origin + "/en/item"), 2);
  assert.equal(depths.size, 4);
});
