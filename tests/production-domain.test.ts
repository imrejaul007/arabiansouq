import assert from "node:assert/strict";
import test from "node:test";
import { getSiteUrl, launchReady } from "../src/lib/site";
import { buildStoreSitemap, sitemapXml } from "../src/lib/sitemap-data";

test("site sitemap URLs use the canonical custom domain", async () => {
  const base = "https://www.arabiansouq.online";
  const env = { APP_URL: base, LAUNCH_READY: "true" };
  assert.equal(getSiteUrl(env), base);
  assert.equal(launchReady(env), true);
  const sitemap = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: ["/journal"],
    includeEditorialWithoutProducts: true,
    readPage: async () => ({
      products: [],
      pageInfo: { hasNextPage: false, endCursor: null },
    }),
  });
  assert.deepEqual(
    sitemap.map(({ url }) => url),
    [`${base}/ar/journal`, `${base}/en/journal`, `${base}/ar`, `${base}/en`],
  );
  assert.equal(sitemap[3].alternates?.languages?.ar, `${base}/ar`);
  const xml = sitemapXml(sitemap);
  assert.ok(sitemap.every((entry) => entry.url.startsWith(base)));
  assert.match(xml, /www\.arabiansouq\.online/);
  assert.doesNotMatch(xml, /arabiansouq\.vercel\.app/);
});
