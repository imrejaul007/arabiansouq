# Ramadan implementation handoff

This document describes the implemented application and the owner/developer workflow. It is not a production deployment record. The release owner must add the final commit, full-suite results, deployment verification and current merchant-data findings to [VERIFICATION.md](VERIFICATION.md). Production products and owner credentials can change independently of this release; preserve them and recheck their current state instead of relying on the earlier empty-store audit baseline.

The application keeps its catalogue, content, gift composition, stock, orders and audit history in native PostgreSQL/Neon. It does not use Shopify. This implementation creates no merchant products, stock quantities, seller policies, payment accounts or owner passwords. Existing owner credentials and catalogue records remain the starting point for activation.

## Routes and content

Use `/en` or `/ar` before each storefront path below. Arabic renders right to left; both languages have equivalent content routes.

| Route                             | Purpose                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------- |
| `/ramadan-gifts`                  | Substantive Ramadan gift-ideas hub, product-type guidance and stock-aware finder |
| `/ramadan-gifts/{recipient}`      | Owner-published recipient collection with matching real inventory                |
| `/journal` and `/journal/{slug}`  | Native published bilingual guide library and complete articles                   |
| `/gifts`                          | Gifting entry page linking discovery, guides and actual available products       |
| `/gift-builder`                   | Personal selection of separately priced ordinary variants                        |
| `/products/{slug}?variant={UUID}` | Exact size/option, attributes, photographs and fixed-set contents                |
| `/admin`                          | Existing owner sign-in and native product, order, content and editorial studio   |

Nonlocalized infrastructure routes include `/sitemap.xml`, `/robots.txt`, `/feeds/google/en`, `/feeds/google/ar`, and the authenticated `/api/admin/editorial` endpoint. Existing native checkout, order and policy routes remain in use.

### Ten original English/Arabic guides

Source: `src/lib/content/ramadan-guides.ts`. Every slug below resolves under `/en/journal/` and `/ar/journal/` after native publication. These are complete articles with structured sections, lists/tables where useful, related links and source explanations. Product associations start empty so editorial guidance does not manufacture an offer.

| Slug                                  | English title                                             | Arabic title                                         |
| ------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------- |
| `ramadan-gifts-abu-dhabi-guide`       | How to choose a Ramadan gift in Abu Dhabi                 | كيف تختار هدية رمضانية في أبوظبي؟                    |
| `choosing-abaya-gift-size`            | How to choose an abaya gift: size, length and fit         | اختيار العباية هدية: المقاس والطول والقصّة            |
| `jalabiya-fabrics-and-fit`            | Choosing a jalabiya: fabric, lining and comfortable fit   | اختيار الجلابية: القماش والبطانة والقصّة المريحة      |
| `choosing-jewellery-gift`             | How to choose a jewellery gift with confidence            | كيف تختار هدية من الحلي بثقة؟                        |
| `attar-and-dehn-al-oud`               | Attar and dehn al oud: how to choose a fragrance gift     | العطر الزيتي ودهن العود: كيف تختار هدية عطرية؟       |
| `oud-chips-and-bakhoor`               | Oud chips and bakhoor: choosing a gift for the home       | العود والبخور: اختيار هدية للبيت                     |
| `choosing-tasbih-gift`                | Choosing a tasbih gift: beads, feel and personal details  | اختيار المسبحة هدية: الخرز والملمس والتفاصيل الشخصية |
| `packing-fragrance-clothes-jewellery` | How to pack fragrance, clothing and jewellery in one gift | كيف تغلّف العطر والملابس والحلي في هدية واحدة؟        |
| `corporate-ramadan-gift-planning`     | Planning corporate Ramadan gifts in Abu Dhabi             | التخطيط لهدايا الشركات الرمضانية في أبوظبي           |
| `arabic-ramadan-gift-messages`        | Arabic Ramadan gift messages, with English meanings       | عبارات عربية لبطاقات الهدايا الرمضانية               |

### Five recipient drafts

The editorial seed prepares these as **drafts**. Review the text and qualifying product selection before publication. Draft pages are not public recipient collections, and publication alone does not make an empty collection search-ready.

| Editorial slug            | Public path after publication |
| ------------------------- | ----------------------------- |
| `ramadan-gifts-for-her`   | `/ramadan-gifts/for-her`      |
| `ramadan-gifts-for-him`   | `/ramadan-gifts/for-him`      |
| `ramadan-gifts-parents`   | `/ramadan-gifts/parents`      |
| `ramadan-gifts-hosts`     | `/ramadan-gifts/hosts`        |
| `ramadan-gifts-corporate` | `/ramadan-gifts/corporate`    |

`npm run db:seed:editorial` inserts missing entries: ten published guides and five recipient drafts, with revisions and audit records. It does not overwrite an existing slug or merchant edit. Running the seed is an intentional content-publication step on the selected database; an application deployment alone does not run it.

