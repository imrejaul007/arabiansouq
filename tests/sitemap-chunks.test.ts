import assert from "node:assert/strict";
import test from "node:test";
import { sitemapChunk, sitemapIndexXml } from "../src/lib/sitemap-data";

test("sitemap index and child pages cover every URL without overlap", () => {
  const base = "https://store.example";
  const entries = Array.from({ length: 2050 }, (_, index) => ({
    url: `${base}/en/products/${index}`,
  }));
  const xml = sitemapIndexXml(base, entries.length);
  assert.match(xml, /sitemapindex/);
  assert.match(xml, /sitemaps\/3\.xml/);
  assert.doesNotMatch(xml, /sitemaps\/4\.xml/);
  assert.deepEqual(
    [1, 2, 3].flatMap((page) => sitemapChunk(entries, page)),
    entries,
  );
  assert.deepEqual(sitemapChunk(entries, 4), []);
  assert.deepEqual(sitemapChunk(entries, 0), []);
});
