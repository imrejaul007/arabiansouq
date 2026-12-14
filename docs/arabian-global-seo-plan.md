# Arabian Global SEO Plan

Arabian SouQ · 6 December 2026 · English and Arabic · native Next.js and PostgreSQL

## Starting position and goals

The 6 December audit of main at 6cccad8 found 292 discoverable sitemap entries, all returning 200 with self canonicals. None were product, brand or collection paths. Both shops and five English collection pages requested noindex. Both Google feeds returned 503. Of 48 research queries, including one site diagnostic, 441 results contained no arabiansouq.online links. Retrieval order cannot establish consumer ChatGPT rankings. Keep search eligibility, observed index coverage, referrals and paid orders separate.

Start with Abu Dhabi gifting and mixed-house boxes. Give Al Mutalib, Al Rida and 10 Stone distinct retail destinations. Resolve confusion with similarly named sites through verified seller details. Never promote sample records, unsupported destinations or unapproved policies. Timings below are planning estimates. Advance by evidence.

## 1. Commercial readiness and diagnostics

- [ ] **Owner + operations · P0 • days 1–3** — Publish contact, delivery, returns, privacy and terms through the native admin after review. All five public English pages currently say noindex. See `src/lib/content-store.ts • salesPolicySlugs, salesPoliciesPublished`. Verify seller identity, working contact, rates, exclusions, refunds and privacy in both languages. Confirm published flags and rendered text.
- [ ] **Merchandising · P0 • days 1–7** — Replace preview inventory with genuine SKUs. Start with oud oil, chips, attar and complete gift sets, then garments and jewellery. See `src/lib/site-indexing.ts • hasIndexableProducts`. Active brand and product, non-sample, both names and a sellable variant. Check stock, approved price, photos and bundle components. Preserve sample exclusions.
- [ ] **Engineering · P0 • days 1–7** — Inspect launch, database and policy checks separately in owner diagnostics. A failed store check suppresses commercial pages across categories. See `src/lib/site.ts + site-indexing.ts + catalogue-seo.ts`. Record failing condition and alert on regression. Test policy withdrawal and sold-out cases. Keep preview deployments blocked. Review global suppression during temporary stockouts.
- [ ] **Commerce QA · P0 • week 1** — Test AE zone, fee, payment, confirmation, refund and stock decrement with controlled orders. See `src/lib/commerce/settings.ts + inventory.ts`. Match totals and availability across listing, selected variant, cart and receipt in both languages. Test out-of-stock bundle component.
- [ ] **Search engineer · P0 • week 1** — Recheck commercial sitemap inclusion once eligible. Current 292 entries contain no products, collections or brands. See `src/lib/published-sitemap.ts + sitemap-data.ts`. Diff XML against eligible database records by locale. Require 200, self canonical and indexable. Exclude samples, cart and arbitrary filters. Submit sitemap to Google and Bing.
- [ ] **Merchant operations · P0 • week 1** — Both Google feeds returned 503. Diagnose eligibility, tax, images, checkout and export errors independently. See `src/lib/google-feed.ts + merchant-feed.ts + docs/MERCHANT-FEED.md`. Both feeds return valid XML with matching stable IDs and accurate selected variants. Check Merchant Center diagnostics and approvals separately. Monitor 40-page and 4 MB limits.
- [ ] **Analytics · P0 • week 1** — Capture baseline before release. Verify Google Search Console domain ownership, Bing Webmaster Tools and server access logs. See `scripts/audit-public-seo.mjs + owner SEO dashboard`. Inspect home, guide, shop, collection, product and city in each language. Record selected canonical, last crawl and exclusion. Check verified OAI-SearchBot requests for challenge or 403 responses.

## 2. Product discovery and bilingual collections

- [ ] **Engineering · P1 • week 2** — Add curated child collections for oil, chips, bakhoor, attar, abaya, jalabiya and jewellery types with real choice. Current catalogue defines five broad families and excludes type filters from indexing. See `src/lib/catalog.ts + browse.ts + [locale]/collections/[category]/page.tsx`. Use stable clean routes, translated intro, products, breadcrumbs, parent links and sitemap entries. Keep sorting and arbitrary combinations excluded. Test next links and deep product discovery.
- [ ] **Product team · P1 • week 2** — Inspect product structured data and variant URLs after launch. Existing code builds canonical and alternate links and suppresses samples. See `[locale]/products/[slug]/page.tsx + src/lib/product-seo.ts`. Validate visible price, currency, stock, SKU, images, brand and variants against rendered markup and feed. Run rich result tests. Include genuine reviews only.

