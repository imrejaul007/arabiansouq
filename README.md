# Arabian SouQ

An independent Arabic and English commerce portal for **Al Mutalib** fragrances, **10 Stone** jewellery, **Al Rida** clothing, gifting, and future Arabian brands. The application owns its catalogue, inventory, orders, policies, and administration in PostgreSQL.

- Website and SEO canonical: [www.arabiansouq.online](https://www.arabiansouq.online) (the apex `arabiansouq.online` redirects to `www`). The `vercel.app` alias remains a deployment alias, not the canonical.
- Repository: [imrejaul007/arabiansouq](https://github.com/imrejaul007/arabiansouq)
- Hosting: the existing **ReZ** Vercel project `arabiansouq`.
- Database: the dedicated **Arabian SouQ** Neon PostgreSQL 18 project, connected under **Rejaul**, with separate production and development branches.

## Included

The mobile-first storefront has Arabic RTL and English routes, self-hosted fonts, collection and brand pages, product options, catalogue search and filters, saved pieces, a persistent bag, and a gift selection builder. New brands can be managed through the admin without adding a storefront template.

The native backend includes bilingual product and variant management, typed gift attributes, fixed-set component inventory, stock adjustments, immutable order snapshots, transactional reservations, provider-verified payment recovery, private order tracking, fulfilment updates and an audit trail. The owner dashboard manages products, brands, shipping and tax settings, information pages, bilingual articles and landing pages, and image uploads. Product images use the ReZ project's public Vercel Blob store.

Without a database configuration, the application supports a built-in collection preview with 16 clearly labelled illustrative items that cannot create an order. The default database seed adds founding brands only; its optional development samples are drafts with zero stock. An empty connected catalogue stays empty until products are explicitly added. Prices, inventory, legal details, delivery terms, and sales are never inferred from preview content.

The Ramadan implementation adds an English/Arabic gift-ideas hub, ten complete original guides, an owner-managed editorial library, recipient collections with controlled publication, and stock-aware product discovery. Native fixed gift sets reserve their actual component SKUs together with individually purchased items, preserving their original contents in each order. See [Ramadan implementation](docs/RAMADAN-IMPLEMENTATION.md), [Merchandising inputs](docs/RAMADAN-MERCHANDISING.md), and [Merchant feed](docs/MERCHANT-FEED.md).

Editorial publication is independent of checkout. Complete guides can become searchable after the production indexing gate is enabled; commercial collections additionally require genuine products and published seller policies. No real merchandise, inventory, delivery commitments or seller facts are supplied by the editorial seed.

The production owner account is active. The two owner-requested demonstration batches contain **32 sample products and 99 variants**, all with zero stock at the Ramadan release preflight on 2 December 2026. This release preserves those records and does not turn them into real merchandise. See [First demo batch](docs/DEMO_CATALOGUE.md), [Second demo batch](docs/DEMO_CATALOGUE_BATCH_02.md), and [Database operations](docs/DATABASE.md).

## Architecture

```mermaid
flowchart TD
  A["Arabic and English storefront"] --> B["Next.js server on Vercel"]
  C["Protected owner dashboard"] --> B
  B --> D["Neon PostgreSQL catalogue and orders"]
  B --> E["Direct hosted payment gateway"]
  E -->|"Verified payment events"| B
  B --> F["Product image storage"]
```

Next.js renders public content on the server. All database and payment credentials stay on the server. Checkout accepts variant IDs and quantities, recomputes amounts in integer AED fils, and verifies the buyer's signed quote before reserving stock. It uses one transaction and deterministic row locks to keep stock consistent. A successful browser return never marks an order paid; verified processor events or a server-to-server reconciliation do that.

The direct Stripe payment adapter is isolated in `src/lib/commerce/payments.ts`. It can be replaced by another gateway without moving the catalogue or admin. No customer card data is collected or stored by this application. Merchant onboarding and settlement remain with the selected payment provider.

The runtime connection is assigned to the restricted `arabian_app` database role, using the pooled URL for the matching Neon branch. Schema migrations use a separate operator identity outside the running application. Production secrets stay in the ReZ production environment; development and Preview use separate database, owner-setup and payment test credentials. See [Database operations](docs/DATABASE.md) for grant verification and the branch release workflow.

## Local development

Use Node.js 24 and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/ar` or `/en`. For local browsing, set `APP_URL=http://localhost:3000`; real checkout and the secure admin cookie require HTTPS. Use an HTTPS development URL when exercising those flows. Never commit `.env.local`.

For a schema change, use the Neon **development** branch or an isolated local database. Select the intended migration identity securely before running:

```bash
npm run db:migrate
npm run db:seed
npm run db:seed:editorial
```

Use the correct branch for each command. Apply the additive grants in `db/runtime-grants.sql` after the new migrations. The commands preserve existing records and check recorded migrations. The migration runner takes a database advisory lock and checks migration checksums. Never edit an applied migration: add a new numbered migration instead. The runtime application role is not the migration identity. The default catalogue seed adds founding brands only and does not overwrite existing records. The separate editorial seed creates ten published bilingual guides and five recipient landing drafts, never overwriting an existing editorial entry. To load optional, unsellable sample drafts in a development database:

```bash
npm run db:seed -- --samples
```

## Verification

```bash
npm test
npm run typecheck
npm run build
npm run format:check
```

The tests cover input validation, private origin checks, exact monetary calculations, signed payment messages, quote verification, authentication boundaries, native SQL constraints and order transitions, preview isolation, and bilingual metadata. `npm test` uses an environment allowlist, excludes merchant credentials and `NODE_OPTIONS`, and forces activation gates off. Embedded PostgreSQL tests use temporary PGlite databases; they do not contact the merchant's database or payment account. They do not replace a test-mode purchase on the deployed site.

The [GitHub CI workflow](.github/workflows/ci.yml) runs on pull requests and pushes to `main`. It installs the locked dependencies on Node.js 24, checks formatting, generates Next.js route types, runs `npm run verify`, and builds the production application. It uses read-only repository permission and no merchant or deployment credentials, with checkout, owner authentication, and indexing disabled. GitHub checks and automatic Vercel deployment are separate integrations; this workflow does not deploy or change production data.

## Merchant activation

1. Owner activation is complete. Sign in at `/en/admin` or `/ar/admin` with the configured owner account. See [Admin security](docs/ADMIN.md) for session and account management.
2. Review the two owner-requested [sample batches](docs/DEMO_CATALOGUE.md) in both languages. Replace or archive sample entries before launch, and add approved real products, photographs, SKU variants, prices and stock. Source reference prices and invented concept prices remain preview information until the merchant approves actual selling details.
3. Publish the contact, delivery, returns, privacy, and terms pages with the seller's actual information.
4. Set the supported delivery countries, fees, and applicable tax settings in the admin. The code does not choose a seller location or tax registration.
5. Connect the merchant payment account and signed webhook, run test-mode purchases, and reconcile the resulting stock, orders, cancellation, and payment events.
6. Enable checkout only after those checks. Enable indexing separately after public content is approved.

See [Commerce](docs/COMMERCE.md), [Catalogue](docs/CATALOG.md), [Launch](docs/LAUNCH.md), and [Verification](docs/VERIFICATION.md) for details. Checkout, admin activation, and search indexing have independent gates and are disabled in the example configuration. The configured owner account and visible samples do not enable sales. The Ramadan release enables editorial search separately, after verifying publication and the production indexing gate.

## SEO, AEO, and GEO

Public routes include localized metadata, canonical URLs, reciprocal Arabic/English alternatives, structured product, breadcrumb, and article data, internal links, and a bounded catalogue sitemap that fails with a retryable 503 when an export cannot be completed. The Ramadan hub and ten guides answer real gift-selection questions in both languages. Source links, tables, lists, related guides and selected real products are supported by the native editor. Draft/sample products are excluded from real product offers. Review deployments remain unindexed; production indexing also requires the launch gate and approved content. These are technical foundations, not promises of search rankings or AI citations.

## Deployment

The existing Vercel project uses Node.js 24, `npm ci`, and `npm run verify && npm run build`. Configure secrets in the correct project and environment, with production and development branches kept separate. Apply reviewed migrations using the migration identity, then deploy using the application role. Verify the deployed health and owner-setup state before treating configured variables as working services. Source deployment is supported while the ReZ account's GitHub login connection is being completed. Automatic deployments require connecting this exact repository in the existing project's Git settings; publishing a Git commit alone does not establish that connection.

The frontend is separate from the Aroma Souq repository. The approved Al Mutalib logo is the reused brand asset; provenance is recorded in [Assets](docs/ASSETS.md).

See the [Arabian Global SEO Plan](docs/arabian-global-seo-plan.md) for the phased search release and verification checklist.
