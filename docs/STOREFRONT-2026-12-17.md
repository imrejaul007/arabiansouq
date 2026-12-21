# Arabian SouQ storefront review, 17 December 2026

## Starting point

The public deployment served fa75138. GitHub main was 12 commits ahead at 3faaa90. The public native database was reachable. The commerce status endpoint reported disabled checkout and an empty list of delivery countries. Both public items were out of stock across the four displayed weights per item. The database also contained 52 active samples and 25 drafts, all with zero sellable stock. The five collection landing pages had no images in their main content. The product list and default detail option disagreed on both starting prices.

| Item                | Lowest reference pack | Previous direct landing | Photo evidence                         |
| ------------------- | --------------------- | ----------------------- | -------------------------------------- |
| Zura Yaumi          | 12 g, AED 125         | 120 g, AED 900          | One original 1200 × 1200 product image |
| Seyufi Salla Naqwah | 12 g, AED 200         | 250 g, AED 2,500        | One original 1200 × 1200 product image |

The public review sampled 27 routes and search combinations per language, including shop, all collections, both products, three houses, gift planning, customer policies, basket and checkout. All 54 page requests and 29 distinct image requests at the tested sizes returned HTTP 200. Responses alone do not establish that an item can be sold.

## Changes and checks

- The homepage and collection pages distinguish catalogue references from available pieces. English and Arabic enquiry forms carry the selected name, weight and SKU. Links from the bag return to the selected pack.
- The primary product image uses the merchant upload. The two exact upload URLs have byte-identical WebP backups. A new upload bypasses the old backup. The viewer shows the full uncropped item and offers enlargement with a keyboard-accessible close control.
- The hero, five department cards, house directory, 16 individual demo concepts and 20 gift designs have new editorial artwork. Design previews have no approved contents, stock or offer. Each gift illustration was reviewed against its numbered composition. No new artwork is evidence of physical inventory.
- The owner readiness check discounts duplicates of the primary image when counting other photographs. The asset tests check both original file digests, reject concept substitutions, and detect missing or duplicated editorial images.

## Commercial decisions still required

1. Reconcile the active product records with warehouse counts for 12 g, 60 g, 120 g and 250 g. Confirm the final price per SKU and current batch. Collect additional views of the actual packaging, labels and contents. The Al Mutalib UAE product pages returned HTTP 402 during the review. No new source price or inventory was imported.
2. Before activating apparel, jewellery, fragrance or gifts, supply the approved variants, bilingual specifications, physical photographs, sale amounts and counts. Confirm garment measurements and jewellery composition where applicable. Check component stock against the actual assembled boxes.
3. Complete the seller identity and monitored support channel, delivery coverage, charges, return terms, privacy notice and sale terms in both languages. Confirm tax treatment and activate only approved delivery zones.
4. Verify the payment and webhook configuration through a test transaction, cancellation, refund and reservation release. Check the two merchant feeds against the final selected packs after commercial activation.

No merchant data, payment credentials, prices, DNS or sales flags were changed in this release. The bilingual Ramadan editorial check covers 105 pairs. Its 105 English length warnings remain a separate editorial review.