## 3. Gift decisions and answer quality

- [ ] **Editorial · P1 • week 2** — Convert recipient and occasion guides into shopping paths. Begin with sister, mother, family, hosts, Eid and Ramadan. See `src/lib/gift-guides.ts + [locale]/gifts/[intent]/page.tsx`. Each has a direct answer, alternatives, actual item links, total and fallback. Keep guides useful during stockouts. Track guide-to-product clicks.
- [ ] **Merchandising · P1 • week 2** — Reconcile the editorial AED 250 guide with dynamic budgets of 50, 100, 200, 300, 500 and 1000. See `src/lib/budget-pages.ts + shopping.ts`. Keep one 250 destination. Dynamic pages require three distinct eligible products. Test strict under versus inclusive limits and disclose delivery.
- [ ] **Corporate sales · P1 • weeks 2–3** — Publish filled-box examples, quantity bands, artwork proof steps, lead times, split delivery and quote turnaround. See `/corporate-gifting + src/lib/gift-enquiries.ts`. Test a 100-box bilingual request end to end. Track qualified enquiries and quote acceptance. Distinguish packaging-only prices.
- [ ] **Editor · P1 • weeks 3–4** — Review overlapping chips versus bakhoor, Ramadan cards and Abu Dhabi guides. Assign one primary answer per question. See `/journal/oud-chips-and-bakhoor + /research/oud-chips-vs-bakhoor`. Compare queries, links and content. Separate practical examples from reference definitions or merge with 301, update internal links, alternates and sitemap. Avoid automatic deletion.
- [ ] **Arabic editor · P1 • weeks 3–4** — Write native Gulf answers, including دهن العود، دخون، بخور، عباية، مخوّر and هدايا العيد. Distinguish different products. See `src/lib/i18n.ts + localized pages`. Review RTL, Arabic numerals, search aliases and bilingual switch on mobile. Use synonyms within the appropriate page.

## 4. Local coverage, trust and performance

- [ ] **Local operations · P1 • weeks 2–3** — Activate Abu Dhabi then Dubai once service is confirmed. City indexing depends on current bilingual approval, AE shipping, checkout and stock. See `src/lib/destination-coverage.ts + shopping.ts`. Set accurate coverage and expiry. Verify city robots and XML. Add expiry alert. Isolate invalid dates per city so one malformed record cannot clear all coverage.
- [ ] **Brand + PR · P1 • weeks 3–4** — Resolve name ambiguity with the .ae business. Cite verified seller details and link actual houses to relevant gift collections. See `/about, /contact, /brands`. Align names, logo and verified social profiles. Seek genuine supplier attribution, independent reviews and local gift coverage. Disclose related sites. Avoid network-wide duplicate articles.
- [ ] **Performance QA · P1 • week 4** — Measure mobile field performance separately by template and locale. No speed failure inferred from HTML. See `Home, guide, category, variant and checkout`. Baseline real user p75 LCP, INP and CLS. Target ≤2.5 s, ≤200 ms and ≤0.1. Check image sizing, RTL shifts and interaction latency before and after.

## 5. International delivery and localization

- [ ] **International operations · P2 • days 31–60** — Separate overseas sender to UAE from export. Pilot Saudi Arabia and one demand-supported GCC route. Settings accept country zones but currency is AED and city coverage is UAE-specific. See `src/lib/commerce/settings.ts + destination-coverage.ts + google-feed.ts`. For each SKU and destination verify carrier acceptance, documents, fees, duties responsibility, time, returns and a checkout test. Withhold unsupported offers.
- [ ] **Engineering + translation · P2 • days 45–75** — Introduce country-aware eligibility and delivery information before additional languages or currencies. Keep global English and Arabic defaults. See `[locale]/locations/[[...place]] + src/lib/site.ts`. One distinct page per supported market where buyer facts differ. Use reciprocal regional alternates only for equivalents. Match checkout currency and feeds. Avoid mass city copies.

