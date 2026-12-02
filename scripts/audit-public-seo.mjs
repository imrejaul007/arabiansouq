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
  failures.push("robots.txt: missin¶»§q«^