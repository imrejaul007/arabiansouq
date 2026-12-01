# Arabian SouQ catalogue and bilingual content

## Source of truth and preview behavior

The native PostgreSQL database is the source of truth for published brands, products, variants, inventory and editable store information. When a database is configured, an empty or unavailable native catalogue is not silently replaced with sample offers. Without a database, the application can render its built-in design collection for review.

Both Neon production and development are verified with the three project migrations and four founding brands, with zero products, orders and owner credentials at that checkpoint. This intentionally empty catalogue is the starting point for merchant data, not a missing sample import. The production runtime connection variable and permissions are configured; connectivity from the new deployment is tracked separately in [DATABASE.md](DATABASE.md) and [VERIFICATION.md](VERIFICATION.md).

The built-in collection contains 16 **design sample** products: four fragrance concepts, two oud/bakhoor concepts, four fashion concepts, three jewellery concepts and three gift concepts. Each has `sample: true` and unavailable variants. Indicative AED prices and editorial images are layout material, not approved selling offers or verified SKU photographs. Paid checkout must reject sample records.

The default seed command adds founding brands only. Optional `--samples` creates draft sample products with zero inventory. It preserves existing records and never overwrites merchant edits. Real catalogue entries must be reviewed in both languages before activation.

## Brand registry

| Stable brand ID | English display name | Arabic draft |
| --------------- | -------------------- | ------------ |
| `al-mutalib`    | Al Mutalib           | المطالب      |
| `10-stone`      | 10 Stone             | 10 ستون      |
| `al-rida`       | Al Rida              | الرضا        |
| `arabian-souq`  | Arabian SouQ         | السوق العربي |

Arabic display choices require owner approval. A wordmark is plain text; it is not an invented reconstruction of a brand emblem. Supply approved owned logo assets before applying them to packaging or product photography.

The studio can add a brand with a stable handle, bilingual name, tagline and description, image, wordmark and active status. `src/lib/brands.ts` supplies the server's active registry. The homepage, directory and brand routes use that registry, allowing new brands without editing a fixed union of brand IDs. The static founding registry is only the unconfigured-preview fallback. Active products must be archived or moved before their brand is deactivated.

## Catalogue contract

`src/lib/catalog.ts` defines `Locale`, `Localized`, `BrandId`, `CategoryId`, `Product`, `Brand` and `Category`, along with display helpers and the sample collection. `BrandId` supports future stable brand handles. The initial categories are `fragrance`, `oud`, `fashion`, `jewellery` and `gifts`.

`src/lib/store-catalog.ts` provides the server interfaces:

- `getCatalogPage({ locale, first, after, query, sortKey, reverse })` for bounded cursor pagination.
- `getCatalog(locale, limit, query)` for bounded collection selections.
- `getStoreProduct(slug, locale)` for a product and its exact variants.

Native queries bind filter values as SQL parameters. Category and brand filters use `category:<id>` and `brand:<id>`. Search checks bilingual text; sorting/cursors use a deterministic identity tie-break. The browser's collection queries and the sitemap consume the same public catalogue interface.

| Record     | Key information                                                                                                               |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Brand      | Stable handle, bilingual text, active status and image                                                                        |
| Product    | UUID, stable URL slug, brand, category, bilingual name/description/story, status, photographs, specifications and sample flag |
| Variant    | UUID, unique SKU, bilingual option label, integer price in AED fils, stock on hand, stock reserved and active status          |
| Store page | Allowed information-page slug, bilingual title and plain-text body, published state and server update timestamp               |

`formatPrice` uses `Intl.NumberFormat` for Arabic or English UAE formatting. It is display formatting, not currency conversion or a price authority. Native server quotes calculate the payable total from stored integer amounts and the approved shipping/tax settings. The initial money model is AED and prices are tax-exclusive; extend the full model before introducing another currency.

Variant IDs identify the precise size, capacity or other option. `commerceVariantId` carries the native variant ID used for checkout. The server must resolve it again and verify sellability and stock. A browser-supplied name, image, price or availability flag cannot authorize a sale.

