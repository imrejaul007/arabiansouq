# Arabian SouQ storefront comparison · 30 December 2026

Compared the public MHG Boutique reference with the Arabian SouQ static storefront. This is a layout audit. It does not certify identical pixels. Temporary local copies of reference markup and CSS were used for responsive comparisons with scripts and live form actions removed. Some lazy reference images stayed blank. No MHG source assets or templates are shipped. Measurements below are CSS pixels. The 390 and 1440 px frames available for the reference included a 15 px scrollbar.

| Area             | Reference observation                                                                      | Change and test                                                                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home, desktop    | Main begins at 173. Content width 1170. Wide banner ratio 2075 by 758.                     | Set announcement, masthead and navigation to 36, 96 and 41. Banner and five-column product row aligned in the comparison.                                                                       |
| Home, mobile     | Header ends at 86. Banner starts at 10,86 with a 355 by 444 area. Products begin near 555. | Replaced 70 px header with a 50 px header below the 36 px strip. Moved search beside the menu. Rechecked the first row at 555.                                                                  |
| Product          | Desktop heading begins near 858,248 with a 440 px buying column.                           | Set the purchase column to 37.6% of 1170 px. Added breadcrumbs, quantity buttons, description and terms. The reference gallery did not fully load, so its mobile height could not be validated. |
| Collections      | Three 370 px cards at desktop width. Two 170 px cards with a 15 px gap on mobile.          | Applied those column dimensions and portrait image areas. Kept category filtering and sorting available in the breadcrumb.                                                                      |
| Cart             | Dedicated cart and empty state                                                             | Added a separate cart route alongside the WhatsApp drawer. No payments or customer accounts.                                                                                                    |
| Search           | Desktop results and filters, mobile results in two columns                                 | Added dedicated search and saved-item routes. Controls remain above results rather than in a permanent sidebar.                                                                                 |
| Customer service | Text-led pages including shipping, returns, privacy and terms                              | Used shared readable text layout and Arabian SouQ policies. No competitor delivery or instalment promises.                                                                                      |

The second multi-template measurement tab timed out. The side-by-side checks were representative. The page inventory records static checks, not a screenshot diff of each page. Operational differences include favourites in place of sign-in, enquiry-only ordering, and the existing trade tools. Country-specific MHG stores, awards, loyalty and third-party financing are outside this build.

## Catalogue

The price register uses the existing estimates for 139 options, plus six RASM AL RIH 50 ml references at AED 499, eight The Atom 100 ml references at AED 110.14, Whiff Him and Her at AED 69, Whiff Couple at AED 99 and four NAYELOR 50 ml references at AED 49. These are brand reference prices for quotation, not approved binding offers. Just Us remains on enquiry. Do not infer inventory from these values. The 21 imported brand images are renders. Supplier component photos and style references do not prove complete gift sets or current batches. See inventory.csv for outstanding evidence by SKU.

## Verification

All 161 options were exercised using the production option handler at 390 and 1440 pixels in English and Arabic. The harness replaces the main element in a shared frame for each product. It checks horizontal overflow, zero quantity rejection, quantity three, SKU, price where present and generated WhatsApp drafts. It does not send messages. Static checks cover every route, local links, image paths, canonicals, sitemap membership, JSON-LD parsing and direct order links. Search indexing remains restricted for unconfirmed designs and private browser-state pages.

## Release 10 · 30 December 2026

Rechecked all 94 names online. The new online-review.csv records the exact lookup, matching sources where available and unresolved commercial details. Searches alone do not authenticate a photograph. Nine Al Mutalib reference amounts were visible in indexed results. The origin storefront returned HTTP 402 during direct checks. Do not treat those figures as current stock or proof of the selected weight.

Just Us publishes a preview at https://just-us-gifts.work848984.chatgpt.site/ with five concept images, Whiff Him and Whiff Her in 30 ml sizes, and a personal note. The branded images now replace the scent tile. The quote uses AED 69 per bottle for comparison. The complete box has no verified price. Keep the shopping cart total on enquiry for this line. The photo request links include quantity, option and identifier and never send a message automatically.

The follow-up reference run measured nine templates at both widths (home, product, collection, returns, cart, search, privacy, terms and delivery). Reference main content starts at 86 px on mobile and 173 px on desktop. Measured product column widths were 355 and 440 px, collection card widths 170 and 370 px and search result widths 170 and 290 px. The updated search has a 210 px desktop filter column, 30 px gap and three result cards. The footer uses collapsible groups on mobile. No external newsletter signup, store accounts or instalment promotions are simulated.

The 234-page responsive check loads each page's body into the same browser frame for each width and measures header height and horizontal overflow. It is not an image comparison of every page. Use the separate option harness for the production SKU, quantity and draft checks. The two layouts retain different text, imagery, ordering terms, trade tools and branded features.

## Gallery and pricing checks · 30 December 2026

