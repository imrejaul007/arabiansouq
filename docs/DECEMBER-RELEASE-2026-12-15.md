# Arabian SouQ release verification

This change set covers the 15 December search and commerce review. A successful build does not establish that the store can take orders.

## 1. Check the source and release

- Compare the approved GitHub main SHA with the deployment serving www.arabiansouq.online. Confirm the existing ReZ project and its production source before promoting a preview.
- Run npm ci, npm run format:check, npm run content:audit, npm run verify, npm run build and npm run seo:release. The release test uses loopback, an empty catalogue and no payment credentials. Use npm run seo:smoke against the public origin after release.
- Verify the old and new language URLs, canonicals, locale alternates, the sitemap, the answer feeds and their destination anchors. Check a draft, a sold-out item and an approved offer separately.
- The analytics migration was recovered from feature/store-analytics-8a5f8e4. Production already recorded 011_store_events.sql with the matching checksum. Never recreate its table or edit the recorded migration. On a new database use the existing migration runner and runtime grants.

## 2. Owner checks before checkout

Use the authenticated English or Arabic admin console and open Search & product readiness. These operations require real business records.

- Approve and publish contact, delivery, returns, privacy and terms in both languages. Include a monitored support channel, the seller identity, applicable delivery zones and charges, returns process and data handling choices.
- Count physical packs, confirm the individually sold SKU, unit, image, price and stock for each option. Reconcile components before approving any gift box. Keep illustrative designs out of offers, merchant feeds and inventory.
- Use test-mode payments to verify the quote, reservation, webhook, confirmation, cancellation and refund paths. Confirm the correct tax treatment and approved delivery zones. The owner readiness panel distinguishes eligibility for organic discovery from accepting orders.
- Verify the site and both feeds agree for every enabled pack. Run npm run seo:commercial only after checkout, shipping and feed eligibility are confirmed. A sold-out product must clearly show its availability and link to an enquiry with the right product and variant. Validate uploaded feeds and account diagnostics independently.

## 3. Storefront checks

- Compare the card amount with the selected weight on the product page. Test all-out-of-stock, only one in stock and explicit variant URLs. Check price, SKU, product image and language switch.
- Search for oud oil, دهن العود, عباية, perfume and bakhoor. Test a country-specific query too. Check that empty results and collection references point to real guides or an appropriate enquiry.
- Compare English and Arabic at 390 and 1366 pixels, including sticky actions, consent controls, keyboard navigation, zoom and contrast. Retest low-contrast labels on every background.
- Check the current deployment for recurring editorial read timeouts. Only short, interrupted publication reads retry once. Do not retry transaction writes or hide prolonged database failures.

## 4. Measure and expand

See [store analytics](store-analytics.md) for the consent and destination test matrix. Verify zero optional requests before consent and after revocation. Search events must not include free-text queries. Compare paid amounts with verified orders. Keep external tags off until partner disclosures and IDs have been confirmed.

Track impressions, selected canonicals, real-user vitals, qualified enquiries and paid orders by locale. Review source accessibility and support for factual claims. Sort the 105 CMS drafts by overlap with existing research and guides. Publish only reviewed, distinct answers. Activate city and international commercial routes with current service records, fees and item eligibility. Never infer fulfilment from a country example or city planning page.