## Product and image approval

Supply real product photographs through the authenticated image upload and catalogue editor. Public image URLs are constrained to local `/images/` assets and HTTPS public Vercel Blob storage URLs accepted by `src/lib/media.ts`. Image hosting alone does not establish ownership or prove that a picture is of the named SKU.

Review category-specific information before making a real product active:

- Fragrance: actual format, capacity, approved composition claims, use and storage information.
- Oud/bakhoor: verified lot, provenance, treatment and use information where claimed.
- Jewellery: confirmed materials, dimensions, sizing, care and any certification claims.
- Apparel: actual fabric information, garment measurements, available sizes and care.
- Gifts: exact included items, chosen variants, packaging and stock model.

The design samples do not assert fragrance performance, oud species/grade, precious-metal purity, gemstone identity, hypoallergenic properties or fabric composition. Do not convert creative mood text into factual product claims.

The gift builder selects exact native variants and validates the selected combination before adding it to the bag. A separately sold pre-packed gift is its own stocked product unless a verified component-inventory model is implemented. Sample `components` references describe a design concept; they do not automatically decrement underlying inventory.

## Arabic and English

`src/lib/i18n.ts` supplies locale dictionaries and language helpers. Arabic is the default language. Arabic documents use `lang="ar" dir="rtl"`; English documents use `lang="en" dir="ltr"`. Bilingual names, descriptions and variant labels are required for merchant-entered catalogue data.

Keep fit, materials, dimensions, contents, care and operating terms equivalent across languages. Use logical spacing and isolate mixed-script SKUs, telephone numbers and prices when needed. Locale changes preserve equivalent routes and browsing context. Local bag and saved-item state belongs to the browser, not a registered customer account.

## Editable business information

The owner manages ten information pages in **Content & languages**. `src/lib/policies.ts` supplies safe unpublished starting text; `src/lib/content-store.ts` stores reviewed overrides in `commerce_settings` under the `pages` key. Each allowed slug has bilingual `title` and `body`, a `published` flag and a server-generated `updatedAt` timestamp.

The public renderer uses only valid published overrides, rendering body text through React rather than interpreting HTML. Drafts do not replace the preview with unapproved commitments. Admin writes require authenticated same-origin requests, bounded input, valid bilingual fields, optimistic concurrency and a transaction audit. Saving one page preserves the others.

Publishing requires replacing the supplied preview copy in both languages. Published contact, delivery, returns, privacy and terms pages are prerequisites for checkout readiness. Unpublishing one of these removes that readiness. Unpublished information pages have `noindex` metadata and are omitted from the sitemap.

The editor is not a legal-policy generator. The merchant must provide its actual legal identity, customer contacts, destinations, shipping/returns terms and data-processing practices. A `SUPPORT_EMAIL` setting displays a contact address but does not create an email delivery service.

## Journal and discovery

`src/lib/editorial.ts` defines six original bilingual guides covering gift selection, fragrance choice, clothing fit, jewellery decisions, welcoming guests and Ramadan gifting. Each guide has a localized title, excerpt, sections, category image and approximate reading time. `relatedProducts` contains sample product slugs for the preview. With a native database, related recommendations are drawn from the relevant live category.

Article and breadcrumb structured data match visible localized content and canonical URLs. No author identity, publication date, review score or product-specific certification is invented. Social cards use the guide's own image. Category images remain editorial illustrations unless actual product photography is supplied.

The sitemap excludes samples, includes only published information overrides, pairs translated product URLs by stable product identity and validates product image hosts. It fails closed if it cannot traverse the complete supported catalogue. See `LAUNCH.md` for production discovery gates and the current pagination bound.

## Before a real sale

Replace and verify all sample commercial details; do not rely on a flag change alone. Publish the actual policies in both languages, configure server-side payment/shipping/tax settings, confirm stock and exact variants, and complete a real processor test flow. Verify cancellation, reservation reconciliation, order tracking and the documented refund procedure. A deployed catalogue is not proof that payment, email or fulfilment services have been activated.