## 6. Measurement and expansion

- [ ] **Growth lead · P2 • days 60–90** — Select next market using qualified demand, fulfilment reliability and margin. Re-run the prompt set and inspect converting landing pages. See `Queries, Results and measurement sheets`. Compare rolling 28 days with prior period and seasonal context. Expand only where delivery works and attributable orders or qualified leads justify cost.

## Release and rollback

Commit each phase separately. Run the automated tests, type checks and production build. Check both languages on production. Compare sitemap additions and removals with the intended release. If unpublished offers leak, withdraw affected records immediately. Revert the responsible change and repeat the checks. Record deployment SHA, date and observed results. A passing build does not complete merchant or search verification.

Measure weekly by page family, country and language. Track eligible URLs, indexed URLs, approved feed items, nonbrand clicks, guide-to-product visits, completed orders and qualified quotes. For AI visibility repeat each non-diagnostic prompt three times in fresh search sessions. Record model, date, location, cited URLs and explicit recommendations. Report counts and denominators separately for branded and generic prompts. Compare rolling 28-day windows and annotate Ramadan timing.

## Keyword ownership

Use these as sections or curated destinations when inventory supports them. Consolidate overlapping intent. Avoid creating every possible combination of recipient, city and budget.

| Topic       | English                                                    | Arabic                                     | Destination                             | Evidence                                                                                      |
| ----------- | ---------------------------------------------------------- | ------------------------------------------ | --------------------------------------- | --------------------------------------------------------------------------------------------- |
| Oud oil     | dehn al oud, dahn al oudh, pure Hindi oud oil price per ml | دهن عود هندي أصلي، سعر تولة دهن العود      | collections/oud → oil                   | Origin evidence, dilution, lot, measured volume and price. Never assume weight equals volume. |
| Wood        | agarwood chips, oud wood for majlis, 12g vs 60g            | خشب عود للمجلس، عود هندي للبخور            | collections/oud → chips                 | Real lot photos, net weight, treatment and pack comparison.                                   |
| Incense     | bakhoor, bukhoor, dukhoon for home                         | بخور إماراتي، دخون للبيت                   | collections/oud → bakhoor               | Explain prepared incense versus plain chips. Show contents and format.                        |
| Perfume oil | attar, ittar, alcohol free perfume oil                     | عطر زيتي، عطر بدون كحول                    | collections/fragrance → attar           | Composition, scent family, application format and sample availability.                        |
| Spray       | Arabian perfume for men, women's musk, unisex oud spray    | عطر عربي رجالي، مسك نسائي، عطر عود للجنسين | collections/fragrance                   | Format, concentration, size and actual notes. Avoid untested longevity promises.              |
| Abaya       | open abaya, black closed abaya, abaya length by height     | عباية مفتوحة، عباية سوداء، طول العباية     | collections/fashion → abayas            | Length chart, opacity, sleeve, lining, model height, exchange.                                |
| Jalabiya    | Eid jalabiya, Emirati dress, Ramadan kaftan                | جلابية عيد، جلابيات رمضان، مخور إماراتي    | collections/fashion → jalabiyas         | Show fabric, fit and distinct regional cuts. Split only stocked styles.                       |
| Jewellery   | Arabic necklace, bracelet gift, ring size                  | عقد عربي، هدية إسورة، مقاس الخاتم          | collections/jewellery                   | Metal, finish, dimensions, sizing, care and packaging. Hold unavailable types.                |
| Tasbih      | misbaha gift, prayer beads set for father                  | سبحة هدية للأب، مسبحة رجالية               | collections/gifts → tasbih              | Count, material, cord, case and ready date.                                                   |
| Mixed boxes | abaya and attar gift, jewellery and perfume hamper         | بوكس عباية وعطر، هدية مجوهرات وعطر         | collections/gifts                       | Exact items, size options, component stock and gift exchange.                                 |
| Custom      | build your own Arabian gift box                            | صمم بوكس هديتك                             | gift-builder                            | Live total, alternatives, card preview and dispatch time.                                     |
| Seasonal    | Ramadan gifts Abu Dhabi, iftar host gift                   | هدايا رمضان أبوظبي، هدية عزيمة فطور        | ramadan-gifts                           | Show family, host and company options with dates and availability.                            |
| Eid         | Eid al Fitr gift, Eid al Adha gifts for parents            | هدايا عيد الفطر، هدية عيد الأضحى للوالدين  | gifts/eid                               | Separate occasions in sections and refresh deadlines annually.                                |
| Recipient   | gift for sister who dislikes perfume                       | هدية لأختي ما تحب العطور                   | gifts/for-sister                        | Show jewellery or clothing and a size-free alternative.                                       |
| Budget      | gifts under AED 250 including delivery                     | هدايا بحدود ٢٥٠ درهم مع التوصيل            | gifts/under-250-aed                     | Distinguish item subtotal from delivered total.                                               |
| Urgent      | last minute gift Abu Dhabi today                           | هدية اليوم في أبوظبي                       | gifts/last-minute                       | Show live cutoff or request confirmation. Avoid unverified same-day promises.                 |
| Corporate   | 100 logo gift boxes Dubai, employee Eid hampers quote      | هدايا موظفين بالجملة، بوكسات بشعار الشركة  | corporate-gifting                       | Show quantity, proof, cost bands and quote form.                                              |
| Remote      | send Dubai gift from London or New York                    | أرسل هدية للإمارات من الخارج               | gifts/sending-a-gift-from-abroad        | Payment acceptance, recipient coordination and discreet invoice.                              |
| Local       | gift delivery Abu Dhabi, Dubai hotel gifts                 | توصيل هدايا أبوظبي، هدايا فنادق دبي        | locations/abu-dhabi and locations/dubai | Verify service area, fee and reception handoff.                                               |
| Comparison  | oud chips vs bakhoor, which needs a burner                 | الفرق بين العود والبخور                    | research/oud-chips-vs-bakhoor           | Answer first, then show two photographed examples and links.                                  |
| Trust       | how to read oud grades, is super a standard                | كيف أعرف جودة العود، معنى سوبر             | research/reading-oud-grades             | Name reviewer, cite evidence and disclose limits of grading.                                  |
| Navigation  | Arabian SouQ official UAE, Al Rida, 10 Stone, Al Mutalib   | السوق العربي، الرضا، المطالب، 10 ستون      | about and brands                        | Verified house relationships and customer service.                                            |
| Support     | return a gift without receipt, exchange abaya              | استبدال هدية بدون فاتورة، تبديل مقاس عباية | returns                                 | Explain actual rules, exceptions, contact and next step.                                      |
| Retention   | how to store oud oil, care for plated jewellery            | طريقة حفظ دهن العود، العناية بالمجوهرات    | care                                    | Product-specific instructions reviewed by the supplier.                                       |

