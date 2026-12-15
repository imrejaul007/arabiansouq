import "server-only";
import { cache } from "react";
import { query } from "@/lib/db";
import { hasPublishedSalesPolicies } from "@/lib/content-store";
import { CommerceError } from "./errors";
import { getCommerceStatus } from "./index";
export interface CommerceSettings {
  enabled: boolean;
  currency: "AED";
  taxRateBps: number;
  taxShipping: boolean;
  /** When true, stored product prices and taxable delivery fees already include tax. */
  pricesIncludeTax?: boolean;
  shippingZones: Array<{ country: string; feeMinor: number }>;
  policiesApproved: boolean;
}
export const COUNTRY_CODES = new Set(
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(
    " ",
  ),
);
const record = (v: unknown): v is Record<string, unknown> =>
  Boolean(v && typeof v === "object" && !Array.isArray(v));
export function parseCommerceSettings(value: unknown): CommerceSettings {
  const fail = () => {
    throw new CommerceError("INVALID_INPUT");
  };
  if (
    !record(value) ||
    Object.keys(value).some(
      (k) =>
        ![
          "enabled",
          "currency",
          "taxRateBps",
          "taxShipping",
          "pricesIncludeTax",
          "shippingZones",
          "policiesApproved",
        ].includes(k),
    )
  )
    return fail();
  if (
    typeof value.enabled !== "boolean" ||
    typeof value.policiesApproved !== "boolean" ||
    value.currency !== "AED" ||
    typeof value.taxShipping !== "boolean" ||
    (value.pricesIncludeTax !== undefined &&
      typeof value.pricesIncludeTax !== "boolean") ||
    !Number.isSafeInteger(value.taxRateBps) ||
    Number(value.taxRateBps) < 0 ||
    Number(value.taxRateBps) > 10000 ||
    !Array.isArray(value.shippingZones) ||
    value.shippingZones.length > 100
  )
    return fail();
  const countries = new Set<string>();
  const shippingZones = value.shippingZones.map((zone) => {
    if (
      !record(zone) ||
      Object.keys(zone).some((k) => !["country", "feeMinor"].includes(k)) ||
      typeof zone.country !== "string" ||
      !COUNTRY_CODES.has(zone.country) ||
      countries.has(zone.country) ||
      !Number.isSafeInteger(zone.feeMinor) ||
      Number(zone.feeMinor) < 0 ||
      Number(zone.feeMinor) > 10000000
    )
      return fail();
    countries.add(zone.country);
    return { country: zone.country, feeMinor: Number(zone.feeMinor) };
  });
  if (value.enabled && (!value.policiesApproved || !shippingZones.length))
    return fail();
  return {
    enabled: value.enabled,
    currency: "AED",
    taxRateBps: Number(value.taxRateBps),
    taxShipping: value.taxShipping,
    ...(value.pricesIncludeTax !== undefined
      ? { pricesIncludeTax: value.pricesIncludeTax as boolean }
      : {}),
    shippingZones,
    policiesApproved: value.policiesApproved,
  };
}
export async function getCommerceSettings(): Promise<CommerceSettings | null> {
  if (!getCommerceStatus().configured) return null;
  const result = await query(
    "SELECT value FROM commerce_settings WHERE key='checkout'",
  );
  if (!result.rows[0]) return null;
  try {
    return parseCommerceSettings(result.rows[0].value);
  } catch {
    return null;
  }
}
/** Share only within a single render. Payment mutations still re-read settings. */
export const checkoutDetails = cache(async function checkoutDetails() {
  const status = getCommerceStatus();
  const settings = await getCommerceSettings();
  const policiesReady =
    status.configured && (await hasPublishedSalesPolicies());
  return {
    configuration: {
      ...status,
      checkoutEnabled: Boolean(
        status.checkoutEnabled &&
        settings?.enabled &&
        settings.policiesApproved &&
        policiesReady,
      ),
      currency: "AED" as const,
      countries: settings?.shippingZones.map((zone) => zone.country) || [],
    },
    settings,
  };
});

export async function checkoutConfiguration() {
  return (await checkoutDetails()).configuration;
}
