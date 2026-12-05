# Arabian SouQ storefront implementation and launch plan

5 December 2026 · UAE first · English and Arabic · native Next.js and PostgreSQL

## Release decision

Keep enquiries open while the merchant prepares physical inventory. On 5 December the database contained 52 active samples, 25 draft samples and two active non-sample products. All eight variants of the latter had zero free units. Recheck the private dashboard before making any sale claim. The stock workbook supplied for planning has empty approval columns. Do not copy another store's stock, shipping fees or payment settings.

## Delivery register

“Built” means implemented in source. “Existing” means a capability already present. Neither status certifies production operation. Release each row against its acceptance check. Record a date, owner and evidence link in the release issue.

| Order | Work and owner | State | Acceptance check |
|---|---|---|---|
| 1 | Merchandising · catalogue separation | Built | Home features only available, genuine pieces after commercial publication. Shop, search, brand and category listings exclude samples even before launch. Keep clearly labelled illustrations in gift guides. Check the Seyufi duplicate on both locales. |
| 2 | Warehouse · genuine catalogue | Merchant input | Enter actual SKU, count date, unreserved quantity, approved tax treatment and AED price for every variant. Photograph front, scale, contents, packaging and label. Link approved physical components to each of the 20 designs in /en/admin/gifts. Reconcile shared inventory after a reservation and cancellation. |
| 3 | Brand leads · specifications | Existing fields, content pending | Al Mutalib supplies batch, provenance evidence, grade definition, shape, net g/ml, scent, use, burner requirements and sample options. Al Rida supplies flat measurements, sleeves, fabric, closure, lining, sheila inclusion, model fit and tailoring terms. 10 Stone supplies verified metal, finish, stone, dimensions, sizing, care, engraving lead time and warranty. Publish both languages, exact option imagery and supported claims only. Add batch video and an accessible transcript where available. |
| 4 | Operations · policies | Merchant input | Publish seller identity, verified support, destinations, excluded products, charge, cutoff, preparation, returns, custom item exceptions, privacy and terms. Match displayed rates to checkout and feeds. Test Abu Dhabi, Dubai, an excluded address and a mixed basket. |
| 5 | Finance and engineering · payments | Existing integration, activation pending | Confirm merchant account and tax configuration. Test success, cancellation, expiry, duplicate webhook, refund and component release in test mode. Verify live webhook and a merchant-authorised low-value order before promotion. Never put keys in Git. |
| 6 | Storefront · discovery and mobile | Built | Check home recipient, occasion, budget, city, corporate and builder links. Test bottom shortcuts in RTL and LTR, sticky product controls, keyboard focus, sold-out enquiries and language switching. Quick add rechecks the complete product and redirects sizing, multi-option or changed-price requests to details. |
| 7 | Gifts · shopping guides | Built and existing | Available results precede long advice. Existing recipient and occasion guides retain their URLs. Six strict AED ceilings include the existing 250 guide. Five new budget routes need three distinct in-stock results before indexing. This threshold is a merchandising choice. Check exact price boundaries and empty states. |
| 8 | Gifts · custom sets | Built in part | Select multiple distinct products, including several from one category. Confirm individual options, remove a piece, compare subtotal and add together. Six suggested combinations prepare editable enquiries. Checkout already supports a gift note. The picker currently shows up to 12 products per category. Extend it with pagination, same-product multiple sizes, paid box SKUs, packaging capacity, artwork preview and fulfilment labels before promising bespoke packing. |
| 9 | Corporate sales · quotation | Built in part | Six bilingual starting briefs, quantity × budget estimate, requests for logo proof, cards, wrapping and split deliveries. Check receipt in the authenticated inbox. Prepare and download a draft in the buyer language. The calculator is local and unsaved. Review prices, taxes, dates and validity before manually sending. Next add persistent revisions, assigned owner, approval history, private scanned logo uploads with retention controls, sample ordering, quantity tiers, PDF catalogue and consent-based multi-address fulfilment. |
| 10 | Logistics · UAE destinations | Built with publication controls | Both languages cover Abu Dhabi, Dubai, Al Ain, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain. Verify district-level service and publish terms using the configuration below. Only create separate local category pages when local stock, service or buying guidance materially differs. |
| 11 | Logistics · scheduled gifting | Open | Obtain courier coverage, holidays, order cutoffs, capacity and pricing. Add server-validated arrival slots, reservation expiry and recipient address collection through an expiring consent link. Test unavailable dates, failed contact and redelivery. A requested date is currently an enquiry. |
| 12 | Search · publication | Existing plus new gates | Check /en/admin/seo and Arabic equivalent. Diagnostics now count sellable standalone and component stock consistently. Inspect canonical, alternate, robots, pagination, Product, Offer and breadcrumb output against visible data. Verify sitemap additions and removals after inventory changes. Preserve genuine sold-out history. |
| 13 | Search · feeds and external verification | Account checks pending | Test /feeds/google/en and /feeds/google/ar after activation. Match identifiers, prices, images, currency and shipping to landing pages. Submit the sitemap in Search Console, inspect representative URLs and check Merchant Center item diagnostics. Track indexed eligible URLs and exclusions weekly. |
| 14 | Customer trust and support | Open | The footer accepts PUBLIC_WHATSAPP_NUMBER in international format with a leading plus sign. Confirm the official number and response hours before configuration. Collect reviews from fulfilled buyers, moderate abuse and publish consented images. Only derive ratings and bestseller labels from real records. Add genuine packaging and delivery photography. |
| 15 | Growth · campaigns and content | Ongoing | Prioritise Ramadan hosts, parents, family, Eid, weddings, graduation, corporate clients and Emirati occasions. Link each guide to relevant stock, care, delivery and related choices. Review Arabic locally, consolidate overlapping drafts and check dates against official announcements. Promote only supported services. |
| 16 | GCC and international expansion | Pending operations | Validate import restrictions, carrier eligibility, customs, returns, settlement and landed cost per destination. Publish distinct local collections only after a successful test shipment. Build editorial partnerships with documented sourcing. Obtain approval before outreach. |

