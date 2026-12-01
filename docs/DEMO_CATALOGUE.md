# Researched demonstration catalogue

This batch was requested by the owner for reviewing Arabian SouQ with realistic bilingual product data. The research date is **2 December 2026, Asia/Kolkata**. It contains **16 products and 57 variants**: eight references to exact listings on `ae.almutalib.com` and eight original concepts informed by primary retailer product categories.

The complete create payloads and provenance are in [demo-catalogue.json](../data/demo-catalogue.json). Each `records[].payload` follows the native admin product contract; `provenance` is documentation and must not be sent as a product field. The import receipt is [demo-catalogue-import.json](../data/demo-catalogue-import.json).

## Assortment

| House grouping | Product                      | Arabic title                  | Variants | Data basis       |
| -------------- | ---------------------------- | ----------------------------- | -------: | ---------------- |
| Al Mutalib     | Zura Yaumi                   | زورا يومي                     |        4 | Source listing   |
| Al Mutalib     | Seyufi Salla Naqwah          | سيوفي سلا نقوة                |        4 | Source listing   |
| Al Mutalib     | Muri Double Super            | موري دبل سوبر                 |        4 | Source listing   |
| Al Mutalib     | Bol Muri Naqwah              | بول موري نقوة                 |        4 | Source listing   |
| Al Mutalib     | Dehen Oud Seylani Qadim      | دهن عود سيلاني قديم           |        3 | Source listing   |
| Al Mutalib     | Dehen Oud Royal Trat         | دهن عود رويال ترات            |        3 | Source listing   |
| Al Mutalib     | Dehnal Oud Hindi Seyufi      | دهن عود هندي سيوفي            |        3 | Source listing   |
| Al Mutalib     | Dehen oud combodi pursat     | دهن عود كمبودي بورسات         |        3 | Source listing   |
| Al Mutalib     | Majlis Bakhoor               | بخور المجلس                   |        2 | Original concept |
| Al Mutalib     | Soft Musk Attar              | عطر زيتي بطابع المسك          |        2 | Original concept |
| Al Rida        | Everyday Open Abaya          | عباية مفتوحة للاستخدام اليومي |        8 | Original concept |
| Al Rida        | Gathering Jalabiya           | جلابية للمناسبات              |        8 | Original concept |
| 10 Stone       | Geometric Pendant Necklace   | قلادة بتعليقة هندسية          |        2 | Original concept |
| 10 Stone       | Minimal Bracelet             | سوار بسيط                     |        4 | Original concept |
| Arabian SouQ   | Everyday Tasbih — 33 Beads   | مسبحة يومية من ٣٣ حبة         |        2 | Original concept |
| Arabian SouQ   | Ramadan Hospitality Gift Box | صندوق هدايا رمضان للضيافة     |        1 | Original concept |

The stored categories are `oud` (five products, including the bakhoor concept), `fragrance` (five, including four oud oils), `fashion` (two), `jewellery` (two), and `gifts` (two). The house counts are Al Mutalib 10, Al Rida 2, 10 Stone 2, and Arabian SouQ 2.

## Source references and limits

The wood references use the source's 12 g, 60 g, 120 g and 250 g size options, with prices tied to each size. The oil references use the source's 3 ml, 6 ml and 12 ml options. These AED amounts are preview reference values observed during research; they are not approved Arabian SouQ selling offers. Source availability was not imported.

