# Arabian SouQ — release gaps and verification checklist

Updated: 2 December 2026. This is the current operational checklist, not a
claim that unfinished products or payment acceptance are live.

See [the full audit](docs/AUDIT-2026-12-02.md),
[the SEO strategy](docs/SEO-AEO-GEO-CONTENT-STRATEGY-2026-12-02.md)
and [the search checklist](docs/SEARCH-CHECKLIST-2026-12-02.md).

## Verified source improvements

- GitHub CI passed for source commit `8f266d59cfd3`: formatting, content
  validation, isolated tests, TypeScript and the production build.
- Product and guide SEO include bilingual canonical URLs, language alternates,
  verified product structured data, editorial indexing controls and a dynamic
  sitemap that excludes demonstration stock.
- Reviewed research articles now include genuine source citations and
  breadcrumbs in structured data; research drafts do not claim publication.
- The new `npm run seo:smoke` command checks publicly visible robots, sitemap,
  canonical homepages and the reviewed/draft research indexing boundary.
- The repository pins Vercel serverless region `iad1`, closer to its Neon
  production database in AWS US East. Monitor actual post-deployment errors
  before describing the intermittent connection timeouts as resolved.

## Verified production database

- The actual production migration ledger includes all eight migrations from
  `001_catalogue.sql` through `007_tax_price_mode.sql`, including both named
  `004_` migrations. **Do not reapply a migration without checking its ledger.**
- There are 58 product records: 56 preview/demonstration items (including
  the 20 draft Ramadan gift boxes and four new reference component products)
  and two active non-sample oud products. No commercial variant currently
  has available stock. The 20 draft boxes have 46 component reference lines
  and 20 distinct illustrative images; these are **not** verified merchandise.
- Ten CMS guides are published. The remaining 105 CMS guides and five recipient
  pages are still drafts; the separate research and Markdown corpora require
  editorial review, not mass publication.
- The five required store policy pages (contact, delivery, returns, privacy
  and terms) have not been published. Search indexing for commercial pages is
  intentionally withheld until those records and real products are ready.

## Required before commercial search and checkout launch

1. **Merchant content:** supply verified legal identity, monitored contact,
   accurate shipping destinations and fees, returns, privacy and sales terms
   in reviewed UAE Arabic and English. Publish them using the owner studio.
2. **Real products:** approve SKU ownership, physical stock, AED prices,
   tax treatment, actual photos, variant dimensions, care and product claims.
   Keep demonstration records as non-purchasable samples.
3. **Gift sets:** finalize exact component SKUs, compatible choices,
   available components, inclusion list, real packaging and photos,
   merchant-approved prices and delivery limits. The 40 planning concepts
   are not sellable stock.
4. **Content:** deduplicate the CMS drafts, 105 static research entries and
   105 bilingual Markdown manuscript pairs. Review facts, sources,
   original examples and Arabic; publish distinct useful guides only.
5. **Infrastructure:** Vercel's ReZ project `arabiansouq` is not
   currently listed among Git-linked projects. The production deployment API
   still returns GitHub HTTP 429 when asked to build a source commit.
   Connect the **existing** project to `imrejaul007/arabiansouq` in the
   Vercel project's Git settings, select `main`, and verify the exact
   commit after a successful build. Do not create a new Vercel project or
   change domain, DNS, canonical URLs or production secrets as a workaround.
6. **Release QA:** verify exact deployed commit, HTTPS homepage, robots,
   sitemap, 20+ linked editorial URLs, two product pages, mobile Arabic and
   English variants, metadata, structured data and runtime errors.
7. **Commerce QA:** test a real Stripe test-mode order, webhook,
   stock reservation/reconciliation and returns/refund path before
   enabling live payment acceptance or Google Merchant Center offers.

## Safe publication rules

Do not fill missing inventory with fictional stock, invent seller or
delivery policies, publish draft articles automatically, or treat generated
concept artwork as photography of a specific real SKU. Do not disclose
production credentials in Git, logs, reports or public metadata.

## Ramadan gift preparation in the owner studio

After signing in at `/en/admin` or `/ar/admin`, open
`/en/admin/gifts` or `/ar/admin/gifts`. This private table lists the
20 `concept-ramadan-*` records and identifies missing product-specific
photographs, AED prices, available inventory and the exact included
components. Select **Open product editor** to load that box in the owner
studio's product tab, filtered to its slug. The preview items remain
unavailable for purchase until verified merchant data is entered and
approved. The admin overview counts all sample gift listings, including
DRAFT records, instead of reporting only active samples.

## Additional content and gift preparation

- Twenty proposed Ramadan combinations were inserted as bilingual **DRAFT**
  sample products with disabled zero-stock variants. They are editable in
  the owner studio, but they are not offers and cannot enter the sitemap.
- The owner-only `/en/admin/seo` and `/ar/admin/seo` pages report live product,
  photo, stock, policy and editorial readiness checks. A zero-priced sample
  is labelled as awaiting approval instead of appearing free.
- All 105 structured research slugs are also present as CMS **draft** guides.
  Publishing a CMS guide that duplicates an already-reviewed research URL
  is now rejected; the editorial strategy must choose one canonical page
  rather than publishing both versions.

## Gift-approval worksheets — owner-only next phase

- `/en/admin/gifts` and `/ar/admin/gifts` now show exact preview
  component SKUs, quantities, reference catalogue values, and missing stock
  approvals. Every one of the 46 component references currently requires
  merchant verification and none is available for checkout.
- Two protected CSV exports are available from this page:
  `/api/admin/gifts/export?kind=components` (46 lines) and
  `/api/admin/gifts/export?kind=boxes` (20 lines). They include blank
  merchant-approval fields for real SKU, unit cost, inventory, final box
  price, packaging, actual imagery and signoff. All sample catalogue
  figures are explicitly labelled **unapproved reference prices, not costs**.
- Downloads are session-protected, private/no-store, and CSV text is escaped
  against spreadsheet-formula injection. No CSV upload automatically
  activates gifts or changes stock.
