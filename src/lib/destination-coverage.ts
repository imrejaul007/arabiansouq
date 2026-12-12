import "server-only";
import { cache } from "react";
import { cities } from "./shopping";
import { isStoreIndexable } from "./site-indexing";
import { checkoutDetails } from "./commerce/settings";
import { getCatalogPage } from "./store-catalog";
export function uaeDate(now = Date.now()) {
  return new Date(now + 14400000).toISOString().slice(0, 10);
}
export function currentDateLimit(
  value: unknown,
  today: string,
): value is string {
  return (
    typeof value === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(value) &&
    value >= today &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}
export function readCoverage(raw: string | undefined, today: string) {
  const result = new Map<string, { en: string; ar: string; until: string }>();
  if (!raw) return result;
  try {
    const data = JSON.parse(raw);
    for (const [id] of cities) {
      const entry = data?.[id];
      if (entry?.approved !== true || !currentDateLimit(entry.until, today))
        continue;
      const { en, ar } = entry;
      if (
        typeof en === "string" &&
        typeof ar === "string" &&
        /[a-z]/i.test(en) &&
        /\p{Script=Arabic}/u.test(ar) &&
        en.length <= 900 &&
        ar.length <= 900
      )
        result.set(id, { en, ar, until: entry.until });
    }
  } catch {
    return new Map<string, { en: string; ar: string; until: string }>();
  }
  return result;
}
export const activeCoverage = cache(async () => {
  const coverage = readCoverage(process.env.UAE_CITY_COVERAGE, uaeDate());
  if (!coverage.size) return coverage;
  if (!(await isStoreIndexable()))
    return new Map<string, { en: string; ar: string; until: string }>();
  const { configuration, settings } = await checkoutDetails();
  if (
    !configuration.checkoutEnabled ||
    !settings?.shippingZones.some((z) => z.country === "AE") ||
    !(await getCatalogPage({ locale: "en", first: 1, availableOnly: true }))
      .products.length
  )
    coverage.clear();
  return coverage;
});