| Source product           | Exact page                                                                 | Vendor recorded on the source |
| ------------------------ | -------------------------------------------------------------------------- | ----------------------------- |
| Zura Yaumi               | [Product page](https://ae.almutalib.com/products/zura-yaumi)               | Al Mutalib                    |
| Seyufi Salla Naqwah      | [Product page](https://ae.almutalib.com/products/seyufi-salla-naqwah)      | Al Mutalib                    |
| Muri Double Super        | [Product page](https://ae.almutalib.com/products/muri-double-super)        | RAEES AL OUD                  |
| Bol Muri Naqwah          | [Product page](https://ae.almutalib.com/products/ball-muri-naqwah)         | RAEES AL OUD                  |
| Dehen Oud Seylani Qadim  | [Product page](https://ae.almutalib.com/products/dehnal-oud-seylani-qadim) | RAEES AL OUD                  |
| Dehen Oud Royal Trat     | [Product page](https://ae.almutalib.com/products/dehnal-oud-royal-trat)    | RAEES AL OUD                  |
| Dehnal Oud Hindi Seyufi  | [Product page](https://ae.almutalib.com/products/dehnal-oud-hindi-seyufi)  | RAEES AL OUD                  |
| Dehen oud combodi pursat | [Product page](https://ae.almutalib.com/products/dehen-oud-combodi-pursat) | antiqueoud                    |

Grouping these references in the Al Mutalib house is a demonstration catalogue decision, not a statement that Al Mutalib manufactured every source-listed item. The original vendor is visible in the product specifications and preserved in the manifest. The manufacturer remains unconfirmed. Arabic source-product titles are draft transliterations for review.

Zura Yaumi and Muri Double Super have a supplier statement of Assam, India; that statement is attributed and has not been independently authenticated. Other origins remain unspecified. Geographic words in oil product names were not converted into verified country-of-origin claims. Purity, age, wild harvest, certification, ingredients and performance claims were not imported from generic source-page marketing.

Source naming inconsistencies are preserved in provenance: Muri Double Super has different wording in its description, and Bol Muri Naqwah has spelling differences between its title, URL and description. A source homepage link associated with Hindi Muri Super resolved to the Bol Muri page, so no duplicate product was created from that link. An anomalous packaging add-on price was excluded.

## Original complementary concepts

The complementary assortment covers home fragrance, personal fragrance, clothing, jewellery and gifting. All eight concepts have original bilingual copy and **invented demonstration prices**, not copied competitor offers or asserted market averages. Proposed sizes, finishes, measurements and gift contents remain unconfirmed.

The research supports product types and assortment choices:

- [Al Mutalib's format guide](https://ae.almutalib.com/blogs/news/oud-wood-oil-perfume) and [Ajmal's bakhoor set](https://in.ajmal.com/collections/ramadan-exclusive-collection/products/bakhoor-giftset-pack-of-4-20-gms-each) informed the separate bakhoor concept. No separate matching Al Mutalib bakhoor listing was verified.
- [Ajmal's Mizyaan attar](https://in.ajmal.com/products/mizyaan-concentrated-perfume-perfume-14ml-for-unisex/) informed the fragrance-oil category. Its formulation, branding and price were not transferred to the Soft Musk concept.
- [Hanayen's open abaya](https://hanayen.com/collections/our-abaya-collection/products/emirati-cut-abaya) and [Kashkha's jalabiya](https://www.kashkha.com/products/u26jbcaalnvgu901) informed the two apparel formats. Their fabric and accessory claims were not copied.
- [Damas's Kanzi collection](https://www.damasjewellery.com/brands/kanzi) informed complementary necklace and bracelet categories. The 10 Stone concepts make no precious-metal, gemstone or certification claim.
- [Craftihouse's 33-bead tasbih](https://craftihouse.com/33-beads-tasbih-prayer-beads-tasbih-misbaha/) informed the bead-count format. Combining a tasbih, attar and bakhoor into the Ramadan box is an original proposed bundle, not verified inventory or a component-stock integration.

## Images

Four source photographs show loose oud pieces without visible branding or packaging. One shared Al Mutalib-labelled oil illustration is used for Seylani Qadim and Royal Trat, matching the source's shared featured image. It is explicitly described as shared imagery; bottle text does not verify the exact product, formulation or size.

The source photographs for Hindi Seyufi and Combodi Pursat display other branding and were not reused. Those two entries, along with the eight original concepts, use existing unbranded editorial category images. Each sample explains that its illustration does not show a verified stocked item. Competitor product photography was not copied for the concepts.

The five selected source assets are uploaded through the authenticated native media endpoint to the existing public Vercel Blob store. The endpoint re-encodes WebP and strips metadata. Original URLs, input checksums and the resulting public image URLs are recorded in the manifest. No image proxy, commerce provider connection or source-store API integration is required.

## Import and lifecycle

Each product is created with `status: "ACTIVE"`, `isSample: true`, a `demo-` slug and `DEMO-` variant SKUs. Every variant is active for browsing but has **zero stock and zero reservations**. ACTIVE makes the sample visible; it does not authorize a sale. Product pages label prices as indicative and allow only the preview bag. The server excludes sample records from payable quotes, and both global checkout and indexing remain disabled.

The owner-authorized import uses the native product API. It creates records without overwriting existing merchant data and benefits from the normal bilingual validation, transaction and audit trail. Password and session values remain in memory for the operation and are not included in the manifest, receipt, source or Git. The importer signs out after verification.

Individual sample product pages have `noindex` and omit Product/Offer structured data. Samples are excluded from the sitemap. Before enabling indexing for a real assortment, archive the demo records or replace every commercial detail with reviewed merchant data: collection pages can otherwise continue to display sample names and preview prices.

The existing offline design collection and optional `db:seed -- --samples` development drafts are separate from this explicit owner-requested live database batch. Re-running the default seed does not install this manifest. Review any future re-import against current slugs, SKUs and merchant edits; never overwrite a record merely because it has a demo prefix.

## Verification

Import verification is recorded in the receipt after all product fields, variant prices and zero-stock values have been read back from the authenticated API. Public English and Arabic catalogue reads, sample product rendering, image delivery, preview-bag behaviour, checkout gating and sitemap exclusion are checked separately from data persistence. This catalogue review does not claim payment, email, courier or real-order activation.