## Repeatable research panel and market priorities

The following observations concern the first retrieved source per query. Test country demand before translating. Prioritize UAE recipients including overseas senders, then GCC exports, then measured international routes.

| Market   | Query                                                                          | Observed opportunity                                                                                                             |
| -------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| AE       | Ramadan oud gift sets Abu Dhabi delivery                                       | Takeit names the contents, branding and starting price. Show actual sets by recipient with total, cutoff and destination.        |
| AE       | هدايا رمضان عود أبوظبي                                                         | Ribbon & Seal speaks directly to Abu Dhabi corporate buyers. Separate family boxes from logo orders and give Arabic deadlines.   |
| AE       | Eid gifts for sister under AED 300 Dubai                                       | SFIVA dedicates a shelf to sisters. Add live choices below AED 300 and show wrapping and delivery separately.                    |
| AE       | corporate Ramadan gifts Dubai custom bulk                                      | The Fab Store combines Ramadan timing with staff and client boxes. Show minimums, proof approval and quantity bands.             |
| AE       | buy pure Hindi oud oil UAE                                                     | Carrefour specifies a named 12 ml item. Distinguish attar blends from documented Hindi oil with batch and unit price.            |
| SA       | أفضل دهن عود هندي أصلي السعودية                                                | Scentra lists named grades with local prices. Provide Arabic provenance, blend disclosure and tested Saudi delivery.             |
| US       | buy oud wood chips USA                                                         | Amir Oud gives weights and shipping exclusions. Add pack comparisons and item-specific destination eligibility.                  |
| Global   | bakhoor vs oud difference                                                      | Aadhya answers the exact distinction. Use side-by-side photographs, composition and a household buying decision.                 |
| GB       | buy alcohol free attar UK                                                      | Sands of Arabia explains attar and UK delivery. Verify alcohol claims per formula and display checkout costs.                    |
| AE       | buy Emirati abaya online Dubai size guide                                      | RAKNAH explains where orders ship from. Add garment measurements, model height, exchange terms and Dubai timing.                 |
| SA       | عبايات إماراتية توصيل السعودية                                                 | Zahi matches Emirati style but the excerpt promotes UAE shipping. Answer Saudi eligibility explicitly.                           |
| GB       | mens Emirati kandura online UK                                                 | Madyna uses thobe and kandura with GBP pricing. Distinguish cuts and garment lengths. Hold if unavailable.                       |
| AE       | Arabic name necklace gift UAE                                                  | Top Tito specifies preparation and presentation. Show script proof, metal, length and approval deadline only if offered.         |
| US to AE | send Eid gifts from USA to Dubai                                               | IGP separates delivery destination from payment currency. Explain foreign payment, UAE phone and gift receipt.                   |
| CA       | buy Arabian perfume Canada                                                     | Andalucia groups scent families and states Canadian shipping. Show eligible oils and delivered cost.                             |
| AU       | buy oud oil Australia                                                          | Ateesha names oil types. Separate pure agarwood, blends and perfume oils. Verify the Australian route.                           |
| FR       | parfum oud sans alcool France                                                  | ADN Paris gives a French product description and format. Use native copy and documented formulation.                             |
| DE       | Oud Öl kaufen Deutschland                                                      | MediPreis compares a diluted 5% item. Separate dilution from pure perfume oil and compare like units.                            |
| IN       | buy bakhoor India                                                              | Ayyub Ali lists named bakhoor in rupees. Add weight, preparation type and India delivery evidence.                               |
| AE       | هدايا للأم في الإمارات                                                         | FNP shows many priced Arabic options. Curate by how she uses scent and show gift-ready totals.                                   |
| AE       | Arabian Souq online UAE                                                        | A similarly named .ae domain surfaced. Make the .online identity, seller, contacts and three houses consistent across profiles.  |
| Global   | site:arabiansouq.online                                                        | No result returned. Inspect actual indexing in Google and Bing. A site query cannot establish total indexed pages.               |
| SG       | buy oud Singapore                                                              | Kazura provides SGD and stock state. Offer eligible alternatives when a size sells out.                                          |
| QA       | Eid gift delivery Qatar                                                        | Hadiyah has a Qatar destination collection. Give Doha coverage, cutoff and recipient requirements.                               |
| ZA       | buy oud oil South Africa                                                       | Niche Perfumery pairs weight with rand pricing and cart access. Show units and landed charges.                                   |
| MY       | beli minyak gaharu Malaysia                                                    | Lazada surfaces local gaharu terminology. Use native terms alongside species evidence and truthful origin.                       |
| KW       | عطر عود هدية الكويت                                                            | Original Brand answers with named scents and pricing. Avoid implying stock of a different house.                                 |
| AE       | where to buy oud oil near me Dubai                                             | Dubai Tourisme answers physical shopping questions. Publish real pickup details only where available. Otherwise target delivery. |
| Global   | how to choose oud oil for beginners                                            | Your Oud Guide appears here. Let it explain terminology and give Arabian Souq distinct lot comparisons and purchase evidence.    |
| NL       | buy oud perfume Netherlands                                                    | Desertnote lists multiple houses. Explain the narrower Al Mutalib selection and Dutch shipping if available.                     |
| AE       | What should I buy my Emirati mother for Ramadan in Abu Dhabi if she likes oud? | Experience Abu Dhabi explains formats. Give two concrete options for personal wear versus hosting, with a link to Ramadan stock. |
| AE       | Where can I order 100 branded Eid gift boxes in Dubai with prices?             | Maxprint covers packaging costs. Distinguish empty packaging from 100 filled boxes. Itemise setup, tax and delivery.             |
| AE       | وين أطلب هدية لأختي في أبوظبي بحدود ٢٥٠ درهم                                   | Meem uses a recipient and budget finder. Support Arabic numerals and show in-stock choices with total under the ceiling.         |
| Global   | Which is a better gift attar or oud oil for a beginner?                        | Arees frames advice around gifting. Compare composition, intensity, uncertainty and sample options.                              |
| AE       | Where can I buy a jalabiya for Eid UAE?                                        | Mirad answers Eid dress discovery. Distinguish jalabiya and mukhawar and show alteration deadlines.                              |
| AE       | buy tasbih gift set Dubai                                                      | Qarm shows set pricing and scarcity. Give bead material, count, box contents and actual availability.                            |
| BH       | Arabian oud gift sets delivery Bahrain                                         | Noon surfaces Arabian Oud the brand. Target generic oud gifts and actual brands with Bahrain eligibility.                        |
| OM       | هدايا بخور مسقط عمان                                                           | An Oman gift directory surfaced. Provide Muscat-specific delivery evidence and seek legitimate local editorial coverage.         |
| BR       | buy Arabian oud perfume Brazil                                                 | Magazine Luiza presents local payment terms. Research Portuguese demand before promising import costs or instalments.            |
| ES       | comprar perfume árabe oud España                                               | Casa del Oud states Spanish delivery timing. Verify destination rates and translate service pages before expansion.              |
| ID       | beli parfum oud Indonesia                                                      | Asba names a specific 100 ml fragrance. Use actual house, concentration, size and Indonesian terms.                              |
| SA       | Arabic jewellery gift Saudi Arabia                                             | ULIA highlights wrapping and ready pieces. Separate stocked from custom items and explain Saudi delivery.                        |
| NZ       | Arabian perfume gifts New Zealand                                              | Trade Me names quantity and volume. State every component and validate the shipping lane.                                        |
| EG       | عود هدية توصيل مصر                                                             | Noon identifies spray and oil volumes. Use precise Arabic set contents and check Egypt availability.                             |
| NG       | where to buy Arabian perfume in Nigeria                                        | Perfumes For Less connects education to buying in Nigeria. Test demand and payment feasibility before local pages.               |
| JP       | buy Arabian perfume Japan ウード 香水                                          | FragranceNavi offers Japanese brand discovery and prices. Use reviewed Japanese profiles only with retail support.               |
| AE       | Arabian perfume gift returns UAE                                               | Swiss Arabian addresses promotional gift returns. Publish how bundles, opened items and damaged deliveries are handled.          |
| AE       | Al Mutalib oud UAE                                                             | Your Al Mutalib store already answers local oud shopping. Differentiate Arabian Souq through mixed-house boxes and gifting.      |

