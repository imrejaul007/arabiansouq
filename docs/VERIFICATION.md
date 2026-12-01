# Arabian SouQ verification record — 1 December 2026

This record separates the previously observed public preview release from the native-commerce source changes. A source test, an embedded PostgreSQL test and a live merchant transaction are different kinds of evidence.

## Successful GitHub and ReZ preview release

The original access problems were resolved by the owner connecting the intended GitHub repository and ReZ Vercel account. The subsequent release was observed successfully:

| Item              | Verified value                                                   |
| ----------------- | ---------------------------------------------------------------- |
| Repository        | `https://github.com/imrejaul007/arabiansouq`                     |
| Branch and commit | `main` at `b230f622456f077ba3143d250b6b442e2121665a`             |
| Vercel team       | ReZ, slug `re-z`, ID `team_SZ5yAj2QhqEaAzaWqn5zJt0D`             |
| Vercel project    | `arabiansouq`, ID `prj_LViovvKOXwJiMjjemXJqdo41zA1y`             |
| Deployment        | `dpl_6CE8vmKthX6HubZ2NEnApsinJcTp`, `READY`, production, Node 24 |
| Public storefront | `https://arabiansouq.vercel.app/en` and `/ar`                    |
| Operations route  | `https://arabiansouq.vercel.app/en/admin`                        |

The direct-file deployment used 97 exact files verified against Git content hashes. Automatic Git deployment linking was not established at that point because the ReZ GitHub login connection was still required; the observed direct deployment succeeded independently.

For that release, the automated verification recorded **55 passing tests**, a passing TypeScript check, a successful optimized Next.js build and passing formatting. The production dependency registry audit reported zero known vulnerabilities at that time; that result is not a security guarantee or a claim about a later dependency set.

### Observed public behavior of that release

- Arabic and English homepages rendered with RTL/LTR direction, expected fonts and images.
- Canonical metadata used `https://arabiansouq.vercel.app`; the preview remained `noindex`.
- Quantity two of Sahar Attar showed an AED 380 preview subtotal.
- The admin preview showed 16 sample products and three founding product houses, without invented orders or revenue.
- `GET /api/health` returned 200 with commerce unconfigured and checkout disabled.
- `POST /api/commerce/checkout` returned 503 while unconfigured. A cross-origin request returned 403.
- `robots.txt` did not advertise a production sitemap; the preview sitemap was empty.

The earlier local browser checks also covered saving a favourite, retaining a search query when changing language, English/Arabic oud search, and selecting the exact Noor Abaya M variant. Two local 390 × 844 CSS-pixel viewports were inspected for mobile layout; both languages had matching content/scroll widths and no horizontal overflow in the inspected flows. This was browser layout inspection, not a physical iOS/Android device test. The temporary layout harness was removed and production framing restrictions were restored.

## Native-backend source changes

The current work replaces the original provider integration with a native PostgreSQL catalogue, brand registry, orders and owner studio, plus a separate payment adapter. Historical test counts above must not be used as proof of these replacement paths. Publishing the replacement requires a new build and deployment record.

The SEO/content portion now includes:

- Canonical-origin validation and staging-safe launch checks.
- Dynamic brand pages and homepage house listings.
- Localized social cards and truthful Article/Breadcrumb structured data.
- Native catalogue sitemap pagination, sample exclusion, reciprocal product-language mapping and approved image hosts.
- A native bilingual store-page editor, authenticated pages API, draft/publish storage and public plain-text rendering.
- Required published contact/delivery/returns/privacy/terms before policy readiness, with safe failure behavior.
- Dynamic information pages and locale metadata so new published content is reflected without a redeployment.
- Guest-order navigation without a fabricated registered-account or email service.

### Focused checks actually completed

Command:

```sh
node --conditions=react-server --import tsx --test tests/seo.test.ts tests/content-store.test.ts
```

Observed result: **17 tests passed, zero failures**.

The ten SEO tests verify invalid-origin handling; local/preview indexing prevention; localized social images and reciprocal alternates; Article facts without invented dates/authors; complete pagination; disabled/sample-only feeds; image host filtering; filtered empty pages; duplicate identity and cursor rejection; and fail-closed behavior for incomplete or failed catalogue traversal.

