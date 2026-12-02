import "server-only";
import type { Locale } from "./catalog";
import { launchReady, getSiteUrl } from "./site";
import { isStoreIndexable } from "./site-indexing";
import { checkoutDetails } from "./commerce/settings";
import { getCatalogPage } from "./store-catalog";
import {
  buildGoogleFeed,
  merchantFeedReady,
  MerchantFeedUnavailable,
} from "./google-feed";

export async function getGoogleMerchantFeed(locale: Locale): Promise<string> {
  if (!launchReady()) throw new MerchantFeedUnavailable();
  const [indexable, { configuration: checkout, settings }] = await Promise.all([
    isStoreIndexable(),
    checkoutDetails(),
  ]);
  const shipping = settings?.shippingZones.find(
    (zone) => zone.country === "AE",
  );
  if (
    !settings ||
    !shipping ||
    !merchantFeedReady({
      indexable,
      checkoutEnabled: checkout.checkoutEnabled,
      taxRateBps: settings.taxRateBps,
      pricesIncludeTax: settings.pricesIncludeTax,
      shippingFeeMinor: shipping.feeMinor,
    })
  )
    throw new MerchantFeedUnavailable();
  return buildGoogleFeed({
    locale,
    base: getSiteUrl(),
    shippingFeeMinor: shipping.feeMinor,
    readPage: getCatalogPage,
  });
}