## Implementation record · 6 December 2026

The checklist above tracks acceptance in production. Implemented code can be tested independently of merchant approval.

| Phase | Implemented                                                                                                                                             | Remaining verification                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| 1     | The owner SEO dashboard shares the feed configuration rules and shows each failed prerequisite.                                                         | Supply approved policies, stock, checkout and tax details. Test payment, refund and both feeds.         |
| 2     | Nine bilingual product guides share one route registry with XML, parent links and eligible stock cards.                                                 | Check all 18 URLs on the deployed origin. Inspect variant markup and merchant acceptance separately.    |
| 3     | Recipient guides link to relevant product decisions. Personal and corporate budget calculators accept Arabic numerals and account for extra costs.      | Supply actual box contents, photos, quotes and deadlines. Review overlapping articles using query data. |
| 4     | Invalid dates are isolated by city. The owner sees active coverage and seven-day renewal warnings.                                                      | Confirm actual service areas, measure mobile performance and verify seller profiles.                    |
| 5     | The bilingual international guide separates remote senders and exports. Approved country terms share checkout fees, navigation and sitemap eligibility. | Follow [international publication instructions](international-gifts.md) for each verified lane.         |
| 6     | Commercial smoke checks and a reproducible answer visibility summary are available.                                                                     | Collect observed answers, search impressions, referrals and conversions over time.                      |

