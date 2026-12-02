import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(
  new URL("../content/ramadan-2027/", import.meta.url),
);
const localeDir = (locale) => join(root, locale);
const filenames = (locale) =>
  readdirSync(localeDir(locale))
    .filter((name) => name.endsWith(".md"))
    .sort();
const english = filenames("en");
const arabic = filenames("ar");
const issues = [];
const warnings = [];
const details = [];

function parse(document, filename, locale) {
  const match = document.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) {
    issues.push(locale + "/" + filename + ": missing front matter");
    return { meta: {}, body: document };
  }
  const meta = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([a-z_]+):\s*(.*)$/))
      .filter(Boolean)
      .map((parts) => [parts[1], parts[2]]),
  );
  return { meta, body: document.slice(match[0].length) };
}

function wordCount(body) {
  return body
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_~>]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

for (const filename of english) {
  if (!arabic.includes(filename)) {
    issues.push("Missing Arabic counterpart: " + filename);
    continue;
  }
  const slug = basename(filename, ".md");
  const en = parse(
    readFileSync(join(localeDir("en"), filename), "utf8"),
    filename,
    "en",
  );
  const ar = parse(
    readFileSync(join(localeDir("ar"), filename), "utf8"),
    filename,
    "ar",
  );
  for (const [locale, article] of [
    ["en", en],
    ["ar", ar],
  ]) {
    if (article.meta.slug !== slug) {
      issues.push(locale + "/" + filename + ": mismatched front-matter slug");
    }
    if (article.meta.status !== "editorial-draft") {
      issues.push(locale + "/" + filename + ": expected draft status");
    }
    if (!/^#\s+\S/m.test(article.body)) {
      issues.push(locale + "/" + filename + ": missing H1 heading");
    }
    if ((article.body.match(/^##\s+/gm) || []).length < 3) {
      warnings.push(locale + "/" + filename + ": fewer than three H2 sections");
    }
    if (/<script\b/i.test(article.body)) {
      issues.push(locale + "/" + filename + ": unsafe script tag");
    }
    try {
      const source = new URL(article.meta.source_url);
      if (
        source.protocol !== "https:" ||
        source.username ||
        source.password ||
        source.port
      ) {
        throw Error("Unacceptable source URL");
      }
    } catch {
      issues.push(locale + "/" + filename + ": missing or unsafe source URL");
    }
  }
  const englishWords = wordCount(en.body);
  const arabicWords = wordCount(ar.body);
  if (englishWords < 1000) {
    warnings.push("en/" + filename + ": " + englishWords + " words");
  }
  details.push({ slug, englishWords, arabicWords });
}

for (const filename of arabic) {
  if (!english.includes(filename)) {
    issues.push("Missing English counterpart: " + filename);
  }
}
if (english.length !== 105 || arabic.length !== 105) {
  issues.push("Expected 105 Markdown files per language");
}

const mean = (key) =>
  details.length
    ? Math.round(
        details.reduce((sum, item) => sum + item[key], 0) / details.length,
      )
    : 0;

console.log(
  JSON.stringify(
    {
      corpus: "ramadan-2027",
      topics: details.length,
      englishFiles: english.length,
      arabicFiles: arabic.length,
      meanEnglishWords: mean("englishWords"),
      meanArabicWords: mean("arabicWords"),
      englishUnder1000: details.filter((item) => item.englishWords < 1000)
        .length,
      criticalIssues: issues.length,
      reviewWarnings: warnings.length,
      sampleWarnings: warnings.slice(0, 6),
    },
    null,
    2,
  ),
);
for (const issue of issues) console.error("CONTENT ERROR:", issue);
if (issues.length) process.exitCode = 1;