## Owner workflow

Sign in at the existing owner studio. Preserve the current account; this release does not reset it or create a replacement. First-owner setup is relevant only to a separate environment whose authenticated setup state explicitly permits it. Never put a setup capability or password in public documentation, query strings or logs.

1. **Review existing products and brands.** Confirm Al Mutalib, 10 Stone, Al Rida and any additional brand records against actual merchant information. Review English/Arabic text, genuine photographs, SKUs, prices, stock, material claims, measurements and sample flags. A sample flag change does not verify the underlying product.
2. **Complete exact options.** Enter size, garment length in centimetres, colour, material, finish, volume in millilitres or weight in grams where verified. Leave unknown facts blank. An optional exact-option photograph can be uploaded or selected from an approved image URL. Product selection, bag, social/schema output and feed use the corresponding photograph instead of guessing a colour-to-image relationship.
3. **Set gift discovery facts.** Under product gifting, choose Ramadan/Eid, suitable recipients, product type, whether the recipient's size must be known, and whether packaging is included in the approved price. Supported types cover abaya, jalabiya, jewellery, attar, dehn al oud, oud, bakhoor, tasbih and gift set. These flags do not create stock or services.
4. **Configure a fixed set when applicable.** Choose component inventory, set the parent's own stock to zero, enter its approved selling price, and list each exact component as `SKU,quantity` per set. Include a box or pouch explicitly when its inventory must be tracked. Physical packaging can be active with individual purchase disabled. Independently stocked preassembled gifts use their own standalone stock instead.
5. **Edit Guides & Ramadan.** Manage bilingual titles, excerpts, structured sections, lists, tables, source explanations, related guides, selected product slugs, safe links, landing product queries and SEO overrides. Drafts can contain incomplete translations; publication requires complete bilingual content. Published landing paths remain stable.
6. **Review store information and settings.** Complete or verify the actual contact, delivery, returns, privacy and terms pages, delivery countries/fees and tax interpretation. Configure only the services the merchant actually supplies. Then verify product selection and checkout in both languages before sales activation.

Editorial writes authenticate on the server, enforce the request origin and bounded validated input, reject stale edits, and commit the entry, immutable revision and audit record together. Published public text is cached separately from private drafts and current inventory; a successful edit invalidates the publication cache. Saving an already published entry as a draft unpublishes it immediately. There is no separate unpublished edit layered over an unchanged live article.

## Finder, stock and order behavior

The finder queries real active, non-sample, positive-price public variants. Recipient, product type, budget, known-size and component availability filters run before pagination. A cheaper sold-out option cannot place an available expensive option into a lower budget selection. Sets inherit the need to know size from marked component products. Missing recommendations remain an empty or unavailable state rather than being replaced by invented inventory.

Fixed sets support up to 25 distinct physical components, with 1–100 units per component per set. Nested sets, cycles and duplicate references are rejected. The parent price is authoritative. Direct purchases and all sets sharing a physical SKU contribute to one aggregate reservation. Checkout locks inventory consistently, verifies the signed quote again and records exact parent/component details plus immutable physical inventory quantities. Payment, expiry and cancellation settle those historical quantities even after a later composition edit. The owner packing view shows the actual component quantities for the purchased number of sets.

The personal builder includes fragrance, oud, jewellery, clothing and gifts/tasbih. It selects ordinary variants, requires explicit choices for sized/multiple-option items, and does not imply a shared box or packing service. Packaging is included only when the product states it. One multiline Arabic/English gift message is supported for the whole order. Multi-recipient shipping, per-recipient messages, promised delivery dates and a corporate quotation/approval workflow remain separate work.

Checkout retains uncertain/pending attempts safely, supports an explicit new purchase after a verified terminal result, and offers audited provider-verified payment-review recovery. Reconciliation leases and backs off failed provider reads so later orders can progress. Identity mismatches and disputes remain blocked. Partial refund approval means an audited price adjustment retaining all listed items, not an item-removal or partial-shipment operation. See [COMMERCE.md](COMMERCE.md) for the operational details.

## Tax, search and feed gates

`pricesIncludeTax` is optional and defaults to the existing exclusive-price interpretation. In inclusive mode, VAT is extracted from the stored merchandise and taxable delivery amounts; it is not added a second time. New orders snapshot mode and rate. Changing the setting does not convert stored prices, establish tax registration or alter existing order totals. Review the merchant's actual price basis and tax facts before changing it.

Search and checkout have independent gates:

