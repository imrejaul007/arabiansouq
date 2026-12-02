# Merchant activation and launch

Arabian SouQ runs its own PostgreSQL catalogue, orders and operations studio in the Next.js application. Stripe is the payment adapter; it does not own the catalogue, brands, content or admin. A public deployment can be ready for review while real sales remain disabled. The separate checkout and indexing gates keep those states explicit.

The production application is deployed in the ReZ project, and its native Neon database connection has been verified from the live health route. `VERIFICATION.md` records the earlier deployment evidence. At the Ramadan release preflight on 2 December 2026, the owner account is active and 32 demonstration products are stored in the live database. Payment acceptance and editorial publication have independent gates. See `RAMADAN-IMPLEMENTATION.md` for the new release workflow and final verification record.

## 1. Database and owner access

The dedicated Neon PostgreSQL 18 project is connected under Rejaul in AWS `us-east-1`, with separate production and development branches. Both passed the three exact migrations and founding-brand seed. The latest production preflight has four active brands, 32 samples, 99 variants and the singleton owner credential, with zero orders and no stocked variants. Restricted production grants and the sensitive pooled Vercel connection are configured. The deployed health route confirms the database is reachable; owner status confirms `authConfigured=true` and `setupAvailable=false`. Preview authentication, checkout and indexing remain off. See [DATABASE.md](DATABASE.md) and [VERIFICATION.md](VERIFICATION.md).

Apply schema changes with the controlled migration identity, first in development and then production. Configure the private runtime `DATABASE_URL` with the restricted `arabian_app` pooled connection for that environment. Do not put migration-owner credentials into the ordinary Vercel runtime. Remote database connections require certificate verification; use `DATABASE_SSL_CA` only when the database service requires its own trusted CA. The migration runner uses a transaction, an advisory lock and recorded checksums. Add a new migration for a change to an already migrated database.

After migrations, apply `db/runtime-grants.sql` with the migration owner so the restricted app role can use the new editorial and gift-inventory tables. Run `npm run db:seed:editorial` to create the ten published English/Arabic guides and five draft recipient pages. It never overwrites existing content. Run `npm run db:seed` to add the founding brands without inventing products or stock. Existing records are preserved. Only the explicit `npm run db:seed -- --samples` option imports the design samples, as drafts with zero stock and `is_sample=true`.

Production owner activation is complete through the existing setup endpoint using the owner's chosen password. Fresh sign-in, all seven authenticated read APIs and sign-out have been verified. The password is stored only as a salted scrypt credential; it is absent from source control. The used setup digest remains configured pending environment cleanup, but the existing singleton credential prevents another setup claim. Do not restart first-owner provisioning. Generic setup/recovery instructions remain in `ADMIN.md`. Use separate credentials for development. Sessions are opaque database-backed cookies; privileged APIs authenticate on the server and mutation requests require the correct origin.

Confirm signed-out visitors cannot read products, orders, drafts or activity records through admin APIs. Confirm the owner can sign in, save a draft product, edit both languages and sign out. The studio currently has a single owner role. A staff directory, delegated roles and additional authentication factors require a separate access-control implementation.

## 2. Real products and growing brands

Use the studio to add approved products and exact sellable variants. Supply real SKUs, bilingual titles and descriptions, selling prices, verified stock, material/size/care details and product photographs. Prices are stored as integer AED fils. The explicit `pricesIncludeTax` setting chooses whether catalogue and delivery amounts already contain applicable tax; old settings default to tax-exclusive. Select the basis only after checking the merchant-approved prices and tax treatment. Changing the setting does not convert existing prices. Positive-tax Google feed publication requires the inclusive mode so the feed, product page and checkout agree.

The live sample catalogue has 32 products and 99 variants across two owner-requested batches, including source-listing references and original concepts. It is visible for review with zero inventory and `is_sample=true`; source prices are preview references and concept prices are illustrative. Do not make those records purchasable by only clearing the sample flag. Replace and verify all commercial details first. Sample pages and sample-only collections remain excluded from indexing; review or archive the demos before commercial launch. `DEMO_CATALOGUE.md` records provenance, image decisions and import evidence; `CATALOG.md` describes the data rules.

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

## 5. Domain, editorial publication and search

