import "server-only";
import { cache } from "react";
import { cities } from "./shopping";
import { isStoreIndexable } from "./site-indexing";
import { checkoutDetails } from "./commerce/settings";
import { getCatalogPage } from "./store-catalog";
export function readCoverage(raw: string | undefined, today: string) {
  const result = new Map<string, { en: string; ar: string }>();
  if (!raw) return result;
  try {
    const data = JSON.parse(raw);
    for (const [id] of cities) {
      const entry = data?.[id];
      if (
        entry?.approved !== true ||
        typeof entry.until !== "string" ||
        !/^\d{4}-\d\d-\d\d$/.test(entry.until) ||
        entry.until < today ||
        new Date(entry.until).toISOString().slice(0, 10) !== entry.until
      )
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
        result.set(id, { en, ar });
    }
  } catch {
    return new Map<string, { en: string; ar: string }>();
  }
  return result;
}
export const activeCoverage = cache(async () => {
  const coverage = readCoverage(
    process.env.UAE_CITY_COVERAGE,
    new Date(Date.now() + 14400000).toISOString().slice(0, 10),
  );
  if (!coverage.size) return coverage;
  if (!(await isStoreIndexable()))
    return new Map<string, { en: string; ar: string }>();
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