- `LAUNCH_READY` applies only in an eligible production environment. Published substantive guides and the unfiltered Ramadan ideas hub can become indexable before sales activation. Drafts and the original design-sample articles stay excluded.
- Commercial indexing additionally requires the real published seller policies, genuine eligible products/brands and relevant content for the route. Recipient collections require matching available inventory. Arbitrary filtered search combinations remain noindex; continuation pages and language changes handle cursors explicitly.
- `COMMERCE_CHECKOUT_ENABLED`, valid saved settings, published policies, supported delivery and secure payment configuration are all required for checkout. Neither editorial publication nor an environment flag alone establishes payment readiness.
- Canonicals, reciprocal language alternatives, Article/Breadcrumb data, exact variant URLs, truthful Product/ProductGroup data and actual social images are implemented. No rating, certification, GTIN or MPN is invented.
- The sitemap traverses the supported catalogue completely. Export errors, repeated cursors or an exceeded bound return retryable failure rather than a successful partial export. The current bound is 2,000 products per language; partition the export before exceeding it.
- `/feeds/google/en` and `/feeds/google/ar` require commerce/search readiness, AE shipping, usable SKU/product data and actual approved product photos. Positive-tax prices require inclusive mode so product page, feed and checkout agree. The feed uses exact variant identifiers, links, stock, prices and known dimensions; unavailable or incomplete export returns HTTP 503 with `Retry-After`. Its bounded implementation supports 40 pages of 50 products and a 4 MB document.

No Search Console or Merchant Center account configuration, submission, approval, domain purchase or domain verification is claimed by this implementation. Those are separate owner-account actions after the final public origin and release behavior are verified. Search markup and content do not guarantee rankings, rich results or AI citations. See [MERCHANT-FEED.md](MERCHANT-FEED.md).

## Developer release procedure

1. Recheck the exact target branch, application revision, existing catalogue/policy state, owner access and migration ledger. Preserve merchant records and credentials. Record current findings separately from the historical audit baseline.
2. Validate migrations in the isolated database branch first. Apply numbered migrations with the controlled migration identity, followed by `db/runtime-grants.sql`. The upstream `004_commerce_reconciliation.sql` plus Ramadan migrations `004_commerce_recovery.sql` through `007_tax_price_mode.sql` cover recovery, editorial storage, gift inventory and tax price mode; keep both full `004` filenames. Preserve already recorded checksums; new schema fixes require a new migration.
3. Run the approved editorial seed on the intended database and confirm both publication states and preservation of existing edits. It must not import sample merchandise. Keep privileged migration credentials out of the application runtime.
4. Complete the final combined checks for the exact release: `npm ci`, `npm test`, `npm run typecheck`, `npm run build`, and `npm run format:check`. Record the actual outcomes and release revision. Deploy through the existing project and verify health, owner access boundaries, native publication, both language layouts, product/variant photos, empty/failure states, robots and sitemap on that deployment.
5. Enable the intended editorial indexing gate only after public content/origin verification. Keep commercial readiness tied to approved real products and policies. Complete a genuine processor test-mode purchase, cancellation, expiry, refund/recovery and fixed-set stock check in the appropriate test environment before enabling live checkout. Verify the deployed reconciliation schedule, not merely its source configuration.
6. Verify the live feed only when all its prerequisites are met; arrange any search or merchant submission separately through the owner's account. Update [VERIFICATION.md](VERIFICATION.md) with observed deployment, HTTP and browser evidence.

### Rollback and verification limits

Application rollback must remain compatible with the applied schema, component snapshots and inclusive-tax orders. Keep database migrations forward-only and retain order, stock-reservation, payment and editorial history. A previous code deployment does not undo a content publication, consumed stock or processor transaction. Restore reviewed content deliberately through the owner workflow or controlled revision recovery; avoid restoring an older database over newer orders. Coordinate access-secret rotation with the order-access model and preserve environment separation.

The commerce checkpoint passed **76 focused tests**, TypeScript checking and diff whitespace validation. These cover real temporary PostgreSQL migrations, shared-stock reservations/settlement, quote changes, idempotency, payment/refund recovery, tax arithmetic and provider request construction. Separate focused SEO/feed/content checks were also run during implementation. The final combined source passed 166 tests, typechecking, formatting and a clean production build; production dependencies report zero known vulnerabilities. See the Ramadan section in `VERIFICATION.md` for database and deployed acceptance evidence.

PGlite tests execute actual PostgreSQL SQL but serialize their embedded connection. Independent review also checked lock ordering and foreign-key compatibility; this does not constitute a multi-connection production load test. Provider tests use mocks and do not prove a merchant's live payment account or webhook configuration.

Remaining merchant inputs are approval/correction of existing real product facts, stock and photographs; seller identity and policies; delivery and tax decisions; payment-account configuration and acceptance; and a monitored support process. Notification delivery, lost-link email recovery, courier booking, shipment tracking integrations and corporate service promises require their own verified implementation and operational inputs. Use [RAMADAN-MERCHANDISING.md](RAMADAN-MERCHANDISING.md), [CATALOG.md](CATALOG.md), [COMMERCE.md](COMMERCE.md) and [LAUNCH.md](LAUNCH.md) for the detailed checklists and contracts.