Thirty gift listings now use the reviewed supplier mappings for the selected SKU. The 39 component references include repeated photographs across different sets. A thumbnail changes the active photograph and its caption. Selecting another option resets the gallery, while changing quantity preserves the active view. The catalogue feed keeps component references separate from the complete item.

The static checks verified all 234 generated pages, the 161 option amounts or enquiry flags against inventory.csv, and the initial galleries and order links in both languages. The register records estimates. It does not establish a current sale price. Just Us still needs a boxed quote and 89 listings need complete product photographs.

The updated browser harness exercises each thumbnail as well as quantity and WhatsApp drafts. Browser disconnects prevented confirmation of the complete responsive run for this release. Exact visual parity remains open.

## Release 12 · 30 December 2026

Desktop product cards now include a separate quick view at the leading edge. The reference uses 36 px round controls with a 10 px offset. The compact layout retains a 30 px save control. Search selects the first option inside the specified price band and uses its price, picture and SKU for sorting, preview and product links. Product pages accept a matching sku parameter and otherwise keep the default selection.

Run node verify-options.cjs PATH_TO_DIST from this directory to exercise all 161 options in English and Arabic using a simulated document. This covers the production filter, quick view handler, quantity, amount, product links and WhatsApp drafts. No message is sent. The static checks covered all 234 routes. The browser returned ten successful mobile layout checks using lightweight placeholders before repeated session failures. Full desktop and mobile pixel comparisons are still outstanding.

The 89 searches in photo-review-12.csv exclude the existing storefront to avoid circular evidence. Returned domains are unverified leads. The Just Us brand page still describes a gift box concept, with no confirmed total. The Al Mutalib retail site returned HTTP 402. The public matches did not establish additional finished-item photographs or approved pack prices.

## Release 13 · 30 December 2026

The Just Us price has changed since the earlier reports. The LULVY offer for LULVY-JUST-US-COUPLES-GIFT-BOX lists AED 49 for the two 30 ml bottles as a boxed set. This replaces the earlier individual bottle calculation. price-sources.csv records the 21 exact LULVY offer matches, including Just Us. The Majlis offer could not be rechecked and retains its previous brand estimate. All 161 options have estimates, subject to WhatsApp confirmation. The source labels its product images as illustrations. No additional finished-product photographs were established for the outstanding 89 listings.

The five-page geometry run finished 468 checks with zero exceptions across 234 pages at 390 and 1440 pixels. It measured header height, product or listing column width where present, horizontal overflow and footer order. It uses the built markup and CSS with measured WebP dimensions in place of image downloads. A separate run loading the actual pages with images reached 75 mobile checks before browser recovery interrupted it. All 124 WebP files decoded successfully. Neither check establishes full screenshot parity. The reference page heading styles and mobile product title size were updated. The footer now adapts its controls on screen size changes. English and Arabic option tests exercise WhatsApp drafts without sending messages.

## Release 14 · 30 December 2026

Added Poppins Latin under the SIL OFL, adjusted mobile collection spacing and card typography, and restored the language link attributes required by the buyer enquiry script. Both language variants use the same header generator. The storefront keeps WhatsApp ordering and the option to ask for current photography. Card payments remain off.

The price register now includes Majlis at AED 499. The 22 matched LULVY offers include Just Us at AED 49 for the pair. The option tests cover 161 prices in each language. A match against the internal register alone does not verify the selling price with a supplier. The image evidence is unchanged. Supplier photographs cover five listings and the other 89 still need product-specific photographs.

For full-page JPEGs, install Playwright Chromium and Pillow. Run python capture.py DIST EMPTY_OUTPUT, optionally setting CHROMIUM to a browser executable. The script visits local build files in groups of five at 390 × 844 and 1440 × 900. Resume only against an identical build. Check that there are 234 JSON records per viewport. A JPEG without its validation record is incomplete. The output measures geometry and page health. Differences in gallery content, order actions, text and footer services remain when compared with MHG Boutique.

## Release 15 · 30 December 2026

Production now has a full-width feature, revised product columns, compact product card spacing, a perfume carousel and a bilingual gift advice form that hands off to WhatsApp. Checkout and Stripe settings are unchanged. The custom domain redirects to the public Arabic page. The English home page is the production host root.

Use python capture.py DIST OUTPUT --live to load the public site directly at 390 and 1440 pixels. DIST supplies the HTML route names. Browser navigation must reach the exact production URL with status 200 and the current footer and stylesheet. No local HTML or assets are injected. Use an empty directory per deployment, and resume with the same OUTPUT only while production is unchanged. Long pages are captured in 2400-pixel slices. Only JPEGs with a corresponding validation record count. WIDTH can select a single width. The managed HTTPS proxy requires an exception for browser certificate validation in this public, read-only test.

The fresh LULVY structured offers match all 22 source SKUs and amounts. NAYELOR's source describes concept artwork. Keep the current 89 non-photographic or reference-only listings marked until finished product images are available.