## Implementation record · 12 December 2026

- **Commercial controls.** Feed diagnostics report SKU eligibility. Measured packs show unit prices where comparable. Check live inventory, published policies and checkout configuration before opening sales.
- **Discovery.** Five collection hubs and the directory with three active house profiles can qualify independently of checkout. Journal and research indexes link to nine buying guides. Articles have a single contents list with a sources link where applicable.
- **Destinations.** Eight UAE gift questions are available in English and Arabic on the locations hub and their corresponding pages. A city still needs current approved coverage for indexing. The international form carries the requested destination through a language change. A selectable destination does not establish a shipping commitment.
- **Regression checks.** Run `npm run seo:smoke -- --discovery` against a public release. This checks 20 expected paths per language, including the locations and international hubs. Investigate missing brands against the active merchant list before changing the expected paths. Sorted first pages should be excluded from indexing and point to their unsorted equivalent. Cursors retain their sorting context.

### Merchant feed and product verification · 12 December 2026

The selected SKU is visible on genuine product pages in both languages. Run `npm run seo:commercial` against the published store when commercial settings are active. It reads both Google feeds and requests the exact variant links with two workers. Each link must belong to the same origin and resolve to a product canonical listed in the sitemap.

- Match English and Arabic IDs, SKUs, AED prices, stock, primary images and UAE shipping fees.
- Compare each selected variant with the server-rendered price, SKU, selection link and purchase button. Match its Product or ProductGroup variant, offer URL, price, currency, image, availability and UAE shipping rate.
- Investigate mismatches against the same SKU in the merchant catalogue. If a stock update occurred during the crawl, repeat the check after the feed refreshes. Keep publication controls enabled.
- The isolated tests use generated feed XML, product structured data and rendered storefront components. A closed catalogue must fail the commercial check. A passing discovery crawl alone provides no evidence of live feed acceptance.

