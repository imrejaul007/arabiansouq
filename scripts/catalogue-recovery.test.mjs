import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  copyFileSync,
  existsSync,
  rmSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";

test("database-independent catalogue has reciprocal paths and is cleared in preview and normal builds", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "souq-recovery-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const path of [
    "scripts/catalogue-recovery.mjs",
    "trade-storefront/build.mjs",
    "trade-storefront/quote.mjs",
    "trade-storefront/discovery.mjs",
    "src/lib/gift-decisions.json",
  ]) {
    const dest = join(dir, path);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(new URL("../" + path, import.meta.url), dest);
  }
  const run = (stage, flag) =>
    execFileSync(process.execPath, ["scripts/catalogue-recovery.mjs"], {
      cwd: dir,
      env: { VERCEL_ENV: stage, SOUQ_CATALOGUE_ONLY: flag },
    });
  const root = join(dir, "public/souq-recovery");
  const read = (f) => readFileSync(join(root, f), "utf8");
  run("production", "true");
  const routes = JSON.parse(read("routes.json"));
  const site = "https://www.arabiansouq.online";
  assert.equal(Object.keys(routes).length, 60);
  assert.equal(read("sitemap.xml").match(/<loc>/g).length, 60);
  assert.ok(read("robots.txt").includes(site + "/sitemap.xml"));
  const feed = JSON.parse(read("catalogue.json"));
  assert.equal(feed.payments, false);
  for (const p of feed.products) {
    assert.equal(p.orderMode, "enquiry_only");
    assert.ok(p.familyAr);
    for (const l of ["ar", "en"]) {
      assert.ok(routes[p[l]]);
      assert.equal(p.links[l], site + p[l]);
      assert.ok(
        read(routes["/" + l + "/collections/fragrance"]).includes(
          'href="' + p[l] + '"',
        ),
      );
    }
  }
  for (const page of feed.pages) {
    assert.ok(routes[page.answers]);
    for (const q of page.questions.filter((q) => q.url)) {
      assert.ok(routes[new URL(q.url).pathname]);
    }
  }
  for (const [path, file] of Object.entries(routes)) {
    const page = read(file);
    assert.ok(read("sitemap.xml").includes("<loc>" + site + path + "</loc>"));
    assert.ok(page.includes('rel="canonical" href="' + site + path + '"'));
    for (const l of ["en", "ar"])
      assert.ok(
        page.includes(
          'hreflang="' + l + '" href="' + site + "/" + l + path.slice(3) + '"',
        ),
      );
    assert.equal(page.match(/<h1[ >]/g).length, 1);
    assert.doesNotMatch(page, /"@type":"Offer"|InStock/);
  }
  run("preview", "true");
  assert.ok(!existsSync(root));
  run("production", "false");
  assert.ok(!existsSync(root));
});
