# Arabian Souq — SEO, AEO & GEO Audit and Content Strategy

**Prepared:** 2 December 2026
**Repository:** imrejaul007/arabiansouq (main at 7ebcd03977a41f4580f98be9c440c292da0a58d5 during inspection)
**Canonical target:** https://www.arabiansouq.online
**Scope:** native bilingual Next.js / PostgreSQL store, Al Mutalib, Al Rida, 10 Stone, Arabian Souq gifting, Ramadan 2027.
**Document status:** Verified audit findings plus proposed implementation. This document is NOT a statement that content, products or SEO changes have been published.

## Executive decision

The SEO priority is not the number of articles. First stabilize public crawling and database connectivity; then publish accurate commercial inventory, legal policies, product-specific photographs and validated product data. Use the current editorial assets to build distinct, evidence-based coverage of real product families. Publish fewer genuinely useful guides rather than deploying hundreds of overlapping or generic location pages.

This review used the actual repository tree and relevant source files, a read-only inspection of the live Neon production database, ReZ Vercel deployment/domain/environment metadata, and production runtime logs. There was no Search Console property access, paid checkout test, Lighthouse run, or independent complete mobile visual review. External tools were unable to retrieve the public custom domain's robots.txt and sitemap.xml, so direct bot-access confirmation remains outstanding. No domain, DNS, password, inventory, payment or indexing configuration was changed.

## 1. Findings as of 2026-12-02

| Severity | Finding and evidence | Required acceptance condition |
| --- | --- | --- |
| P0 | Database has 34 products and 107 variants: 32 samples, only two non-sample oud products, and zero in-stock variants. | Approve actual sellable inventory and real prices/stock or accurately keep sold-out products out of stock; no demo product may be presented as sellable. |
| P0 | All five publication-gate sales-policy records (contact, delivery, returns, privacy, terms) are unpublished in the live commerce_settings.pages record. | Publish merchant-approved bilingual legal, shipping, tax, and contact terms; isStoreIndexable can evaluate true if all other requirements are met. |
| P0 | Vercel production errors show intermittent PostgreSQL connection-terminated timeout on /en/brands/10-stone (latest deployment, 2026-12-02), and historically on /ar and /en/account. | Diagnose pooling, connection reuse, database/compute region latency, timeouts and retries; verify multi-region runtime stability. |
| P1 | Production deployment READY at commit 7ebcd039; Vercel APP_URL=https://www.arabiansouq.online and LAUNCH_READY=true. Apex arabiansouq.online is verified and 308-redirects to www. External crawler fetch remains unverified. | Fetch www homepage, robots, sitemap and sample pages from an independent public client; ensure canonical, sitemap and links all use www, and submit www/domain to Search Console. Leave domain settings alone until separately authorized. |
| P1 | All 34 product gallery arrays are empty. Twenty-six have only category-level generic artwork for their primary image. The two non-sample oud products use product-specific Blob images. | Verify every physical SKU photograph, gallery angles and rights; alt text accurately describe the actual photographed item. |
| P1 | Five broad top-level product category routes exist, but separate commercial pages for dehn al oud, attar, abayas, jalabiyas, etc. have not been established as indexable distinct product landing pages. | Build meaningful, stock-backed subcategory pages with unique factual guides, facets, internal links and breadcrumb structure; no thin empty pages. |
| P1 | 105 CMS guides are draft, 10 CMS guides published, and 5 Ramadan recipient landings draft. Separately, 20 of 105 code-defined research guides have reviewed status; 85 are research_draft. A third corpus comprises 105 EN/AR Ramadan Markdown manuscript pairs. | Inventory all corpus topics, merge/canonicalize overlaps, review Arabic and product references; only indexed approved unique pages. |
| P1 | The 105 separate Markdown manuscripts average ~636 English words and ~338 Arabic words; none exceed 1,000 English words. | Improve substance via interviews, original product photos/specifications, examples, sourcing and human editorial review, not word-count padding. |
| P2 | Product metadata uses product title and description directly; there is no dedicated page-level merchant-approved SEO brief per SKU. | Introduce optional authored localized SEO titles, succinct descriptions, intro, long copy and factual FAQ fields with fallbacks. |
| P2 | Content indexed as Article in research has basic publisher schema but does not include researched authorship, meaningful dateModified or entity-level source citations in JSON-LD. | Add verified actual contributor/editor identity and truthful dates if available; ensure page-visible evidence, and never fabricate people or credentials. |
| P2 | Dynamic sitemap uses up to 200 pages x 50 products/locale and is regenerated from the catalogue; current size is not an issue but growing catalogues need predictable failure handling and caching. | Verify chunking, lastmod, pagination and image URLs; monitor sitemap response latency/error rates at scale. |