### Release checks

Run `npm run verify`, `npm run format:check` and `npm run build`. After deployment run `npm run seo:smoke -- --full --discovery`. When the shop is intended to sell, run `npm run seo:commercial` as well. The commercial check should fail on a preview catalogue. It checks both languages, commercial path counts, policy pages and feed variant parity. It cannot determine Google approval.

### Measure actual AI answers

Keep observations outside Git. Use one JSON object per line. The following is a **synthetic format example**.

```json
{
  "date": "2026-12-06",
  "market": "AE",
  "locale": "ar",
  "surface": "example-model",
  "query": "Q1",
  "run": "1",
  "segment": "generic",
  "success": true,
  "citations": [],
  "recommended": false
}
```

Use a stable query identifier from the panel, a distinct run number as a string and the exact answer surface. Exclude the site diagnostic. Label brand prompts with segment `brand`. Record failed retrievals with success set to false. A valid answer without citations is successful. Mark recommended only for an explicit recommendation of this portal. Enter actual cited URLs. Run `npm run seo:answers -- /path/to/observations.jsonl`. The report separates languages, markets, dates, surfaces and branded intent. Each successful answer contributes at most one citation hit. Review failed runs separately.

### Bilingual answer and internal link review · 12 December 2026

The 15 reviewed Ramadan and Eid guides and five reviewed oud guides now lead with one specific question and answer per language. The description and the visible answer use the same text. Existing numbered section anchors remain valid. Illustrative prices and quantities are examples. The 85 draft topics retain their publication status.

Use the buying guide to select a product format and the research page to answer a narrower question. For instance, wood chip selection links to grade interpretation and pack comparisons. The bakhoor guide links to the incense comparison and two hosting scenarios. Maintain these links in `src/lib/research-links.ts`. Keep at least two other reviewed reading options on each article.

Run `npm run verify` to catch exact paragraph reuse across reviewed articles in each language, missing answers, broken reading links and links to drafts. Similar ideas expressed in different words still need editorial review. Compare the same research prompts after release and log actual citations. This release does not establish an improvement in rankings.

## Search, answers and agent access · 14 December 2026

**Live baseline.** The storefront displayed a collection preview. Searching the English shop for “oud grades” showed no matching guide despite an existing reviewed article. Verify the same search and “درجات العود” after release. Record the deployment SHA and repeat on both desktop and mobile.

