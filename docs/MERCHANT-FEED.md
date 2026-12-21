# Native Google Merchant feed

The implementation exposes `/feeds/google/en` and `/feeds/google/ar` on the configured public production origin. Both are read-only RSS 2.0 XML routes. This creates the feed capability; it does not create a Merchant Center account, claim a domain, enable free listings, or confirm item approval.

## Publication checks

The route returns HTTP 503 with `Retry-After: 300` and `Cache-Control: no-store` until all of these are true:

- The deployment passes `launchReady()`; previews remain blocked.
- The native store is commercially indexable, including published sales policies and at least one genuine, publicly saleable product.
- Checkout is enabled and merchant settings contain an actual AE shipping zone and fee.
- The catalogue and checkout use the same tax-inclusive product and shipping amounts. A positive tax rate requires the explicit `pricesIncludeTax: true` setting. Historical tax-exclusive pricing stays blocked. A zero tax rate is accepted only as the merchant's actual configuration; do not change tax treatment to activate the feed.
- At least one eligible real SKU has a localized product name and description, a genuine catalogue photo, a positive price, and an actual SKU.

Configured database errors, invalid/repeated pagination, a duplicate product/variant identity, product slug or nonblank merchant SKU (including across pages), an export above 2,000 products, or a document above 4 MB also return 503. The route builds the complete export before responding, so a mid-export failure cannot publish a partial success. Invalid locales return 404. Success responses are XML, remain uncached, and carry `X-Robots-Tag: noindex, nofollow`.

## Item mapping

| Feed field                                 | Native source                                                                                      |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `id`                                       | Stable variant UUID, identical in both language feeds                                              |
| `title`, `description`, `brand`            | Merchant's localized product, selection and brand fields                                           |
| `link`                                     | Exact product URL with `?variant=<variant UUID>` preselected                                       |
| `canonical_link`                           | Parent product canonical URL                                                                       |
| `image_link`, `additional_image_link`      | Exact optional variant photo; otherwise genuine shared product photos. Concept images are excluded |
| `price`, `availability`                    | Same public variant DTO used by the product page, including component-derived gift stock           |
| `shipping`                                 | Actual configured AE shipping fee; no invented delivery speed                                      |
| SKU detail                                 | Actual merchant SKU; never copied into GTIN or MPN                                                 |
| `item_group_id`, `item_group_title`        | Parent product UUID and localized product name when variants are distinguishable                   |
| `variant_option`                           | Actual visible selection and/or complete varying merchant attributes                               |
| `size`, `color`, `material`, other details | Explicit optional variant attributes, never inferred from a title or free-text selection           |

Out-of-stock public SKUs remain in the feed with the correct availability. Samples, internal packaging/component SKUs and zero-priced entries are excluded upstream. A fixed gift set exports its own sale SKU and total price, not separate internal stock rows. Multi-variant products with ambiguous labels and no distinct verified attribute combinations are withheld until corrected.

## Merchant work before submission

Review the real catalogue in both languages, select each variant URL, and confirm that its displayed photo, SKU, price, stock and cart selection agree. In the product editor, open **Photo for this option** to paste an approved image URL or upload a real JPG, PNG or WebP photograph through the existing authenticated media service. Save the product to apply it. **Use product photos instead** clears the override. Only approved image sources pass validation; uploading a photo does not publish the product.

The optional `VariantAttributes.image` is stored in the existing variant attributes JSONB. The selected variant uses this photo on its product page, in Open Graph/Twitter metadata, in its structured data and in its feed item. Cards and bag display also use the selected option's photo. With an override, only that exact photo is used; unrelated shared-gallery images are not added to the variant feed. Without an override, the variant uses the approved shared product photos. Verify that this fallback accurately represents the option before submitting it. This release supports one photo per variant, plus the existing shared gallery; it does not invent imagery or infer a colour-to-photo mapping.

This release does not invent GTINs, manufacturer part numbers, condition, reviews, transit times, or an `identifier_exists=false` assertion. Add verified manufacturer identifiers and any applicable apparel fields before submitting products that require them. Products sold used or refurbished need an explicit condition field before those items can be represented appropriately. A component inventory recipe alone does not establish Google's `is_bundle` definition, so that claim is not inferred.

After catalogue and pricing checks pass, configure the appropriate language data sources and UAE destination in the merchant account, verify/claim the final domain, supply the merchant's shipping and return information, and review Google's item diagnostics. Feed success is a technical check, not a guarantee of acceptance or visibility.

## Product-page structured data

Product pages describe the selected actual SKU and its exact variant URL. `ProductGroup` is emitted only when complete, merchant-entered size, colour or material values uniquely distinguish every variant and each variant has a unique SKU. Other products retain the selected-SKU `Product`; volume, weight, length and finish remain truthful additional properties. The parent page remains the canonical URL for the group. No ratings or product identifiers are fabricated.

## Verification and source references

Automated coverage in `tests/google-feed.test.ts` verifies pagination, bilingual stable IDs, exact links/prices/availability, XML escaping, gift sale versus internal stock, variant-photo isolation, sample/image/SKU exclusions, readiness gates and retryable failures. `tests/seo-launch.test.ts` verifies the actual SKU schema, attribute-based grouping and safe fallback for incomplete or ambiguous dimensions. `tests/variant-images.test.ts` verifies approved URL validation, exact photo selection, shared fallback, per-SKU structured images and bag restoration/refresh.

Google specifies the XML namespace and feed fields, requires price consistency with the landing page and checkout, and requires VAT/GST in prices outside the US and Canada. Product groups need truthful identifying dimensions and directly selectable variants. Review current requirements when submitting the live catalogue:

- [Product data specification](https://support.google.com/merchants/answer/7052112?hl=en)
- [Price requirements](https://support.google.com/merchants/answer/6324371?hl=en)
- [RSS 2.0 product data](https://support.google.com/merchants/answer/12631822?hl=en)
- [Custom variant options](https://support.google.com/merchants/answer/17085214)
- [Identifier exists](https://support.google.com/merchants/answer/6324478)
- [Product variant structured data](https://developers.google.com/search/docs/appearance/structured-data/product-variants)
