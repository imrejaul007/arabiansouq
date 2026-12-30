# Arabian SouQ storefront comparison · 30 December 2026

Compared the public MHG Boutique reference with the Arabian SouQ static storefront. This is a layout audit. It does not certify identical pixels. Temporary local copies of reference markup and CSS were used for responsive comparisons with scripts and live form actions removed. Some lazy reference images stayed blank. No MHG source assets or templates are shipped. Measurements below are CSS pixels. The 390 and 1440 px frames available for the reference included a 15 px scrollbar.

| Area | Reference observation | Change and test |
| --- | --- | --- |
| Home, desktop | Main begins at 173. Content width 1170. Wide banner ratio 2075 by 758. | Set announcement, masthead and navigation to 36, 96 and 41. Banner and five-column product row aligned in the comparison. |
| Home, mobile | Header ends at 86. Banner starts at 10,86 with a 355 by 444 area. Products begin near 555. | Replaced 70 px header with a 50 px header below the 36 px strip. Moved search beside the menu. Rechecked the first row at 555. |
| Product | Desktop heading begins near 858,248 with a 440 px buying column. | Set the purchase column to 37.6% of 1170 px. Added breadcrumbs, quantity buttons, description and terms. The reference gallery did not fully load, so its mobile height could not be validated. |
| Collections | Three 370 px cards at desktop width. Two 170 px cards with a 15 px gap on mobile. | Applied those column dimensions and portrait image areas. Kept category filtering and sorting available in the breadcrumb. |
| Cart | Dedicated cart and empty state | Added a separate cart route alongside the WhatsApp drawer. No payments or customer accounts. |
| Search | Desktop results and filters, mobile results in two columns | Added dedicated search and saved-item routes. Controls remain above results rather than in a permanent sidebar. |
| Customer service | Text-led pages including shipping, returns, privacy and terms | Used shared readable text layout and Arabian SouQ policies. No competitor delivery or instalment promises. |

The second multi-template measurement tab timed out. The side-by-side checks were representative. The page inventory records static checks, not a screenshot diff of each page. Operational differences include favourites in place of sign-in, enquiry-only ordering, and the existing trade tools. Country-specific MHG stores, awards, loyalty and third-party financing are outside this build.

## Catalogue

The price register uses the existing estimates for 139 options, plus six RASM AL RIH 50 ml references at AED 499, eight The Atom 100 ml references at AED 110.14, Whiff Him and Her at AED 69, Whiff Couple at AED 99 and four NAYELOR 50 ml references at AED 49. These are brand reference prices for quotation, not approved binding offers. Just Us remains on enquiry. Do not infer inventory from these values. The 21 imported brand images are renders. Supplier component photos and style references do not prove complete gift sets or current batches. See inventory.csv for outstanding evidence by SKU.

## Verification

All 161 options were exercised using the production option handler at 390 and 1440 pixels in English and Arabic. The harness replaces the main element in a shared frame for each product. It checks horizontal overflow, zero quantity rejection, quantity three, SKU, price where present and generated WhatsApp drafts. It does not send messages. Static checks cover every route, local links, image paths, canonicals, sitemap membership, JSON-LD parsing and direct order links. Search indexing remains restricted for unconfirmed designs and private browser-state pages.
