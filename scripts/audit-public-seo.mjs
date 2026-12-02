#!/usr/bin/env node
/** Read-only SEO smoke check. Usage: SITE_URL=https://www.arabiansouq.online node scripts/audit-public-seo.mjs */
const base = new URL(process.env.SITE_URL || "https://www.arabiansouq.online");
if (
  base.protocol !== "https:" ||
  base.pathname !== "/" ||
  base.search ||
  base.hash
)
  throw new Error("SITE_URL must be a public HTTPS origin.");
const failures = [];
const report = [];
async function request(path, optional = false) {
  const url = new URL(path, base);
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "ArabianSouqPublicSearchAudit/1.0" },
  });
  const body = await response.text();
  report.push(`${url.pathname} ${response.status}`);
  if (response.status !== 200 && !optional)
    failures.push(`${url.pathname}: HTTP ${response.status}`);
  return { response, body };
}
function meta(html, name) {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => new RegExp(`\\bname=["']${name}["']`, "i").test(tag));
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? "";
}
function canonical(html) {
  const tag = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((tag) => /\brel=["']canonical["']/i.test(tag));
  return tag?.match(/\bhref=["']([^"']*)["']/i)?.[1] ?? "";
}
const robots = await request("/robots.txt");
if (!robots.body.includes(`Sitemap: ${base.origin}/sitemap.xml`))
  failures.push("robots.txt: missing canonical sitemap URL");
if (!/Disallow:\s*\/api\//i.test(robots.body))
  failures.push("robots.txt: private API is not disallowed");
const sitemap = await request("/sitemap.xml");
let files = [sitemap.body];
if (sitemap.body.includes("<sitemapindex")) {
  const parts = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (item) => item[1],
  );
  files = await Promise.all(
    parts.map(async (url) => {
      const entry = new URL(url);
      if (entry.origin !== base.origin)
        failures.push(`sitemap index off-origin: ${url}`);
      return (await request(entry.pathname)).body;
    }),
  );
}
const urls = files.flatMap((xml) =>
  [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    match[1].replaceAll("&amp;", "&"),
  ),
);
if (!urls.length) failures.push("sitemap: no indexable URLs");
if (new Set(urls).size !== urls.length)
  failures.push("sitemap: duplicate URLs");
for (const url of urls) {
  if (!url.startsWith(base.origin + "/"))
    failures.push(`sitemap off-origin: ${url}`);
  if (/\/products\/demo(?:2)?-|\/admin(?:\/|$)|\/checkout(?:\/|$)/.test(url))
    failures.push(`sitemap contains non-public route: ${url}`);
}
report.push(`sitemap entries: ${urls.length}`);
for (const locale of ["ar", "en"]) {
  const page = await request(`/${locale}`);
  if (canonical(page.body) !== `${base.origin}/${locale}`)
    failures.push(`${locale} homepage canonical mismatch`);
  if (!page.body.includes(`hrefLang="${locale}"`))
    failures.push(`${locale} homepage missing language alternate`);
}
const reviewed = await request("/en/research/oud-chips-vs-bakhoor");
if (!/^index(?:,|\s|$)/.test(meta(reviewed.body, "robots")))
  failures.push("reviewed research should have index metadata");
const draft = await request("/en/research/build-your-own-ramadan-gift-set");
if (!meta(draft.body, "robots").includes("noindex"))
  failures.push("draft research must remain noindex");
console.log(report.join("\n"));
if (failures.length) {
  console.error(
    `SEO smoke check failed (${failures.length}):\n${failures.join("\n")}`,
  );
  process.exitCode = 1;
} else {
  console.log("SEO smoke check passed.");
}