The seven content/indexing tests verify unpublished defaults, refusal to publish unchanged preview copy, bounded bilingual content, invalid timestamp/slug/field rejection, required-policy readiness, missing-database behavior and authenticated/origin-protected private APIs. The persistence test runs the actual catalogue and commerce migrations in PGlite, an embedded PostgreSQL engine. It verifies SQL round trips, preservation of other pages, stale-edit rejection, audit recording and transaction rollback after an injected audit-write failure. A second database test verifies that only an active real bilingual product with an active brand and priced variant can enable indexing; drafts, sample-only catalogues, missing Arabic and inactive brands/variants fail that gate. Sold-out real products can remain discoverable. These tests do not claim a remote production database connection or real merchant content.

Formatting was applied to the changed SEO/content files. A scoped admin stylesheet adds wrapping headers, bounded file/form inputs, 44-pixel controls and readable mobile input text. The new authenticated admin editor still needs browser verification against its configured database; a stylesheet review is not a completed live interaction check. A whole-project TypeScript run during the backend replacement found transient errors in paths still being replaced. The later passing integrated checks below supersede that intermediate run; neither establishes live database or payment behavior by itself.

## Integrated native release checks

The completed native implementation passed **93 tests, zero failures**, the whole-project TypeScript check, `git diff --check`, Prettier formatting, and the optimized Next.js 16.4.6 production build on Node.js 24. The build includes the native admin, checkout, quote, tracking, payment webhook, reconciliation, and health routes. A case-insensitive scan of current source, tests, and documentation found no references to the removed commerce provider.

The full suite includes actual SQL migrations and transactions using temporary PGlite databases for owner setup/sessions, catalogue changes, policy publishing, catalogue pagination, stock reservations, order retries, payment replay, cancellation, refund synchronization, and rate limits. Payment transport tests verify the current API fields, signature checks, safe checkout destinations, live/test isolation, and successful-versus-pending refund totals. The payment regression suite also rejects totals below the gateway minimum, releases a confirmed first-attempt rejection without releasing later ambiguous retries, and reconciles a verified late-payment refund without another stock adjustment. These checks do not contact a merchant payment account.

The ReZ project has a connected public Blob store for product images. Its production environment has the canonical application URL and distinct securely generated session, checkout-access, and reconciliation secrets. No owner password has been generated. Neon provisioning and the runtime/owner-setup verification steps are recorded below. The merchant payment keys/webhook secret, real catalogue inventory and approved merchant policies remain outstanding; enabling owner setup must not enable checkout or public indexing.

The source schedules a daily authenticated reconciliation invocation at 03:00 UTC; requests skip cleanly while no database is configured. Production deployment and public HTTP evidence are recorded below. A successful scheduled invocation and browser interactions still require their own observed results.

## Neon infrastructure, schema and permission verification

The release operator confirmed that Neon is connected under **Rejaul** and provisioned a dedicated **Arabian SouQ** project, `misty-pine-48622289`, in AWS `us-east-1`, using **PostgreSQL 18** and database **`arabiansouq`**. Production branch: `br-fragrant-bread-bb4e0fj5`. Development branch: `br-withered-field-bbya7wfb`.

| Check                                   | Observed state at this checkpoint                                                                                                                        |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neon project, database and two branches | Provisioned                                                                                                                                              |
| Development and production schemas      | All three migrations applied with exact committed SHA-256 checksums                                                                                      |
| Seed/read-back on both branches         | 4 founding brands, 0 products, 0 orders, 0 owner credentials                                                                                             |
| Restricted production runtime role      | `arabian_app` created; no superuser/create-role/create-database/replication/bypass-RLS flags, no memberships or schema CREATE                            |
| Runtime grant checks                    | Required reads succeeded; audit edits, order deletion and migration-record writes are forbidden; exact grants recorded in `DATABASE.md`                  |
| Production pooled Vercel `DATABASE_URL` | Stored as a sensitive production value; deployed HTTP health now confirms configured and reachable native database                                       |
| Production owner setup                  | Sensitive token hash stored and authentication enabled; Preview authentication disabled; owner chooses the password through the private one-time handoff |
| Checkout and indexing                   | Both remain disabled                                                                                                                                     |
| Payment and commercial launch           | Awaiting merchant account/credentials, approved catalogue, bilingual policies and delivery/tax inputs                                                    |

The earlier native release **`4da1d2b`** was READY before the new database and setup environment values were saved and correctly reported the old unconfigured state. The subsequent deployment below includes those values and independently confirms production runtime connectivity and setup availability over HTTP.

