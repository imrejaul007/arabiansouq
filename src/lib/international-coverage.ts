import "server-only";
import { cache } from "react";
import { checkoutDetails, COUNTRY_CODES } from "./commerce/settings";
import { currentDateLimit, uaeDate } from "./destination-coverage";
import { isStoreIndexable } from "./site-indexing";
import { getCatalogPage } from "./store-catalog";
import type { Localized } from "./catalog";

export const details = ["eligibility", "timing", "duties", "returns"] as const;
type Terms = Record<(typeof details)[number], Localized>;
type Market = Terms & { country: string; until: string; feeMinor: number };
function localized(v: unknown): v is Localized {
  if (!v || typeof v !== "object") return false;
  const { en, ar } = v as Partial<Localized>;
  return (
    typeof en === "string" &&
    typeof ar === "string" &&
    /[a-z]/i.test(en) &&
    /\p{Script=Arabic}/u.test(ar) &&
    en.length <= 900 &&
    ar.length <= 900
  );
}
export function readMarkets(
  raw: string | undefined,
  today: string,
  zones: { country: string; feeMinor: number }[],
): Market[] {
  if (!raw) return [];
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  return zones
    .flatMap(({ country, feeMinor }) => {
      const entry = data?.[country];
      if (
        country === "AE" ||
        !COUNTRY_CODES.has(country) ||
        entry?.approved !== true ||
        !currentDateLimit(entry.until, today) ||
        !details.every((k) => localized(entry[k]))
      )
        return [];
      return [
        {
          country,
          feeMinor,
          until: entry.until,
          eligibility: entry.eligibility,
          timing: entry.timing,
          duties: entry.duties,
          returns: entry.returns,
        },
      ];
    })
    .sort((a, b) => a.country.localeCompare(b.country));
}
export const marketPath = (country: string) =>
  "/international/" + country.toLowerCase();
export const marketName = (country: string, locale: "en" | "ar") =>
  new Intl.DisplayNames([locale], { type: "region" }).of(country) ?? country;
export const activeMarkets = cache(async () => {
  const raw = process.env.INTERNATIONAL_GIFT_COVERAGE;
  if (!raw || !(await isStoreIndexable())) return [];
  const { configuration, settings } = await checkoutDetails();
  if (
    !configuration.checkoutEnabled ||
    !settings ||
    (settings.taxRateBps > 0 && !settings.pricesIncludeTax)
  )
    return [];
  const markets = readMarkets(raw, uaeDate(), settings.shippingZones);
  if (
    !markets.length ||
    !(
      await getCatalogPage({
        locale: "en",
        first: 1,
        availableOnly: true,
        includeSamples: false,
      })
    ).products.length
  )
    return [];
  return markets;
});
