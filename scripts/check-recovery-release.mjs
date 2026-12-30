import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
const origin = "https://www.arabiansouq.online";
const routes = JSON.parse(
  readFileSync(
    new URL("../public/souq-recovery/routes.json", import.meta.url),
    "utf8",
  ),
);
const get = async (path) => {
  const response = await fetch(origin + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(12000),
  });
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i);
  return response.text();
};
assert.ok((await get("/robots.txt")).includes(origin + "/sitemap.xml"));
const xml = await get("/sitemap.xml");
const failed = [];
for (const path of Object.keys(routes)) {
  try {
    assert.ok(xml.includes("<loc>" + origin + path + "</loc>"));
    const page = await get(path);
    assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'));
    assert.doesNotMatch(
      page,
      /noindex|Let.s try that again|Catalogue temporarily unavailable/i,
    );
    assert.ok(page.includes("BreadcrumbList"));
  } catch (error) {
    failed.push({ path, reason: error.message });
  }
}
console.table(failed);
assert.equal(failed.length, 0);
console.log(Object.keys(routes).length, "public paths verified");
