# Merchant activation and launch

Arabian SouQ runs its own PostgreSQL catalogue, orders and operations studio in the Next.js application. Stripe is the payment adapter; it does not own the catalogue, brands, content or admin. A public deployment can be ready for review while real sales remain disabled. The separate checkout and indexing gates keep those states explicit.

The production application is deployed in the ReZ project, and its native Neon database connection has been verified from the live health route. `VERIFICATION.md` records the deployment, database, public HTTP and browser evidence. As of 2 December 2026 (Asia/Kolkata), the owner account is active and the requested 16-product demonstration batch is stored in the live database. Payment acceptance and search indexing still require merchant activation.

## 1. Database and owner access

The dedicated Neon PostgreSQL 18 project is connected under Rejaul in AWS `us-east-1`, with separate production and development branches. Both passed the three exact migrations and founding-brand seed. Production now has four active brands, 16 samples, 57 variants and the singleton owner credential; no orders were created by the catalogue import. Restricted production grants and the sensitive pooled Vercel connection are configured. The deployed health route confirms the database is reachable; owner status confirms `authConfigured=true` and `setupAvailable=false`. Preview authentication, checkout and indexing remain off. See [DATABASE.md](DATABASE.md) and [VERIFICATION.md](VERIFICATION.md).

Apply schema changes with the controlled migration identity, first in development and then production. Configure the private runtime `DATABASE_URL` with the restricted `arabian_app` pooled connection for that environment. Do not put migration-owner credentials into the ordinary Vercel runtime. Remote database connections require certificate verification; use `DATABASE_SSL_CA` only when the database service requires its own trusted CA. The migration runner uses a transaction, an advisory lock and recorded checksums. Add a new migration for a change to an already migrated database.

Run `npm run db:seed` to add the founding brands without inventing products or stock. Existing records are preserved. Only the explicit `npm run db:seed -- --samples` option imports the design samples, as drafts with zero stock and `is_sample=true`.

Production owner activation is complete through the existing setup endpoint using the owner's chosen password. Fresh sign-in, all seven authenticated read APIs and sign-out have been verified. The password is stored only as a salted scrypt credential; it is absent from source control. The used setup digest remains configured pending environment cleanup, but the existing singleton credential prevents another setup claim. Do not restart first-owner provisioning. Generic setup/recovery instructions remain in `ADMIN.md`. Use separate credentials for development. Sessions are opaque database-backed cookies; privileged APIs authenticate on the server and mutation requests require the correct origin.

Confirm signed-out visitors cannot read products, orders, drafts or activity records through admin APIs. Confirm the owner can sign in, save a draft product, edit both languages and sign out. The studio currently has a single owner role. A staff directory, delegated roles and additional authentication factors require a separate access-control implementation.

## 2. Real products and growing brands

Use the studio to add approved products and exact sellable variants. Supply real SKUs, bilingual titles and descriptions, selling prices, verified stock, material/size/care details and product photographs. Prices are stored as integer AED fils; catalogue prices are tax-exclusive. Review the merchant's tax treatment before configuring a rate.

The live sample catalogue has 16 products and 57 variants: eight source-listing references and eight original concepts. It is visible for review with zero inventory and `is_sample=true`; source prices are preview references and concept prices are illustrative. Do not make those records purchasable by only clearing the sample flag. Replace and verify all commercial details first. Archive remaining demos before enabling indexing because collection pages can still display sample names and prices. `DEMO_CATALOGUE.md` records provenance, image decisions and import evidence; `CATALOG.md` describes the data rules.

Add future brands in the studio with a stable URL handle and approved English and Arabic text. The homepage, brand directory, brand pages, filters and sitemap use the native brand registry. Approve the Arabic spellings of Al Mutalib, 10 Stone, Al Rida and the portal, and provide the final owned logo assets.

Product uploads use the configured Vercel Blob product-image store through the authenticated media endpoint. `BLOB_READ_WRITE_TOKEN` is private. Accepted public catalogue URLs are local `/images/` assets or the approved public Blob host pattern. Verify that each image represents the actual item and that the store has permission to use it.

## 3. Business details and bilingual policies

Open **Content & languages** in the studio. There are ten editable information pages, including contact, delivery, returns, privacy, terms, product care, size guide, FAQ, about and corporate gifting. Write the real legal seller identity, registered/customer-service contact information, service countries and operating terms. The supplied text is an unpublished starting point and cannot be published unchanged.

Each page has separate Arabic and English title/body fields. Bodies are plain text, with blank lines separating paragraphs. Review both languages before selecting **Publish on save**. Publishing updates the public page without a redeployment. Saving with that option unchecked unpublishes the page; there is no separate unpublished revision behind a still-published copy. Concurrent edits are checked so an older editor cannot silently overwrite a newer save.

The five required pages are **contact, delivery, returns, privacy and terms**. All must contain valid published bilingual content before the system treats sales policies as ready. Missing or unavailable content fails closed. Unpublished information pages remain excluded from the sitemap and marked `noindex`.

Set `SUPPORT_EMAIL` only to a monitored address controlled by the merchant. This displays a mail link; it does not provision an inbox, send order confirmations or connect an enquiry service. Automated order email and newsletter delivery are not configured. Keep operational claims in these pages consistent with the services actually connected.