**Topic decisions.** The 85 draft research manuscripts remain excluded from indexing. The buying guides already cover 38 topics and the Ramadan guidebook covers 21 more at unique section anchors. The remaining 26 now have dedicated English and Arabic responses on the answers page. The original 20 reviewed articles retain their own URLs. Give each search intent one public destination. Add another long article only when it serves a distinct question with additional evidence.

| Public source              | Answers per language | Canonical path                                               |
| -------------------------- | -------------------: | ------------------------------------------------------------ |
| Quick buying questions     |                   26 | /{locale}/answers with section IDs                           |
| Reviewed research articles |                   20 | /{locale}/research/{slug}                                    |
| Product buying guides      |                    9 | /{locale}/collections/{category}/{guide}                     |
| Gift buying chapters       |                   38 | /{locale}/gift-buying/{chapter} with section IDs             |
| Ramadan guidebook          |                  105 | /{locale}/ramadan-gifts/guidebook/{chapter} with section IDs |

**Agent access.** The English and Arabic answer directories link to all entries in server-rendered HTML. Each offers a read-only alternate JSON representation at `/feeds/answers/en` or `/feeds/answers/ar`. Each record contains a question, an answer, a public source URL, its language counterpart and any listed references. Check the public page for context before quoting it. These feeds carry editorial advice only. For checkout, availability, tax or shipping use current merchant data. The JSON endpoints are noindex and disabled on preview deployments. They are an integration convenience and confer no guaranteed ranking or citation.

**Release checks.** Run `npm run verify`, `npm run format:check`, `npm run build` and `npm run seo:smoke -- --full --discovery` against a production-configured test build. The last check compares each feed item with the visible HTML, confirms that the page appears in the sitemap, verifies reciprocal language links and checks the oud grade searches. Run the commercial check separately once verified stock, approved policies and checkout are available.

**Measure results.** Use the existing prompt panel and record citations by market and language separately from organic clicks. Once the domain is available in Search Console, check the answers hub and a sample of linked pages with URL Inspection. Compare 28 days before and after release by query, country, language and destination. Track referrals, qualified enquiries and purchases separately. An internal search match does not establish an external search position.

## Release and merchant handoff · 14 December 2026

1. From a clean checkout run `npm ci`, `npm run verify`, `npm run build` and `npm run seo:release`. The last command starts a temporary server on loopback with an empty catalogue, checks rendered pages against their canonical production addresses and stops the server. This checks the built code independently of the live database.
2. In the owner studio open `/en/admin/seo` or `/ar/admin/seo`. Each missing policy opens its private editor. Confirm the published business identity, support contacts, delivery, returns, privacy and terms in both languages. The review notes are prompts and are never copied into the public policy.
3. Use the stock and pricing links to find each active product. Confirm the physical count, reservations, price, photo and pack measurement for each SKU. Keep samples excluded. Verify the warehouse count before changing stock.
4. In checkout settings confirm the delivery zone and fees, payment readiness, tax treatment and policy approval. Test an order in a controlled test environment, including cancellation and inventory reconciliation.
5. After deployment run `npm run seo:smoke -- --full --discovery` on the public domain. Compare the English and Arabic results for oud grades and open the linked guide. Run `npm run seo:commercial` once trading is enabled. Record the production deployment identifier separately from GitHub checks. Check indexing and actual referral data when the Search Console domain property is available.

### Navigation and product visibility review, 14 December 2026

The production audit at fa75138 reached all 332 sitemap URLs from the corresponding language homepage. Two were homepages, 62 took one link, 266 took two links and two took three links. The English and Arabic feeds each matched 198 visible answers. This measures paths through listed pages, not search engine indexing.

Run `npm run seo:smoke -- --full --discovery` after each deployment. The full check follows same-language HTML anchors between sitemap pages and reports the shortest path counts. It ignores fragments, external links, nofollow links, language switchers and script data. When a page is unreachable, add a contextual link from a reachable category, guide or directory and repeat the check. CI runs the isolated build with an empty catalogue, so published database entries still need the production check.

Both languages had zero product URLs. The policy gate requires published contact, delivery, returns, privacy and terms pages. A genuine, active bilingual product with an active brand and individually sold, positively priced option can remain indexed when temporarily sold out. Do not change stock to unlock indexing. After policy approval, verify the sitemap again and check actual availability separately before enabling checkout or running the commercial audit.