The restricted application role has narrowly assigned table/sequence grants, no `schema_migrations` privileges, and revoked broad defaults for future objects. The production runtime read-back confirmed the expected counts. Schema migration credentials remain outside normal Vercel runtime. Development/Preview must use the development branch, separate setup/signing secrets and matching payment test credentials. See [DATABASE.md](DATABASE.md) for the reproducible permission runbook and checksums. No connection strings or secret values are recorded here.

The isolated `npm test` launcher allowlists only runtime environment values, excludes database/payment/authentication/Blob credentials and `NODE_OPTIONS`, and forces activation gates false. The updated launcher and private setup-fragment handling passed the **93-test suite and TypeScript check**. The setup fragment prefills only the masked eligible setup field, is immediately scrubbed, and is not persisted in browser storage or sent in the HTTP request URL.

The Neon API reported **21,600 seconds (6 hours)** of history retention on the current free-plan project. No restore was performed or verified; the setting alone is not a recovery test.

## Native production deployment and public HTTP smoke checks

Deployment **`dpl_5GxEogxyzy3ApktB7QcGoWig932o`** is **READY**, built from source commit **`ebd860767dd20f685d0e798b7cf53e2d3c9815d6`**. Its aliases are `arabiansouq.vercel.app` and `arabiansouq-re-z.vercel.app`. The Next.js build completed in **49 seconds**, with the `npm run verify` build gate passing.

| Public HTTP check                                                | Observed result                                                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `/api/health`                                                    | 200; `ok=true`, native commerce configured, checkout disabled, database configured and reachable     |
| `/api/admin/status`                                              | 200; `authConfigured=false`, `setupAvailable=true`, `databaseConfigured=true`, `authenticated=false` |
| Admin products, orders and settings endpoints before owner setup | 503 `UNAVAILABLE`; closed without exposing private data                                              |
| Reconciliation without authorization                             | 401                                                                                                  |
| Catalogue endpoint                                               | 200 with `products=[]`; no invented inventory                                                        |
| Commerce status                                                  | Configured, checkout disabled, currency AED, empty delivery-country list                             |
| `/en` and `/ar`                                                  | 200 with correct English LTR / Arabic RTL document attributes and `noindex`                          |
| `/en/admin` and `/ar/admin`                                      | 200 with setup forms                                                                                 |
| Shop, brands and order-tracking pages                            | 200                                                                                                  |
| Sitemap                                                          | Zero URLs while launch remains gated                                                                 |
| Robots                                                           | Public crawling allowed to read `noindex`; API and admin paths disallowed                            |

The health response was `{ok:true, commerce:{configured:true, checkoutEnabled:false, provider:"native"}, database:{configured:true, reachable:true}}`. Database connectivity is now observed from the deployed application, not inferred from configuration alone.

The live desktop browser review also confirmed English and Arabic storefront rendering, language switching, the guest order-access page and the protected first-owner setup form. That review identified two empty-catalogue presentation issues: an unused featured-products section and a community link pointing to guest order tracking. The follow-up source hides the featured section until products exist and directs the inspiration link to the journal in both languages.

The owner's password claim, authenticated product/content/order operations and mobile interaction are **not** claimed as completed here. The production catalogue remains empty, no owner password has been chosen by the release, and payment credentials, merchant policies, delivery/tax inputs and a complete processor test remain prerequisites for sales.

## Outstanding evidence for accepting real orders

A test fixture is not an approved product, operational policy, customer record or merchant payment. Native production migrations and deployed database connectivity are now verified. Before real sales, complete owner access setup, authenticated browser checks, the approved catalogue and bilingual policies, delivery/tax settings, payment account configuration, signed webhook processing, reservation reconciliation and a complete processor test transaction.

Verify the real cancellation and refund process, private guest-order access, stock changes and fulfilment operations. No automated order email service or registered shopper account system is claimed. Verify any external scheduler, backup policy, alerting or domain connection through its own platform rather than inferring it from source configuration.

Leave checkout and public indexing gated until these prerequisites are supplied and observed. The code supports merchant configuration; it does not invent the business facts or credentials needed to complete it. See `LAUNCH.md`, `COMMERCE.md`, `ADMIN.md` and `CATALOG.md` for the current architecture and activation procedure.
