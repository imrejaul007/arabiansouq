// One JSON object per observed answer. No customer identifiers or prompt text required.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
export function summarize(rows) {
  const seen = new Set(),
    groups = new Map();
  for (const row of rows) {
    const {
      date,
      market,
      locale,
      surface,
      query,
      run,
      segment,
      success,
      citations,
      recommended,
    } = row;
    if (
      ![date, market, locale, surface, query, run].every(
        (x) => typeof x === "string" && x.trim(),
      ) ||
      !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date ||
      !["brand", "generic"].includes(segment) ||
      typeof success !== "boolean"
    )
      throw Error("Invalid observation identity or status");
    const id = JSON.stringify([date, market, locale, surface, query, run]);
    if (seen.has(id)) throw Error("Duplicate observation");
    seen.add(id);
    const key = JSON.stringify([date, market, locale, surface, segment]);
    const group = groups.get(key) ?? {
      date,
      market,
      locale,
      surface,
      segment,
      successful: 0,
      failed: 0,
      cited: 0,
      recommended: 0,
    };
    groups.set(key, group);
    if (!success) {
      group.failed++;
      continue;
    }
    if (!Array.isArray(citations) || typeof recommended !== "boolean")
      throw Error("Successful runs need citations and a recommendation flag");
    const hosts = citations.map((s) => {
      const u = new URL(s);
      if (!["https:", "http:"].includes(u.protocol))
        throw Error("Invalid citation");
      return u.hostname;
    });
    group.successful++;
    if (
      hosts.some((h) =>
        ["arabiansouq.online", "www.arabiansouq.online"].includes(h),
      )
    )
      group.cited++;
    if (recommended) group.recommended++;
  }
  return [...groups.values()].map((g) => ({
    ...g,
    citationShare: g.successful ? g.cited / g.successful : null,
    recommendationShare: g.successful ? g.recommended / g.successful : null,
  }));
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const rows = readFileSync(process.argv[2], "utf8")
    .split(/\r?\n/)
    .filter((s) => s.trim())
    .map((s) => JSON.parse(s));
  console.log(JSON.stringify(summarize(rows), null, 2));
}
