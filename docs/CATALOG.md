# Arabian Souq catalogue and content

## Current collection is a preview

The application includes 16 **design sample** products. They are not an assertion of actual stock, approved formulas, authentic product photography or commercial availability. Every product has `sample: true`, every variant has `available: false`, and no variant contains a provider ID. AED prices are indicative layout data, not approved offers. The storefront must identify the collection as a preview and keep paid ordering disabled until a production catalogue and provider are connected.

The catalogue spans four fragrance concepts, two oud/bakhoor concepts, four fashion concepts, three jewellery concepts and three mixed gift concepts. Editorial images illustrate a category mood. They must not be presented as verified photographs of the named SKU.

The Arabic display names below are draft transliterations or display choices, pending owner approval:

| Brand ID       | English      | Arabic draft |
| -------------- | ------------ | ------------ |
| `al-mutalib`   | Al Mutalib   | المطالب      |
| `10-stone`     | 10 Stone     | 10 ستون      |
| `al-rida`      | Al Rida      | الرضا        |
| `arabian-souq` | Arabian Souq | السوق العربي |

`wordmark` is plain text. It is not a reconstruction of the Al Mutalib logo. The owner's approved intertwined ribbon/double-loop emblem must be supplied as an actual asset before it is applied to any packaging or product image. Do not replace it with a falcon or an invented emblem.

## Data contract

`src/lib/catalog.ts` exports:

- Types: `Locale`, `Localized`, `BrandId`, `CategoryId`, `Product`, `Brand`, `Category`.
- Data: `products`, `brands`, `categories`.
- Helpers: `getProduct(slug)`, `getBrand(id)`, `localize(value, locale)`, `formatPrice(value, locale)`, `isLocale(value)`.

`formatPrice` uses `Intl.NumberFormat` for Arabic or English UAE formatting and AED. It is display-only, not a tax calculation, currency conversion or price authority. Production order pricing must come from the commerce provider.

Product IDs identify stable internal sample records. Slugs are storefront route identifiers. Variant IDs are distinct. No `shopifyVariantId` is fabricated. Gift `components` refer to product IDs and quantities; these references describe a proposed bundle only. Production fulfilment needs an actual bundle mapping to provider variants, inventory reservations and the approved return policy.

`notes` values in these previews describe a creative mood. They are not confirmed ingredients, scent formula components or performance claims. Jewellery records deliberately avoid claims about precious metals, gemstone identity, purity, plating, certification or hypoallergenic properties. Fashion records do not invent fabric composition or garment measurements. Oud records do not invent species, treatment, grade, provenance or lot verification.

## Localisation

`src/lib/i18n.ts` exports `locales`, `defaultLocale`, `Locale`, `Localized`, `isLocale`, `dictionaries`, `Dictionary` and `getDictionary(locale)`.

Arabic is the default locale. Both languages include navigation, search, collection filters, price labels, bag labels and preview notices. Arabic document direction must be set on the HTML element with `lang="ar" dir="rtl"`; English uses `lang="en" dir="ltr"`. Use CSS logical spacing and isolate mixed-script SKU/phone/price text where appropriate. Switching language should preserve the current product/category and chosen variant when an equivalent exists.

## Journal content

`src/lib/editorial.ts` exports `Guide`, `guides`, `getGuide(slug)` and `getGuidesForCategory(category)`.

Six original bilingual guides cover gifting, fragrance selection, clothing fit, jewellery choices, welcoming guests and Ramadan gift planning. Each guide provides a title, excerpt, category, image, approximate reading time and sections with localised headings and paragraphs. `relatedProducts` contains **product slugs**, not IDs, and can be passed to `getProduct`.

The guides describe shopping decisions and the preview experience. They do not establish product-specific materials, performance, origin, current prices or delivery promises. `sample: true` indicates their association with the preview collection. They may be published as reviewed editorial content after the linked real products and operational terms are confirmed.

## Required production replacement

1. Import approved product and variant records from the production commerce provider, including real stable IDs and sellability. Do not make sample records purchasable by toggling a flag alone.
2. Replace illustrative prices with server-authoritative selling prices and confirmed tax handling.
3. Supply actual product photographs with the exact approved brand assets and usage rights.
4. Verify required fields by category: fragrance composition and size; oud lot/provenance/treatment data; jewellery materials, size and care; garment fabric, measurements and care.
5. Approve native Arabic and English product names, descriptions, specs, stock messages, returns and delivery terms.
6. Connect each gift to actual component variants and implement reliable stock consumption. Display the final included items and packaging unambiguously.
7. Enable checkout only after real inventory, payment, shipping, confirmation, cancellation and refund flows pass end-to-end checks.
8. Generate `Product`/`Offer` markup and merchant feeds only from verified live data. Do not publish the sample prices as real offers or mark preview variants in stock.

Until those steps are complete, product pages may be browsed and filtered as a collection preview; there must be no successful live purchase flow for sample items.