The owner-controlled domain is `arabiansouq.online`. Vercel currently redirects its apex hostname to `www.arabiansouq.online` using 308, so the single production canonical must be `APP_URL=https://www.arabiansouq.online` (not the `vercel.app` deployment alias). Canonical tags, Arabic/English `hreflang`, sitemap URLs, robots.txt, merchant feeds, checkout return links and social URLs derive from that same origin. The optional `STORE_ALIAS_HOSTS` redirects fixed legacy Vercel aliases to the canonical store on production (not Preview). Keep review deployments out of search. **Do not activate indexing until the actual domain resolves to the production deployment and the new sitemap and canonical tags have been verified over HTTPS.** DNS setup is independent of source deployment.

`LAUNCH_READY=true` is the production search gate. It cannot activate indexing on local, development or Vercel Preview environments. Published, complete English/Arabic guides and the substantive `/ramadan-gifts` ideas hub can enter the sitemap before sales begin. Drafts and the six original sample articles are excluded. The journal and hub require at least one published guide. Each commercial route has its own readiness check: the five real seller policies, an active genuine bilingual product/brand, a priced public variant, and relevant content for the particular collection. Hidden packaging, sample-only catalogues and empty collections cannot activate commercial search.

Use **Guides & Ramadan** in the owner studio to edit titles, summaries, sections, bilingual lists/tables, source explanations, selected product links, related guides, SEO overrides and published/draft state. Drafts may contain unfinished translations. Publication requires complete bilingual fields. Edits are audited and versioned, reject stale editor sessions, and immediately invalidate the public editorial cache. Saving an existing article as a draft removes it from publication; it does not preserve a separately published version. Published landing URL paths stay stable.

Five recipient landings start as drafts. Add actual Ramadan-tagged products with matching recipient/type metadata and approved stock before publishing them. The main finder uses current sellable stock, recipient, type, budget and whether sizing is known. A fixed gift set uses its actual component recipe; a personal selection in the builder remains ordinary cart items and does not create an implied shared box or packing service.

The sitemap reads every supported catalogue page and all approved editorial URLs. Temporary failures, repeated cursors or incomplete exports return HTTP 503 with Retry-After; they never replace the catalogue with a successful empty or partial export. The supported bound is 2,000 products per language; introduce partitioned sitemaps before exceeding it. Catalogue continuation URLs have self-canonicals; arbitrary search/filter combinations remain noindex. Changing language resets locale-bound cursors.

Verify deployed HTML, robots.txt and sitemap.xml after activation. Check exact product/variant links and prices, eligible ProductGroup markup, Article/Breadcrumb data, actual social images and both language alternatives. Preview pages remain crawlable so crawlers can read noindex. Admin/API paths are excluded from crawling, but authentication remains the access boundary.

The native Google XML endpoints are `/feeds/google/en` and `/feeds/google/ar`. They remain retryably unavailable until actual commerce, policies, tax-consistent prices, AE shipping, photos and SKU data are ready. See [MERCHANT-FEED.md](MERCHANT-FEED.md). Creating the feed does not configure Merchant Center, verify a domain or prove approval. Submit the verified final-domain sitemap through the owner's search-console account and measure observed indexing, queries and sales. Structured data and useful content do not guarantee rankings, rich results or AI citations.

## 6. Release and operations

Run `npm ci`, `npm test`, `npm run typecheck`, `npm run build` and `npm run format:check` for the exact release. Repeat meaningful mobile and desktop checks in both directions: navigation, search, filters, dynamic new brands, saved items, bag quantities, exact variants, guest tracking, admin authentication and bilingual policy publication. Include loading, empty and failure states.

The repository's `.github/workflows/ci.yml` runs formatting, generated Next.js route types, the test/typecheck verification command and a production build for pull requests and pushes to `main`. It uses Node.js 24, read-only repository permission and explicitly empty merchant/service credentials. The integration tests use disposable embedded databases. The workflow neither deploys nor migrates either Neon branch, and all launch gates remain disabled in its environment. Require the CI job in the repository's branch rules if mandatory merge protection is desired; a workflow file alone does not configure those rules.

Verify the exact Git commit and Vercel production deployment record. Record live health/API behavior separately from unit tests and local database tests. Enable the intended monitoring, retain a known-good deployment for rollback and verify database backup/restore with the chosen provider. The application does not itself prove that backups, payment alerts or external schedules were provisioned.

The current site does not include third-party advertising analytics or a newsletter database. If these are added, update the privacy information and any consent behavior to match the actual data processing.

## Dependency maintenance

`package.json` pins the transitive `@vercel/cli-config` dependency to 0.4.0 so Blob 2.9.0 uses the patched Zod dependency rather than its older bundled copy. The original exports used by OIDC remain available; a fully mocked Blob upload compatibility test verifies the integration without sending any file. Revisit the override when Blob updates its dependency range. Never use a blanket forced downgrade to silence an audit.