## 4. Checkout and payment verification

Configure the exact public HTTPS `APP_URL`, a strong `CHECKOUT_ACCESS_SECRET`, `STRIPE_SECRET_KEY` and the matching `STRIPE_WEBHOOK_SECRET` as private environment values. Configure the payment webhook endpoint at `/api/commerce/webhook` and verify delivery and signature handling in the intended test environment. Test credentials and production credentials must remain separate.

In **Store settings**, enter the merchant-approved delivery countries, shipping fees, tax rate and whether shipping is taxed. The initial currency is AED. Confirm the published policies and enable the saved checkout settings. `COMMERCE_CHECKOUT_ENABLED=true` is an additional server gate. Credentials or a checkbox alone do not make the store sales-ready: valid settings and the five published pages are also required.

The quote and order APIs re-read prices, stock and shipping/tax settings on the server. Clients submit variant IDs and quantities, not authoritative totals. Order creation reserves stock in a database transaction and binds retries to an idempotency key. Hosted payment collection occurs at Stripe; a success URL alone is not evidence of a paid order.

Run a complete test order in both languages, using the exact apparel or jewellery option selected in the bag. Verify the quoted total, reserved inventory, payment event, native order record, stock consumption and fulfilment controls. Test an abandoned checkout, repeated submission, a price or stock change, invalid webhook signatures, unavailable services and the private order-details link. Keep the guest order reference and access token confidential. Registered shopper accounts and automated confirmation emails are not currently provided.

The source includes a daily 03:00 UTC invocation of `/api/commerce/reconcile` in `vercel.json`. Configure the private `CRON_SECRET` and verify the scheduler on the exact deployed project. Confirm abandoned payment sessions are reconciled and their inventory reservations are handled correctly. A source schedule or saved secret is not proof of a successful production invocation; observe the deployed behavior before enabling sales.

Document and test the real cancellation and refund procedure with the payment processor. The studio must never mark an unverified payment as paid or an unissued refund as complete. Check the release's current payment-event coverage in `COMMERCE.md` and the verification record; do not assume a processor operation was synchronized until it was observed.

## 5. Domain, SEO and answer discovery

Connect the owner-controlled domain in Vercel and set `APP_URL` to its HTTPS origin. The project does not purchase a domain. Keep alternate deployments out of search. The `LAUNCH_READY` setting alone cannot enable indexing on a local host, a Vercel preview/development deployment, an unconfigured native store or a store without the required published business pages. A database existence check also requires an active real bilingual product with an active brand and a priced active variant. Sample-only catalogues cannot activate indexing; sold-out real products can remain discoverable.

Before setting `LAUNCH_READY=true`, verify the actual catalogue and policies, canonical URLs, both language variants and reciprocal language alternates. Sample products do not belong in product feeds or live offer markup. The sitemap reads all supported catalogue pages, pairs languages by product identity and includes only usable product image URLs. A catalogue failure, repeated cursor or incomplete feed returns an empty sitemap instead of silently advertising a partial catalogue. The current bound is 40 pages of 50 records per language; introduce partitioned sitemaps before exceeding that catalogue size.

Verify the deployed HTML after activation, rather than relying only on environment values. Check `robots.txt`, `/sitemap.xml`, sample-page `noindex`, live product/offer markup, journal Article/Breadcrumb data, social card images and canonical/alternate links. Public preview pages remain crawlable so a crawler can read their `noindex`; admin/API paths are excluded from crawling. Robots rules do not replace authentication.

The AEO/GEO foundation is visible, clearly structured bilingual content with consistent product facts, meaningful headings, crawlable internal links and semantic data that matches the page. No invented authors, review scores, product claims or publication dates are added. There is no guarantee of ranking, rich results or inclusion in an answer engine. Submit the verified sitemap to the search consoles the owner controls and measure observed indexing and referrals.

## 6. Release and operations

Run `npm ci`, `npm test`, `npm run typecheck`, `npm run build` and `npm run format:check` for the exact release. Repeat meaningful mobile and desktop checks in both directions: navigation, search, filters, dynamic new brands, saved items, bag quantities, exact variants, guest tracking, admin authentication and bilingual policy publication. Include loading, empty and failure states.

The repository's `.github/workflows/ci.yml` runs formatting, generated Next.js route types, the test/typecheck verification command and a production build for pull requests and pushes to `main`. It uses Node.js 24, read-only repository permission and explicitly empty merchant/service credentials. The integration tests use disposable embedded databases. The workflow neither deploys nor migrates either Neon branch, and all launch gates remain disabled in its environment. Require the CI job in the repository's branch rules if mandatory merge protection is desired; a workflow file alone does not configure those rules.

Verify the exact Git commit and Vercel production deployment record. Record live health/API behavior separately from unit tests and local database tests. Enable the intended monitoring, retain a known-good deployment for rollback and verify database backup/restore with the chosen provider. The application does not itself prove that backups, payment alerts or external schedules were provisioned.

The current site does not include third-party advertising analytics or a newsletter database. If these are added, update the privacy information and any consent behavior to match the actual data processing.