### Current catalogue baseline (Neon production)

| Category | Sample/demo products | Non-sample products | Available variants |
| --- | ---: | ---: | ---: |
| Oud/agarwood | 9 | 2 | 0 |
| Fragrance | 9 | 0 | 0 |
| Clothing | 4 | 0 | 0 |
| Jewellery | 4 | 0 | 0 |
| Gift sets | 6 | 0 | 0 |
| **Total** | **32** | **2** | **0** |

The two current non-sample oud products are **Seyufi Salla Naqwah** (seyufi-salla-naqwah) and **Zura Yaumi** (zura-yaumi), each with four variants recorded and none in stock. Do not confuse proof-of-concept data with merchant-approved stock, origin, material, religious or safety claims.

The repository already has genuine assets worth maintaining: bilingual site metadata and hreflang, normalized category and brand routes, Product/ProductGroup/Offer JSON-LD, BreadcrumbList, Google merchant feed logic, publication-aware robots/sitemap, an active Ramadan gift finder, editorial linking and legitimate editorial draft guards.

### Code pointers

- src/lib/site.ts: origin, canonical metadata and launchReady.
- src/lib/site-indexing.ts and src/lib/content-store.ts: store indexability and published required sales policies.
- src/lib/published-sitemap.ts, src/lib/sitemap-data.ts, src/app/robots.ts: bilingual site discovery and XML generation.
- src/lib/product-seo.ts and src/app/[locale]/products/[slug]/page.tsx: real SKU schema, metadata, variant offers and breadcrumb.
- src/lib/catalogue-seo.ts and src/app/[locale]/collections/[category]/page.tsx: indexable vs filtered listings.
- src/lib/google-feed.ts, src/lib/merchant-feed.ts: stock/checkout/shipping/tax-aware feed publication.
- src/app/[locale]/ramadan-gifts, src/lib/gifting-store.ts: Ramadan collection routing and product-ready selectors.
- src/lib/research-library.ts and src/lib/research/*.json: 105 code-defined topical guides and review status.
- content/ramadan-2027/manifest.json and CMS editorial_entries: additional, partially overlapping manuscript corpora.
- docs/VERIFICATION.md and docs/CONTENT-READINESS-2026-12-02.md: historical live tests and editorial readiness.

## 2. Search intent, topic ownership and URL map

The existing five shopping collection routes are the commercial foundation:
- /en/collections/oud and /ar/collections/oud (oud wood, bakhoor);
- /en/collections/fragrance and /ar/collections/fragrance (attar, dehn al oud, finished perfume);
- /en/collections/fashion and /ar/collections/fashion (abayas, jalabiyas);
- /en/collections/jewellery and /ar/collections/jewellery (10 Stone);
- /en/collections/gifts and /ar/collections/gifts (verified Arabian Souq boxes).

Current brand pages /en/brands/al-mutalib, /en/brands/al-rida, /en/brands/10-stone and their Arabic twins should present the brand's real product expertise and crawlable curated groups.

**Proposed distinct commercial landings** (not yet existing routes; build only when enough approved inventory exists): /en/oud-wood, /en/dehn-al-oud, /en/attar, /en/bakhoor, /en/arabian-perfumes, /en/abayas, /en/jalabiyas, /en/necklaces, /en/bracelets, /en/earrings, /en/ramadan-gift-sets and /en/corporate-ramadan-gifts. Each must have a truthful Arabic partner at /ar/... with localized metadata, actual products, explanatory text, breadcrumbs, unique canonical and hreflang. Routes may instead be implemented as category-defined subcollections with stable slugs; do not introduce parallel duplicate URLs.

| Commercial owner | Main target queries (English) | Natural Arabic search intents | Conversion page and required proof |
| --- | --- | --- | --- |
| Al Mutalib oud wood | buy oud wood UAE; agarwood chips; oud for burning; Hindi oud wood; oud gift UAE | شراء عود طبيعي في الإمارات؛ خشب العود؛ عود هندي؛ عود للتبخير | Oud product detail with exact weight, origin evidence, photographs, grade method and availability. |
| Al Mutalib dehn al oud | pure oud oil UAE; dehn al oud; oud oil gift; Indian oud oil | دهن العود؛ دهن عود هندي؛ زيت عود طبيعي؛ هدية دهن العود | Oil detail with ml, whether pure or compounded, origin substantiation, safe intended use and variant. |
| Al Mutalib attar | attar perfume UAE; Arabian attar; attar oil gifts | عطر زيتي؛ عطور عربية؛ عطر دهن؛ عطر هدية | Wearable finished perfume data, scent notes where verified and usage directions. |
| Al Mutalib bakhoor | bakhoor UAE; bakhoor for majlis; oud incense | بخور للبيت؛ بخور مجلس؛ مبخرة وبخور | Ingredients/composition, net weight, heating method and actual photograph. |
| Al Rida abayas | abaya UAE; abaya gift; elegant everyday abaya | عبايات إماراتية؛ عباية هدية؛ عبايات نسائية | Size chart, garment measurements, material/care, photographs, variant color and size. |
| Al Rida jalabiyas | jalabiya UAE; Ramadan jalabiya; Eid jalabiya dress | جلابيات رمضان؛ جلابية إماراتية؛ جلابيات العيد | Fabric, lining, dimensions and actual fit photographs. |
| 10 Stone jewellery | jewellery gifts UAE; necklaces; bracelets; earrings | هدايا مجوهرات؛ قلادات؛ أساور؛ أقراط | Precise base metal/plating/stone data, sizes, photos and care; never claim gold or precious stones without verification. |
| Arabian Souq gift boxes | Ramadan gift sets UAE; Eid gift hamper; oud gift box; jewellery-and-attar gift | هدايا رمضان؛ بوكس هدايا رمضان؛ هدايا العيد؛ بوكس عود | Exact bundle component SKU/quantity, compatibility, packaging, price and fulfillment. |
| Corporate gifting | corporate Ramadan gifts UAE; bulk gift hampers; employee Ramadan gifts Abu Dhabi | هدايا رمضان للشركات؛ هدايا الموظفين؛ توزيعات رمضان | Real MOQ, lead-time, customization conditions, sample approval and working enquiry path. |

Do not publish location-doorway pages for every Dubai/Abu Dhabi neighbourhood. Start with one strong UAE national page and, only if real shipping/fulfilment facts support it, a distinct Abu Dhabi guide and Dubai guide. No location page should imply stores, guaranteed delivery times or local presence that do not exist.

## 3. Product-by-product content specification

Every merchant-approved product requires these fields, with both EN and UAE-native Arabic text:

1. Stable product ID, brand ownership, category/subcategory and unique product slug.
2. Merchant-approved actual name, 45–65-character candidate SEO title where natural, and original search summary; character counts are editorial guidance, not strict Google limits.
3. A succinct factual 2–3-sentence lead stating what the exact product is, who may want it, and the important distinguishing attributes.
4. One real primary photo plus useful additional angles/details, verified rights, unique alt text and accurate close-ups of texture/fabric/wood grain/cap/jewellery finish.
5. Exact unit and variation: g or ml; colour, material, size, length, finish, quantity; SKU and verified real availability; AED selling price and VAT basis consistent with checkout.
6. Category-specific factual specification table. For oud: verified origin, form, weight, grade definition and limitations. For fragrance: wearable/undiluted status, volume, known notes, warnings. For clothing: measurements, fabric and washing. For jewellery: metal/finish, stone disclosure, dimensions and care. For gifts: itemized bill of contents, each variant SKU, accessories included vs pictured only, personalization and packaging.
7. Distinct sections on choosing the variant, use/care and realistic buying decisions; at least two closely relevant guides and a parent collection link.
8. Three to five real shopper questions answered visibly. Do not create unsupported FAQ markup or promise Google FAQ rich results.
9. Product/Offer or ProductGroup structured data with exact canonical and inventory; schema must match displayed details. Never invent reviews, star ratings, guarantees, origin, certification or scarcity.
10. Commercial state: demo/research draft/real sold-out/real available, with crawl/index rules based on this state. Demo pages must remain noindex; a real out-of-stock item may remain informative and indexable where valid.

**Example SEO brief for the real oud record:** Seyufi Salla Naqwah | Al Mutalib Oud Wood | UAE. Search intent: distinguishing this specific wood product from generic oud and choosing a labelled pack weight. Required content: product photograph from the record, exact offered weights, verified wood/grade/origin claims, measured price, availability and safe heating/storage guidance. Do not infer geographical origin or purity from the name alone.

**Example SEO brief for a proposed gift set (NOT FOR SALE):** Four Dehn al Oud Discovery Gift Box | Arabian Souq. Search intent: selecting four contrasting verified wearable/presentable oils as a gift. Required data before page publication: four real dehn al oud SKUs, sizes, included packaging, material labels, care/usage, weight, stock logic and total AED price. Do not index the concept as a buyable product.

## 4. Ramadan 2027 merchandising: 20 priority box configurations

These are a **prioritized proposed release plan**, not 20 new live database products. The data/ramadan-gift-concepts-2027.json file currently contains 40 unsellable planning concepts. Reuse those where applicable, and create genuinely distinct SKU-backed variants for the combinations not already represented.

| Priority | Proposed gift set | Brand combinations | Editorial/keyword angle |
| ---: | --- | --- | --- |
| 1 | Four Dehn al Oud oils discovery | Al Mutalib | Four oud oil gift set; sizes, use and selection |
| 2 | Four different oud chip selections | Al Mutalib | Agarwood gift set, different origins/grade only if verified |
| 3 | Oud chips + Dehn al Oud | Al Mutalib | Wood and oil in one gift |
| 4 | Abaya + attar | Al Rida + Al Mutalib | Ramadan abaya perfume gift |
| 5 | Abaya + verified wearable fragrance oil | Al Rida + Al Mutalib | Abaya with oil perfume; not raw compounding fragrance oil |
| 6 | Abaya + finished perfume | Al Rida + Al Mutalib | Ramadan outfit and fragrance |
| 7 | Abaya + jewellery + perfume | Al Rida + 10 Stone + Al Mutalib | Premium 3-in-1 gift with exact sizes |
| 8 | Jalabiya + attar | Al Rida + Al Mutalib | Family visit and Eid clothing gift |
| 9 | Jalabiya + necklace | Al Rida + 10 Stone | Eid coordinated outfit set |
| 10 | Jewellery + attar | 10 Stone + Al Mutalib | Small personal present |
| 11 | Oud chips + bakhoor | Al Mutalib | Majlis hospitality |
| 12 | Oud + verified compatible burner | Al Mutalib + accessory | Home oud gift and heating safety |
| 13 | Dehn al Oud + tasbih | Al Mutalib + verified accessory | Father / husband gifts |
| 14 | Three attar fragrance discovery | Al Mutalib | Gifting without blind-buying one scent |
| 15 | Attar + tasbih | Al Mutalib + verified accessory | Compact Ramadan gift |
| 16 | Two finished perfumes | Al Mutalib | Matching/shared fragrance gift |
| 17 | Bracelet + perfume | 10 Stone + Al Mutalib | Gift for wife or mother |
| 18 | Mother-daughter coordinated garments | Al Rida + optional 10 Stone | Two separately chosen sizes |
| 19 | Corporate attar favors | Al Mutalib + approved custom packaging | Employee/client bulk quantities |
| 20 | Corporate mixed appreciation box | Al Mutalib + Al Rida/10 Stone when practical | Procurement, SKU, sample and production schedule |

**Required publication blockers for every set:** real approved products and component-level inventory, precise variant choice UX, box list, photography rights, total price, packing validation, published shipping/returns, delivery feasibility and real test checkout. Content must distinguish an illustration from a product photo. Avoid claiming AI-generated product images represent an actual SKU. The Diwali-themed concept belongs in a distinct non-Ramadan calendar.

## 5. Editorial content calendar: 60 differentiated topic briefs

All entries below are **proposed canonical subjects**. Before creating a new URL, match the title against the 10 live journal guides, 20 reviewed research guides, 85 unreviewed research guides, 105 CMS drafts and 105 Markdown manuscript pairs. Improve an existing useful page rather than opening a duplicate.

### A. Ramadan purchase intent (12)
1. Ramadan gift sets in the UAE: how to choose by recipient and actual contents — pillar/hub
2. Oud gifts for father: wood, oil or mixed set? — commercial comparison
3. Ramadan gift ideas for mother: jalabiya, attar and jewellery — comparison
4. Gifts for wife during Ramadan: how to choose a sized abaya safely — purchase guide
5. What to bring to an iftar host in Abu Dhabi — hospitality
6. Gift sets for husband: dehn al oud, perfume and tasbih — recipient
7. Ramadan gifts for sister: garment and jewellery combinations — recipient
8. Ramadan gifts for brother: attar and oud selections — recipient
9. Ramadan gift boxes under a verified AED budget: what actually fits — budget (publish only with matching real prices)
10. Premium Ramadan gifting without misleading luxury claims — evaluation
11. How to choose a gift for someone with fragrance sensitivity — accessibility and suitability
12. Ramadan gift box contents checklist before checkout — trust/transaction

### B. Corporate, Eid and logistics (8)
13. Corporate Ramadan gifts in the UAE: planning quantities and approvals
14. Employee gift boxes: size-free options and consistent packaging
15. Client gift boxes with verified customization: what to approve
16. How to request and compare a corporate gift-box sample
17. Packing attar, jewellery and fabric safely in one box
18. Ramadan vs Eid gifts: timing, greeting and contents
19. Eid jewellery gifting: sizing and finish disclosure
20. Planning delivery around provisional Ramadan and Eid dates

### C. Oud wood and agarwood (10)
21. What is agarwood? Natural wood, scented chips and bakhoor compared
22. Oud grades explained: what supplier labels do and do not prove
23. What does Hindi oud mean? Origin wording and evidence
24. Oud for majlis: deciding on wood form and heating method
25. 12 g, 60 g and 250 g oud packs: comparing weight and value
26. Oud oil versus oud wood: what to gift first
27. Buying oud online: real photos, weight and provenance checklist
28. How to store agarwood chips safely at home
29. How to use oud with a suitable burner: practical safety
30. Oud sustainability and CITES documentation: questions to ask suppliers

### D. Dehn al Oud, attar, bakhoor, fragrance (10)
31. What is Dehn al Oud? Pure extraction versus a blended attar
32. 3 ml, 6 ml and 12 ml dehn al oud: a practical gift-size guide
33. Oud oil versus oud perfume: what is different?
34. Choosing four dehn al oud oils as a discovery gift
35. Attar versus spray perfume for Ramadan gifts
36. When a fragrance oil is not automatically safe for skin use
37. How to store an attar or dehn al oud bottle
38. Choosing woody, floral and musk-style perfume profiles
39. Bakhoor versus agarwood chips: ingredients and usage
40. Buying a ready-to-wear Arabian perfume as a gift without sampling

### E. Al Rida fashion (8)
41. How to measure an abaya before buying a gift
42. Abaya size, length and sleeve measurements explained
43. Jalabiya fabric and lining: buyer's checklist
44. Abaya with sheila: what must be included and photographed
45. Choosing colour for an Eid abaya gift
46. Matching an abaya with perfume and jewellery without guessing sizes
47. Ramadan gatherings versus Eid visits: selecting a jalabiya
48. Fabric care for gift garments: questions to check first

### F. 10 Stone jewellery (7)
49. Necklace length guide for Ramadan and Eid gifts
50. Bracelet sizing for gifts when the recipient is not present
51. Gold-tone, gold-plated and solid gold: truthful descriptions
52. Gemstone and imitation-stone descriptions: what labels mean
53. Jewellery gift sets with attar: protecting finishes and bottles
54. Earrings as gifts: closures, materials and comfort
55. Caring for plated jewellery: storage and fragrance contact

### G. Selection, trust and locality (5)
56. Abu Dhabi Ramadan gift shopping: what to verify before ordering
57. Dubai Ramadan gifting: delivery and merchant service checks (only when actually supported)
58. Arabic gift messages: short, culturally sensitive examples
59. Product photograph versus styled concept image: why it matters
60. The Arabian Souq buying checklist: seller identity, policies and payment

Use a brief for each approved article: primary intent, answer to deliver, source evidence, primary conversion URL, two supporting links, exact photo/table need, English and native Arabic editor, update owner and publish decision. Avoid treating 1,000 words as a fixed ranking mechanism; write that much only where the subject warrants detailed explanation.

## 6. Internal linking rules

- Home -> brand and category hubs -> relevant subcategory -> real product.
- Ramadan hub -> recipient/occasion guides -> matching bundles or genuinely ready product alternatives.
- Dehn al oud comparison -> dehn-al-oud collection -> available oils; adjacent guides about volume, origin and storage.
- Oud guide -> exact active oud SKU with documented facts; link sideways to bakhoor and gift box comparison.
- Abaya sizing guide -> Al Rida abaya category and actual garments with a specific size chart.
- Jewellery/material guide -> 10 Stone relevant jewellery SKU and verified finish/size variant.
- Product detail -> nearest complementary buying guide and 2-4 related products; don't link to unpublished shopping concepts as purchase calls.
- Every indexable article -> at least one parent topic hub and 2-3 useful related pages; do not force links or repeat exact-match anchors mechanically.
- Across Arabic and English, use stable bilingual alternates for the same content, with UAE-native human editing, not literal machine translation.

## 7. SEO, AEO and GEO standards (2026)

**SEO**: crawlable URLs, approved indexability, descriptive headings, unique seller/product facts, site navigation, mobile performance, correct hreflang and www canonical, validated merchant JSON-LD, accurate Merchant Center feeds and image metadata. Verify product schema only for actual SKU data matching the visible page.

**AEO**: make every answer page immediately useful. Start with a 40–70 word answer to its exact question, followed by a concise comparison/steps, a small fact table where useful, practical advice, limitations, trusted source links and relevant product choices. Questions on product pages must be genuine concerns, not formulaic keyword templates.

**GEO**: earn factual citation-worthiness using original observable information: actual product measurements, verified sourcing boundaries, distinct photographs, comparison tables, clear dates, named qualified editors where genuine, and transparent business identity. Maintain brand-to-product relationships and stable descriptions in all structured data. No invented endorsements, forum mentions, author names or review scores.

Google's 2026 Search Central AI-optimization guide explicitly treats core SEO and valuable original content as the basis for generative AI visibility; it does not require special AI files or "GEO hacks" such as llms.txt. Indexing or inclusion in AI answers is never guaranteed. See https://developers.google.com/search/docs/fundamentals/ai-optimization-guide and https://developers.google.com/search/docs/appearance/ai-features.

Google Merchant Listing structured data guidance: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing . Google's product data and Merchant Center documentation should guide feed rollout. Google's content-spam policies discourage scaled low-value and doorway publishing: https://developers.google.com/search/docs/essentials/spam-policies .

**AI-generated images:** do not substitute attractive synthetic lifestyle shots for actual product photography; mark concept art as concept art and honor Google Merchant Center AI-content metadata and disclosure policies when applicable.

## 8. Proposed 10-week launch runway

Ramadan 2027 is expected around **Monday, 8 February 2027** (astronomical forecast, NOT confirmed until official UAE moon sighting); Eid al-Fitr is forecast about 9–10 March 2027 and likewise unconfirmed. The programme starts 2 December 2026; dates are implementation targets, not merchant promises.

| Window | Engineering + merchant deliverables | Editorial deliverables | Publication gate |
| --- | --- | --- | --- |
| Dec 2–9 | Fix PostgreSQL connection reliability; independently test www/robots/sitemap; verify 200 and canonical; inventory real products; finalize sales policies | Deduplicate all draft corpora; map 10 current journal pages and 20 reviewed guides to topics | Do not loosen noindex or add imaginary stock |
| Dec 10–16 | Complete real photos, SKU variants, approved tax/pricing, customer-facing delivery/returns; test internal linking on 2 oud SKUs | Upgrade 6 strongest oud and gifting guides with real product comparisons | Index only approved factual guide pages |
| Dec 17–23 | Add verified attar/dehn al oud/bakhoor families where sourced; validate Product and Offer markup; verify Merchant feed errors | Upgrade 6 fragrance/oud guides; publish updated brand and product evidence | No structured-data merchant claims until true |
| Dec 24–30 | Build meaningful inventory-backed subcategory landings (if stocked); mobile/Arabic review and speed tests | Upgrade 6 fashion/jewellery guides; 2 new cross-category comparisons if not duplicative | Each landing must differ substantially |
| Dec 31–Jan 6 | Component-tracked inventory and photographic approval for first 5 gift sets; inspect packaging/checkout | Finalize Ramadan hub, recipient titles, internal links and corporate gift brief | Only verified bundles eligible for sales |
| Jan 7–13 | Stock/checkout/merchant feed QA for next 5 sets; ensure domain sitemap direct fetch and GSC submission | 6 gift-selection guides, accurate budget-based shopping recommendations | Budget pages require real AED prices |
| Jan 14–20 | Product QA for remaining highest-demand gift sets; test mobile options and Arabic fit charts | 5 recipients and 5 comparisons in journal or approved landings | Do not create parallel duplicate themes |
| Jan 21–27 | Monitor GSC indexing, schema, feed diagnostics, 404s and stock accuracy; fix slow endpoints | Corporate procurement and Eid decision guides | Facts, lead time and delivery limits verified |
| Jan 28–Feb 7 | Run live smoke tests, stock/reconciliation checks, bundle component counts and returns flow | Refresh gift hub, last-minute suitability and Ramadan date wording | Never guarantee delivery without operational proof |
| Feb 8–Mar 10 | Continue on-site availability, price and fulfillment QA; use official moon-sighting dates when announced | Update Ramadan -> Eid links; real content refresh and helpful customer FAQs | Update, don't mass-republish near duplicates |

## 9. Measurement and ongoing quality controls

**Before enabling commercial indexing:** verify public /robots.txt and /sitemap.xml on www, product and article canonical/hreflang, all mandatory sales pages, no broken images, valid relevant JSON-LD, all commercial stock and tax rules, critical route uptime, sample noindex, real purchase flow and Merchant Center shipping/tax consistency. Document evidence by timestamp and deployment SHA.

**Weekly:** Google Search Console indexed URL count, index exclusions, query impressions, clicks and CTR by locale, search-driven PDP views, product feed acceptance and disapprovals, mobile Core Web Vitals, 404 and server errors, adding-to-bag and completed orders. Organic conversion denominators should separate sold-out vs in-stock visits.

**AI visibility monitoring:** manually test representative natural language purchase questions across major answer engines and record date, query, surfaced site, landing URL, factual accuracy and any actual citation. Treat this as observation, not a ranking guarantee; prioritize genuine customer answers.

**Editorial QA gate:** distinct search intent; no duplicate canonical; source accuracy; truthful description; no fake availability or expertise; product links work; high-quality original imagery where feasible; bilingual editor approval; appropriate Article/Product/Breadcrumb schema; live status and site-sitemap inclusion checked after deploy.

## 10. Source/reference set

1. Google Search Central, **Optimizing your website for generative AI features on Google Search**: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
2. Google Search Central, **AI features and your website**: https://developers.google.com/search/docs/appearance/ai-features
3. Google Search Central, **Merchant listing structured data**: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
4. Google Search Central, **Spam policies for Google Web Search**: https://developers.google.com/search/docs/essentials/spam-policies
5. UAE seasonal timeline (provisional astronomical forecast): Gulf News article dated 10 October 2026, https://gulfnews.com/uae/when-will-ramadan-2027-begin-uae-astronomers-share-latest-moon-sighting-forecasts-1.500705567
6. Project evidence: docs/CONTENT-READINESS-2026-12-02.md, docs/VERIFICATION.md, docs/AUDIT-2026-12-02.md, content/ramadan-2027/manifest.json, data/ramadan-gift-concepts-2027.json.

**Governance:** changing sales policies, stock, product prices, domain, merchant feed settings or content statuses should be carried out by the authorized merchant/developer with actual merchant facts and operational testing. This audit intentionally changes none of them.
