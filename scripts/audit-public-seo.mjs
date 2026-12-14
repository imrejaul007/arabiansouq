#!/usr/bin/env node
/** Read-only SEO smoke check. Usage: SITE_URL=https://www.arabiansouq.online node scripts/audit-public-seo.mjs */
import { pageLinks, crawlDepths } from "./search-links.mjs";
import { feedItem, compareLanding } from "./merchant-parity.mjs";
const base = new URL(process.env.SITE_URL || "https://www.arabiansouq.online");
if (
  base.protocol !== "https:" ||
  base.pathname !== "/" ||
  base.search ||
  base.hash
)
  throw new Error("SITE_URL must be a public HTTPS origin.");
const local = process.argv.includes("--local");
const port = process.env.SEO_TEST_PORT;
if (local && (!/^[1-9]\d{0,4}$/.test(port ?? "") || Number(port) > 65535))
  throw Error("Invalid local audit port");
const failures = [];
const report = [];
async function request(path, optional = false) {
  const url = new URL(path, base);
  if (url.origin !== base.origin) throw Error("Unexpected audit origin");
  const endpoint = local
    ? "http://127.0.0.1:" + port + url.pathname + url.search
    : url;
  const response = await fetch(endpoint, {
    redirect: "manual",
    signal: AbortSignal.timeout(60000),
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
  if (!page.body.toLowerCase().includes(`hreflang="${locale}"`))
    failures.push(`${locale} homepage missing language alternate`);
}
const reviewed = await request("/en/research/oud-chips-vs-bakhoor");
if (!/^index(?:,|\s|$)/.test(meta(reviewed.body, "robots")))
  failures.push("reviewed research should have index metadata");
const draft = await request("/en/research/build-your-own-ramadan-gift-set");
if (!meta(draft.body, "robots").includes("noindex"))
  failures.push("draft research must remain noindex");

// Count only the top-level commercial category paths. Editorial buying guides
// below them must never make a closed catalogue look ready.
const commercial = process.argv.includes("--commercial");
const variants = new Map();
const listed = new Set(urls);
for (const locale of ["ar", "en"]) {
  const paths = urls
    .filter((u) => u.startsWith(base.origin + "/" + locale + "/"))
    .map((u) => new URL(u).pathname.slice(3));
  const counts = {
    products: paths.filter((p) => p.startsWith("/products/")).length,
    collections: paths.filter((p) => /^\/collections\/[^/]+$/.test(p)).length,
    brands: paths.filter((p) => p.startsWith("/brands/")).length,
  };
  report.push(locale + " sitemap counts " + JSON.stringify(counts));
  if (!commercial) continue;
  for (const [family, count] of Object.entries(counts))
    if (!count) failures.push(locale + " has no " + family + " in the sitemap");
  for (const path of [
    "/shop",
    "/brands",
    "/contact",
    "/delivery",
    "/returns",
    "/privacy",
    "/terms",
  ]) {
    const url = base.origin + "/" + locale + path;
    if (!urls.includes(url)) failures.push(url + " missing from sitemap");
    const { response, body } = await request(url);
    if (
      canonical(body) !== url ||
      /noindex|none/i.test(
        meta(body, "robots") +
          " " +
          (response.headers.get("x-robots-tag") || ""),
      )
    )
      failures.push(url + " blocked or noncanonical");
  }
  const feed = await request("/feeds/google/" + locale);
  const items = [...feed.body.matchAll(/<item>([\s\S]*?)<\/item>/g)];
  const entries = new Map();
  variants.set(locale, entries);
  if (!items.length) failures.push(locale + " merchant feed has no items");
  for (const [index, [, xml]] of items.entries()) {
    try {
      const item = feedItem(xml, base.origin, locale, listed);
      if (entries.has(item.id)) throw Error("duplicate ID " + item.id);
      entries.set(item.id, item);
    } catch (error) {
      failures.push(locale + " feed row " + (index + 1) + " " + error.message);
    }
  }
  report.push(locale + " merchant variants " + entries.size);
}
if (commercial) {
  const ar = variants.get("ar"),
    en = variants.get("en");
  const queue = [];
  for (const id of new Set([...ar.keys(), ...en.keys()])) {
    const a = ar.get(id),
      b = en.get(id);
    if (!a || !b) {
      failures.push("Missing bilingual variant " + id);
      continue;
    }
    for (const key of ["sku", "price", "stock", "shipping", "image"])
      if (a[key] !== b[key])
        failures.push(id + " bilingual mismatch in " + key);
    queue.push(a, b);
  }
  async function checkVariants() {
    while (queue.length) {
      const item = queue.pop();
      try {
        const { response, body } = await request(item.link);
        if (response.status !== 200) throw Error("HTTP " + response.status);
        const issues = compareLanding(item, body);
        if (canonical(body) !== item.canonical) issues.push("canonical");
        if (
          /noindex|\bnone\b/i.test(
            meta(body, "robots") +
              " " +
              (response.headers.get("x-robots-tag") || ""),
          )
        )
          issues.push("indexing blocked");
        if (issues.length)
          failures.push(item.link + " mismatch in " + issues.join(", "));
      } catch (error) {
        failures.push(item.link + " " + error.message);
      }
    }
  }
  await Promise.all([checkVariants(), checkVariants()]);
}
const full = process.argv.includes("--full");
const discovery = process.argv.includes("--discovery");
const required = new Set();
const answerPages = new Map();
const answerPairs = new Map();
if (discovery) {
  // Keep an independent route list so an accidental sitemap omission fails CI.
  const paths = [
    "answers",
    "brands",
    "brands/10-stone",
    "brands/al-rida",
    "brands/al-mutalib",
    "international",
    "locations",
    ...[
      "oud",
      "fragrance",
      "jewellery",
      "fashion",
      "gifts",
      "fragrance/oud-oil",
      "fragrance/attar",
      "oud/wood-chips",
      "oud/bakhoor",
      "jewellery/gift-fit",
      "fashion/abayas",
      "fashion/jalabiyas",
      "gifts/tasbih",
      "gifts/gift-boxes",
    ].map((path) => "collections/" + path),
  ];
  for (const locale of ["en", "ar"]) {
    for (const path of paths) {
      const url = base.origin + "/" + locale + "/" + path;
      required.add(url);
      if (!urls.includes(url))
        failures.push(url + " missing from discovery sitemap");
    }
    const feed = await request("/feeds/answers/" + locale);
    const { items, language } = JSON.parse(feed.body);
    if (language !== locale || !Array.isArray(items) || items.length < 198)
      failures.push(locale + " incomplete answer feed");
    const seen = new Set();
    for (const entry of items) {
      const u = new URL(entry.url);
      const page = u.origin + u.pathname;
      const other = locale === "ar" ? "en" : "ar";
      if (
        !page.startsWith(base.origin + "/" + locale + "/") ||
        !listed.has(page) ||
        seen.has(entry.url) ||
        u.search ||
        entry.alternate !==
          base.origin + "/" + other + u.pathname.slice(3) + u.hash
      ) {
        failures.push("Invalid answer URL " + entry.url);
        continue;
      }
      seen.add(entry.url);
      answerPairs.set(entry.url, entry.alternate);
      if (!answerPages.has(page)) answerPages.set(page, []);
      answerPages.get(page).push(entry);
    }
    report.push(locale + " public answers " + seen.size);
    const query = locale === "ar" ? "درجات العود" : "oud grades";
    const searched = await request(
      "/" + locale + "/shop?" + new URLSearchParams({ q: query }),
    );
    if (
      !meta(searched.body, "robots").includes("noindex") ||
      !searched.body.includes(
        'href="/' + locale + '/research/reading-oud-grades"',
      )
    )
      failures.push(
        locale + " missing reviewed search result or search noindex",
      );
    const clean = base.origin + "/" + locale + "/collections/oud";
    const filtered = clean + "?sort=low";
    const { body } = await request(filtered);
    if (
      !meta(body, "robots").includes("noindex") ||
      canonical(body) !== clean ||
      urls.includes(filtered)
    )
      failures.push(
        filtered + " must be noindex and canonicalize to the clean collection",
      );
  }
}
for (const [url, alternate] of answerPairs)
  if (answerPairs.get(alternate) !== url)
    failures.push("Unpaired answer " + url);
function escapeText(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}
const hasProductPages = urls.some((url) =>
  /^\/(ar|en)\/products\//.test(new URL(url).pathname),
);
if (full || discovery) {
  const seenTitles = new Map(),
    targets = new Set(urls),
    queue = full
      ? urls.filter((u) => u.startsWith(base.origin + "/"))
      : [...new Set([...required, ...answerPages.keys()])];
  const graph = new Map();
  const alternates = new Map();
  async function inspect(url) {
    const { response, body } = await request(url);
    if (response.status !== 200) return;
    if (full) graph.set(url, pageLinks(url, body));
    const fail = (reason) => failures.push(url + " " + reason);
    if (answerPages.has(url)) {
      const html = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      for (const item of answerPages.get(url)) {
        const id = new URL(item.url).hash.slice(1);
        const section = id
          ? html.split('id="' + id + '"')[1]?.split("</section>")[0]
          : html;
        if (
          !section?.includes(escapeText(item.question)) ||
          !section.includes(escapeText(item.answer))
        )
          fail("feed text missing at " + item.url);
      }
    }
    if (
      /noindex|none/i.test(
        meta(body, "robots") +
          " " +
          (response.headers.get("x-robots-tag") || ""),
      )
    )
      fail("blocked from indexing");
    if (
      canonical(body) !== url ||
      (body.match(/rel="canonical"/gi) || []).length !== 1
    )
      fail("canonical mismatch");
    if ((body.match(/<h1\b/gi) || []).length !== 1) fail("expected one H1");
    if (!meta(body, "description").trim()) fail("missing description");
    const title = body.match(/<title>(.*?)<\/title>/i)?.[1]?.trim();
    if (!title) fail("missing title");
    else if (seenTitles.has(title))
      fail("same title as " + seenTitles.get(title));
    else seenTitles.set(title, url);
    const locale = new URL(url).pathname.split("/")[1];
    if (!body.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1]?.startsWith(locale))
      fail("document language mismatch");
    const langs = new Map();
    for (const [tag] of body.matchAll(/<link\b[^>]*>/gi)) {
      const lang = tag.match(/\bhreflang="([^"]+)"/i)?.[1];
      if (!lang) continue;
      const href = tag.match(/\bhref="([^"]+)"/i)?.[1];
      if (langs.has(lang) || !targets.has(href))
        fail("duplicate or unlisted alternate " + lang);
      langs.set(lang, href);
    }
    if (langs.get(locale) !== url || !langs.has("x-default"))
      fail("missing self or default alternate");
    if (required.has(url)) {
      for (const language of ["en", "ar"]) {
        const expected = url.replace("/" + locale + "/", "/" + language + "/");
        if (langs.get(language) !== expected)
          fail("incorrect alternate " + language);
      }
    }
    alternates.set(url, langs);
    const scripts = [
      ...body.matchAll(
        /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
      ),
    ];
    if (!scripts.length) fail("missing structured data");
    for (const [, json] of scripts)
      try {
        JSON.parse(json, (key, value) => {
          if (
            required.has(url) &&
            !hasProductPages &&
            key === "@type" &&
            [value]
              .flat()
              .some((type) => ["Offer", "AggregateOffer"].includes(type))
          )
            fail("offer markup without a published product catalogue");
          return value;
        });
      } catch {
        fail("invalid JSON-LD");
      }
  }
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      try {
        await inspect(url);
      } catch (error) {
        failures.push(url + " " + error.message);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  if (full) {
    const depths = crawlDepths(base.origin, graph);
    const counts = {};
    for (const url of graph.keys()) {
      const depth = depths.get(url);
      if (depth === undefined)
        failures.push(url + " unreachable via same-language sitemap pages");
      else counts[depth] = (counts[depth] ?? 0) + 1;
    }
    report.push("Navigation depth " + JSON.stringify(counts));
  }
  for (const [url, langs] of alternates) {
    for (const target of langs.values()) {
      const reverse = alternates.get(target);
      if (
        !reverse ||
        reverse.size !== langs.size ||
        [...langs].some(([k, v]) => reverse.get(k) !== v)
      )
        failures.push(url + " inconsistent language cluster with " + target);
    }
  }
}
console.log(report.join("\n"));
if (failures.length) {
  console.error(
    `SEO smoke check failed (${failures.length}):\n${failures.join("\n")}`,
  );
  process.exitCode = 1;
} else {
  console.log("SEO smoke check passed.");
}
