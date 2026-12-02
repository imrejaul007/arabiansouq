import assert from "node:assert/strict";
import test from "node:test";
import { canonicalAliasRedirects, getSiteUrl, launchReady } from "../src/lib/site";
import {
  buildStoreSitemap,
  sitemapIndexXml,
  sitemapXml,
} from "../src/lib/sitemap-data";

const canonical = "https://www.arabiansouq.online";

test("public sitemap and sitemap index use the store's single canonical domain", async () => {
  const environment = {
    APP_URL: canonical,
    LAUNCH_READY: "true",
    VERCEL: "1",
    VERCEL_ENV: "production",
    STORE_ALIAS_HOSTS: "arabiansouq.vercel.app,arabiansouq-re-z.vercel.app",
  };
  assert.equal(getSiteUrl(environment), canonical);
  assert.equal(launchReady(environment), true);

  const entries = await buildStoreSitemap({
    base: getSiteUrl(environment),
    enabled: launchReady(environment),
    includeEditorialWithoutProducts: true,
    staticPaths: ["/journal", "/ramadan-gifts"],
    readPage: async () => ({
      products: [],
      pageInfo: { hasNextPage: false, endCursor: null },
    }),
  });
  assert.equal(entries.length, 4);
  for (const entry of entries) {
    assert.ok(entry.url.startsWith(`${canonical}/`));
    assert.deepEqual(
      Object.values(entry.alternates?.languages ?? {}).every(
        (url) => url.startsWith(`${canonical}/`),
      ),
      true,
    );
  }
  const xml = sitemapXml(entries);
  assert.match(xml, /www\.arabiansouq\.online/);
  assert.doesNotMatch(xml, /arabiansouq\.vercel\.app/);
  assert.match(sitemapIndexXml(canonical, 2000), /www\.arabiansouq\.online\/sitemaps\/1\.xml/);

  const aliases = canonicalAliasRedirects(environment);
  assert.equal(aliases.length, 6);
  assert.ok(
    aliases.every(
      (redirect) =>
        redirect.destination.startsWith(`${canonical}/`),
    ),
  );
  assert.deepEqual(
    canonicalAliasRedirects({ ...environment, VERCEL_ENV: "preview" }),
    [],
  );
});