## Private quotation workflow

Apply migration 010 through the normal migration runner before enabling revision storage on a new installation. It adds an append-only table for the runtime role. It changes no inventory, prices or orders. Open /en/admin/gift-enquiries, select a brief, enter item details, quantity, unit price, additional charges and terms. Save a revision and reload to check it. A status is an internal record of a decision already made. It sends no messages and reserves no stock. If storage is unavailable, the inbox still supports a local text download. Keep private information out of downloaded examples.

## City publication

Set the server environment variable UAE_CITY_COVERAGE to a JSON object keyed by the exact city slug. Each entry needs approved set to true, until as an inclusive Dubai calendar date in YYYY-MM-DD, and en and ar strings describing verified districts, fees, timing and exceptions. Keep the variable unset while these details are unknown. Expired records disappear from commercial discovery on the next uncached render. Verify checkout is enabled, the AE shipping zone exists, the store is indexable and real stock is available. The directory remains useful for enquiries. City pages remain noindex until these checks pass. This setting describes coverage and does not enforce courier restrictions at checkout.

## Verification and rollback

1. Run npm ci, npm run verify and npm run build sequentially. Test mobile widths 320, 390 and 768 plus desktop. Check both languages with keyboard and touch. Verify no horizontal overflow, broken navigation or hidden controls.
2. In staging use real-shaped fixtures for a single option, multiple sizes, a sold-out item and a bundle sharing an ingredient. Confirm stale prices and insufficient stock are rejected at checkout. Confirm the enquiry reaches the private inbox once on retry. Verify the downloaded quotation contains only the selected brief.
3. After deployment check the production homepage, /en/locations, /ar/locations/abu-dhabi, /en/gifts/under-300-aed, /ar/gift-builder and /en/corporate-gifting. Inspect headers, canonical URLs and sitemap membership. Recheck both feeds. Production orders, email and DNS changes require separate operational handling.
4. If a release regresses, restore the previous known deployment or revert the specific storefront commit. Disable checkout on pricing, payment or stock mismatch. Preserve orders, reservations and enquiry records. Remove inaccurate city terms immediately.

## Weekly scorecard

Record language and device separately. Track eligible products, zero-result searches, product views to bag additions, checkout starts to paid orders, enquiry submissions to quotes and accepted quotes, missed delivery windows, refunds, organic non-brand clicks and feed disapprovals. Establish the baseline before setting targets. Exclude staff sessions and keep email, addresses and message text out of analytics.

## Competitor references

| Benchmark | Application |
|---|---|
| [Floward](https://floward.com/en-ae/abudhabi/FAQ), [FNP](https://www.fnp.ae/ar/gifts/ramadan/abu-dhabi) | Recipient discovery, destination context and delivery coordination |
| [Ajmal](https://en-ae.ajmal.com/gift-sets/compose-your-gift), [Swiss Arabian](https://uae.swissarabian.com/ar/pages/faqs), [Arabian Oud](https://ae.arabianoud.com/), [Ahmed Al Maghribi](https://ae.ahmedalmaghribi.com/en/product-category/gift-sets), [Ghawali](https://ae.ghawali.com/collections/gift-sets/fragrance) | Configurable sets, discovery sizes, scent families and product detail |
| [Zahaab](https://zahaab.ae/), [Artara](https://artara.ae/boxes/ishraq/), [Tawziaat](https://tawziaat.com/en), [Gift Center](https://giftcenter.ae/faq/), [The Camel Soap Factory](https://thecamelsoapfactory.com/) | Local presentation, exact contents and guided selection |
| [Mauzan](https://mauzan.com/), [Damas](https://www.damasjewellery.com/ae-en/gold-jewellery), [Makana](https://makanajewellery.com/), [AAZ](https://aazjewellery.com/) | Fit, verified materials, name options and gifting details |
| [Boxaat](https://boxaatgifts.com/), [Ribbon & Seal](https://www.ribbonandseal.com/ar/ramadan-gifts-abu-dhabi), [Mirzam](https://mirzam.com/pages/corporate-gifting), [Forrey & Galland](https://forreyandgalland.com/collections/season-ramadan) | Corporate briefs, proofs, quantities and order deadlines |
