# Arabian SouQ verification record — updated 2 December 2026

## Current release summary

The current production release is **`644e7f3ae5f0d19c6a99eb617db0b67ee7f4ec72`**, served by READY Vercel deployment **`dpl_GjcUJjg2Kojd9brezetPFpzTWETQ`**. It publishes **10 bilingual guides across 24 indexable URLs**, including the English/Arabic journal and Ramadan hub. Production retains **32 sample products, 99 zero-stock variants and the existing owner**; checkout remains disabled. The combined release passed **166 tests and 46 live HTTP checks**, followed by the English/Arabic desktop checks recorded below. These facts supersede the earlier deployment, catalogue and indexing checkpoints in this record. See [current deployment and HTTP acceptance](#ramadan-production-deployment-and-http-acceptance) and [desktop browser verification](#ramadan-desktop-browser-verification).

The sections below preserve historical checkpoints before the final Ramadan release evidence. A source test, an embedded PostgreSQL test, a browser interaction and a live merchant transaction are different kinds of evidence.

## Historical checkpoint: owner activation and first demo catalogue

On **2 December 2026 (Asia/Kolkata)**, production owner activation completed through the existing setup API using the owner's chosen password. The database stores only the salted scrypt credential. Fresh password sign-in, all seven authenticated admin read APIs and sign-out succeeded. Session cookies were verified as Secure and HttpOnly. Public status now reports `authConfigured=true`, `setupAvailable=false` and no authenticated session after logout; signed-out admin reads return 401. No plaintext password or setup token was written to files or Git.

The owner-authorized catalogue import created **16 ACTIVE sample products and 57 active variants** through the native admin API. All products have `isSample=true`; all variants have zero stock and zero reservations. Existing merchant records were not overwritten. The authenticated read-back matched every product field, variant label and integer price in the batch. The admin overview reports **16 samples, 0 real products, 4 active brands and 0 orders**.

The [catalogue manifest](../data/demo-catalogue.json) preserves bilingual payloads and research provenance. The [import receipt](../data/demo-catalogue-import.json) records product IDs, slugs and the completed verification. Eight entries reference source listings on `ae.almutalib.com`; eight are original concepts with explicitly illustrative prices. Five source assets were uploaded through the protected media endpoint, and existing unbranded category illustrations cover the remaining sample imagery. See [DEMO_CATALOGUE.md](DEMO_CATALOGUE.md) for the vendor distinctions and limitations.

Observed public checks:

| Check                                 | Result                                                                             |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| English and Arabic catalogue feeds    | 16 expected sample products in each locale                                         |
| Full product resolution               | All 57 variants in each locale, expected labels/prices, `available=false`          |
| Product pages                         | All 32 English/Arabic URLs returned 200 with the correct language and direction    |
| Sample discovery metadata             | All sample pages `noindex`; no Product/Offer schema; zero sitemap URLs while gated |
| Images                                | All 10 distinct selected image URLs returned 200 with image content                |
| Quote with an imported sample variant | 503 `CHECKOUT_DISABLED`; no order or payment created                               |
| Signed-out owner API                  | 401; setup remains unavailable after owner activation                              |

The live desktop browser review showed 16 English and 16 Arabic product cards with sample badges and preview prices. Selecting Zura Yaumi 60 g displayed AED 500; adding quantity two produced an AED 1,000 preview-bag line. The checkout button remained disabled. That test line was removed afterward, preserving the pre-existing bag entry. The Arabic Royal Trat page displayed the correct RTL copy and changed to AED 250 when 3 ml was selected. This was desktop interaction verification, not a new physical-device or mobile-viewport test.

At this checkpoint, the runtime deployment was **`dpl_Gr9H4NBhTvUfPwnNGpaWC8NeYGMa`**, READY from **`120b99d4fe45137c3c10dcfcb821243665ba1ca3`**, on the existing ReZ project. The new catalogue appeared through live database reads; that update changed data and documentation and did not require an application rebuild. The preceding repository commit **`6503af3`** passed GitHub CI run **46717610950**, including formatting, route generation, 93 tests, TypeScript and production build. These source gates are separate from the live import checks above.

At this checkpoint, the used setup digest remained configured pending environment cleanup; the singleton owner already prevented its reuse. Checkout and indexing were disabled. Real merchant products, approved policies, shipping/tax settings and processor verification remained required before accepting orders. The current release summary and final Ramadan evidence supersede this historical catalogue and indexing state.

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

A test fixture is not an approved product, operational policy, customer record or merchant payment. Native production migrations, deployed connectivity, owner activation and the explicit sample import are verified. Before real sales, complete authenticated browser editing checks, the approved real catalogue and bilingual policies, delivery/tax settings, payment account configuration, signed webhook processing, reservation reconciliation and a complete processor test transaction.

Verify the real cancellation and refund process, private guest-order access, stock changes and fulfilment operations. No automated order email service or registered shopper account system is claimed. Verify any external scheduler, backup policy, alerting or domain connection through its own platform rather than inferring it from source configuration.

Leave checkout and public indexing gated until these prerequisites are supplied and observed. The code supports merchant configuration; it does not invent the business facts or credentials needed to complete it. See `LAUNCH.md`, `COMMERCE.md`, `ADMIN.md` and `CATALOG.md` for the current architecture and activation procedure.

## Ramadan implementation — 2 December 2026 release checks

The Ramadan release combines the native gifting/editorial work with the separately committed security audit, both demonstration catalogue batches and the subsequent research-draft files. Existing repository work and production merchant records are preserved. The 105 research articles remain labelled, public review drafts on the noindex research routes and are excluded from the sitemap. The separate 210 English/Arabic Ramadan manuscript files, their manifest and 40 planning concepts are also preserved unchanged from the concurrent upstream release. They are not imported as published merchandise or CMS articles. The ten validated bilingual guides in the editorial seed form the initial searchable publication. Reviewed research articles can later enter search through their separate review flag.

### Source and database acceptance

- Clean `npm ci`, repository formatting, **166/166 tests**, generated Next.js route types, TypeScript and the production build passed on the combined source. The build ran without merchant credentials or a production database connection.
- The production dependency audit reports **zero known vulnerabilities**. Zod is pinned to 4.6.7, and the compatible CLI-config 0.4.0 override is covered by a fully mocked Blob upload test. CI retains its dependency-audit step.
- Eight complete migration filenames were verified on the isolated `ramadan-implementation` Neon branch and applied transactionally to production with the controlled migration identity and recorded checksums. The two independent `004` files are compatible and remain unchanged.
- The restricted runtime identity can read/edit editorial entries and append revisions, edit set recipes, and append physical order snapshots. It cannot update editorial revisions or inventory snapshots, or write the migration ledger.
- The editorial seed created **10 published guides and 5 draft recipient pages**, with 15 initial revision/audit records. A repeated isolated-branch seed left those counts unchanged.
- Production read-back after migration and seed retained **32 sample products, 99 variants, one existing owner credential and zero orders**. All variants had zero available stock at preflight. No seller policies or checkout settings were present. No sample was converted into real inventory.
- Public browsing keeps the requested samples visible while commercial readiness is false. Samples are unavailable to order and remain outside the Ramadan finder, product feed and commercial sitemap; they disappear from general listings when real commercial indexing readiness passes.

The production `LAUNCH_READY` flag is configured separately from Preview: production `true`, Preview `false`. `COMMERCE_CHECKOUT_ENABLED` remains `false`. These configuration changes take effect on the new deployment; the live verification below must confirm the deployed outcome.

Automatic approval review rejected a request to add an isolated test database credential to Vercel Preview. No such credential transfer or preview database change was completed. Verification instead used the isolated Neon branch directly, disposable embedded PostgreSQL tests and the already configured production runtime connection. No approval control was bypassed.

### Limits of the pre-deployment evidence

The PostgreSQL integration tests validate real SQL and transaction invariants but serialize their embedded connection. The foreign-key lock correction also received independent code review; this is not a production multi-instance load test. Payment-provider transport and Blob compatibility checks use mocks. Live payment acceptance, owner editing, actual image uploads, notifications, courier operations and backup restoration remain distinct acceptance tasks.

Final deployment identifiers, live HTTP/indexing checks and English/Arabic visual observations are recorded after deployment. Source checks alone do not claim that Google has crawled or indexed a page, that Search Console or Merchant Center is configured, or that a search position has been achieved.

### Ramadan production deployment and HTTP acceptance

Vercel deployment **`dpl_GjcUJjg2Kojd9brezetPFpzTWETQ`** reached **READY** and serves the production alias [arabiansouq.vercel.app](https://arabiansouq.vercel.app). Its application source is commit **`644e7f3ae5f0d19c6a99eb617db0b67ee7f4ec72`**. The Vercel build completed in **50 seconds** with the verification and production-build commands enabled.

The provider's direct Git lookup failed with `git_info_fail`. The successful deployment used a three-file bootstrap that downloads the public archive for that exact commit, checks its SHA-256 before extracting it, and then runs the repository's normal install, verification and build commands. The pinned archive checksum is **`76e31e13fcd89f7a7e830e05f0480770e1708d2fec724a11f603c105e22dfece`**. All **425 archive files** were compared with the Git source before deployment and matched exactly. This records the actual source-delivery method; it does not claim that the provider's Git integration was repaired.

The release HTTP script completed **46 checks with zero reported failures** against the production alias. An additional review of its saved metadata confirmed the exact sitemap composition, all reciprocal language alternatives and every guide's Article markup.

| Deployed check                                                       | Observed result                                                                                                                                                                 |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Twenty guide URLs: ten guides in English and Arabic                  | HTTP 200; `index, follow`; correct canonical, non-empty title and H1; valid Article JSON-LD                                                                                     |
| English and Arabic journal and Ramadan hub                           | Four further HTTP 200 pages with `index, follow`, correct canonicals, titles and H1s                                                                                            |
| Languages and alternatives across the 24 published pages             | English `lang="en" dir="ltr"`; Arabic `lang="ar" dir="rtl"`; exact reciprocal `en`, `ar` and Arabic `x-default` URLs                                                            |
| `/sitemap.xml`                                                       | HTTP 200, XML and `no-store`; exactly **24 distinct URLs**: 20 guide URLs, two journal URLs and two Ramadan hub URLs; no merchandise, recipient drafts or research drafts       |
| `/robots.txt`                                                        | HTTP 200; advertises the production sitemap; allows public crawling and disallows API and Arabic/English admin paths                                                            |
| English/Arabic home and shop, English gifts and gift builder         | HTTP 200 and `noindex, follow`; sample browsing remains visible in both shop languages, while the individual gift builder contains no available merchandise                     |
| English/Arabic research index and the checked abaya research article | HTTP 200 and `noindex, follow`; neither the research index nor the checked draft article enters the sitemap                                                                     |
| Filtered Ramadan hub and invalid Ramadan cursor                      | HTTP 200, `noindex, follow`, canonical to the unfiltered hub and no product links                                                                                               |
| Draft `/en/ramadan-gifts/for-her`                                    | Streamed HTTP 200 with `noindex, nofollow`, no canonical and no recipient-page H1; it is absent from the sitemap                                                                |
| Invalid shop cursor                                                  | Streamed HTTP 200 with `noindex, follow` and the clean `/en/shop` canonical; the subsequent desktop browser check completed the redirect and rendered the first 24 sample cards |
| `/feeds/google/en` and `/feeds/google/ar`                            | HTTP 503, `Retry-After: 300`, `no-store` and `X-Robots-Tag: noindex, nofollow`; incomplete commerce is not exported as a valid empty merchant feed                              |
| `/api/health`                                                        | HTTP 200; `ok=true`, native commerce configured, database configured and reachable, checkout disabled                                                                           |
| `/api/commerce/status`                                               | HTTP 200; checkout disabled, currency AED and no configured delivery countries                                                                                                  |
| Signed-out `/api/admin/editorial`                                    | HTTP 401 with `private, no-store, max-age=0`; the private editorial API remains protected                                                                                       |
| `/api/admin/status`                                                  | HTTP 200; authentication configured, existing owner setup closed (`setupAvailable=false`), database configured and visitor unauthenticated                                      |

The streamed draft and cursor responses must not be reported as literal HTTP 404 or 307 responses. The installed Next.js documentation explains that a not-found result or redirect after streaming begins can retain HTTP 200, with noindex metadata or a client redirect respectively. The deployed draft response's noindex state and absence from the sitemap were observed; its visible not-found presentation was not reviewed. The invalid shop cursor's client redirect was subsequently verified in the desktop browser, as recorded below.

This acceptance block records HTTP responses and parsed document metadata, not a visual review of desktop/mobile layout, native Arabic typography or an authenticated owner workflow. The ten bilingual CMS guides are the initial searchable content. The 105 research drafts, 210 separate manuscripts and 40 planning concepts remain preserved in their existing roles; this deployment does not publish them as stocked offers or additional indexed CMS guides. The [saved HTTP report](evidence/2026-12-02/live-release-checks.json) and [verification script](evidence/2026-12-02/verify_release.py) preserve the public evidence. The script describes this dated release snapshot, including its expected 24 URLs; update those expectations before using it for a later expanded catalogue or editorial release.

### Ramadan desktop browser verification

The production English and Arabic Ramadan hubs were opened and their desktop screenshots reviewed. In both languages, the finder was submitted with **for her**, **jewellery**, **AED 300** and **size unknown**. Those choices persisted in the resulting URL and form, and the result accurately stated that no available products matched. No sample merchandise was presented as an available Ramadan recommendation.

The Arabic hub had `lang="ar"` and `dir="rtl"`. Its document `clientWidth` and `scrollWidth` were both **1348 pixels**, with no horizontal document overflow at that desktop size. The Arabic Abu Dhabi gift-selection guide was opened through the hub; its title, table of contents, sections, sources and related links were observed. The guide's header and body screenshots were reviewed, and it also had no horizontal document overflow at the tested desktop size.

Opening `/en/shop?after=invalid` completed the client redirect to `/en/shop` and rendered the first **24 sample product cards**. This completes the cursor-navigation check that the HTTP-only response could not establish. The browser returned to the clean English Ramadan hub, which was marked as the review deliverable.

These observations cover the tested desktop pages and interactions. Mobile viewport controls were not available in the browser tool, so no mobile viewport verification is claimed. No authenticated owner workflow or live payment transaction was performed in this pass, and screenshot review does not establish an independent native-Arabic editorial review.
