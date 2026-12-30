# Arabian SouQ storefront audit • 30 December 2026

## Scope and baseline

The www homepage redirected to the hosted Arabic site, and /en reached English. The www sitemap had zero URLs, robots omitted the sitemap directive and /shop returned 404. The hosted destination had a separate sitemap covering two homes, twelve service pages and 44 detail URLs. The Next.js store has separate launch controls. The hosted release is an enquiry catalogue.

The original homepage placed destination and quantity tools ahead of a text catalogue. Detail pages offered WhatsApp and a multi-item draft but lacked a consistent catalogue header. Repeated service answers did little to distinguish gift needs. Existing strengths included bilingual links, home ItemList markup, country selection, tracking and explicit stock confirmation.

## Five UAE buying journeys

Samples cover page structure, public search results and visible controls. They do not establish rankings, conversion rates, crawl coverage or inclusion in AI answers. AEO means direct answers. GEO concerns verifiable facts that generative search can cite. AXO here covers agent-readable identity, options and actions.

| Sample | UI and SEO | AEO and GEO | AXO and application |
|---|---|---|---|
| [Al Haramain](https://shop.alharamainperfumes.com/uae/haramain-amber-oud-dubai-night-perfume-gift-set-edp-75ml-edp-30ml-deodorant-200ml.html) | Detailed pack title, reviews and specifications | SKU and delivery window are useful. Dubai Night title conflicts with Aqua Dubai prose and volume fields. | Cart available. Validate identity and size across all fields before providing a price feed. |
| [Swiss Arabian](https://uae.swissarabian.com/collections/giftsets-gifts/products/gpac151201) | Named dual pack in gift collection, product imagery, AED price | Notes and delivery sections answer separate questions | Cart attached to a named pack. Keep size next to the action. |
| [Ajmal](https://en-ae.ajmal.com/ajmal-royal-hajj-luxury-gift-set) | Occasion-led Royal Hajj product page with quantity and buying controls | Delivery estimate and low-stock quantity age quickly | Buy now and cart. Only display urgency backed by current inventory. |
| [Ahmed Al Maghribi](https://ae.ahmedalmaghribi.com/en/product-category/gift-sets) | Searchable gift category, filters and product names | The long editorial section is less useful for immediate selection than individual status labels | Out-of-stock controls distinguish availability. Place discovery above guidance. |
| [Emirates Pride](https://emiratespride.com/ae/product/dakhoon-set) | Named Dakhoon set, language and currency controls | Delivery threshold and stock status visible, options deferred to checkout | Add to bag. Put route confirmation near the action. |

## Upgrade sequence

1. Hosted release 5 moves discovery above planning, adds responsive layouts and labelled mood imagery, and extends search to English descriptions in both locales. Preserve destination and quotation tools. The build script expects the original export with the nine-panel accords.webp from release 5 added, plus Python and beautifulsoup4. Use a new output directory.
2. Improve category answers, pack titles, localized descriptions, Product entities and social metadata. No synthetic reviews, prices or stock claims. Validate serialized links, destination options and selected products. Product markup alone does not establish eligibility for shopping features.
3. Test 360, 390, 768 and 1440 px widths in both languages. Verify keyboard focus, filter reset, Arabic search, quotation quantity changes, destination preservation, WhatsApp drafts, tracking and comparison calculations. Check the external enquiry receipt with a controlled test account.
4. Consolidate the public origin once storefront ownership is settled. Resolve /shop and map localized paths, then align redirects, canonicals, hreflang, robots and sitemap with the active store. Check HTTP status and selected canonical for each submitted URL. Avoid submitting redirect-only URLs.
5. Match each reference to approved SKU photography and an inventory record. Confirm price, stock, returns, fulfilment and payment readiness before enabling purchase actions. Measure filter use, detail opens, quote submissions and confirmed orders separately. Compare organic clicks by locale and query and periodically sample cited sources for UAE gift queries.
