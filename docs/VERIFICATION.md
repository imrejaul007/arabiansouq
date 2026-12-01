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

Formatting was applied to the changed SEO/content files. A scoped admin stylesheet adds wrapping headers, bounded file/form inputs, 44-pixel controls and readable mobile input text. The new authenticated admin editor still needs browser verification against its configured database; a stylesheet review is not a completed live interaction check. A whole-project TypeScript run during the backend replacement found transient errors in paths still being replaced; that run is not recorded as a passing integration check. The final integrated TypeScript/build/full-suite results and the new deployment record must be appended by the release owner after running them on the completed source.

## Integrated native release checks

The completed native implementation passed **93 tests, zero failures**, the whole-project TypeScript check, `git diff --check`, Prettier formatting, and the optimized Next.js 16.4.6 production build on Node.js 24. The build includes the native admin, checkout, quote, tracking, payment webhook, reconciliation, and health routes. A case-insensitive scan of current source, tests, and documentation found no references to the removed commerce provider.

The full suite includes actual SQL migrations and transactions using temporary PGlite databases for owner setup/sessions, catalogue changes, policy publishing, catalogue pagination, stock reservations, order retries, payment replay, cancellation, refund synchronization, and rate limits. Payment transport tests verify the current API fields, signature checks, safe checkout destinations, live/test isolation, and successful-versus-pending refund totals. The payment regression suite also rejects totals below the gateway minimum, releases a confirmed first-attempt rejection without releasing later ambiguous retries, and reconciles a verified late-payment refund without another stock adjustment. These checks do not contact a merchant payment account.

The ReZ project has a connected public Blob store for product images. Its production environment now has the canonical application URL and distinct securely generated session, checkout-access, and reconciliation secrets. No owner password has been generated. The database URL, owner setup activation, real payment keys/webhook secret, catalogue inventory, and approved merchant policies are still outstanding. Checkout, admin activation, and public indexing remain disabled.

The source schedules a daily authenticated reconciliation invocation at 03:00 UTC; requests skip cleanly while no database is configured. Production publication and browser results must be verified against the release deployment rather than inferred from this source record. The GitHub/Vercel commit and deployment evidence is recorded with the release handoff.

## Outstanding evidence for accepting real orders

A test fixture is not an approved product, operational policy, customer record or merchant payment. Before real sales, record the actual native database connection/migrations, owner access setup, approved catalogue and bilingual policies, delivery/tax settings, payment account configuration, signed webhook processing, reservation reconciliation and complete processor test transaction.

Verify the real cancellation and refund process, private guest-order access, stock changes and fulfilment operations. No automated order email service or registered shopper account system is claimed. Verify any external scheduler, backup policy, alerting or domain connection through its own platform rather than inferring it from source configuration.

Leave checkout and public indexing gated until these prerequisites are supplied and observed. The code supports merchant configuration; it does not invent the business facts or credentials needed to complete it. See `LAUNCH.md`, `COMMERCE.md`, `ADMIN.md` and `CATALOG.md` for the current architecture and activation procedure.
