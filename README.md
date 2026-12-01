# Arabian SouQ

Arabic-first, bilingual commerce for Al Mutalib fragrances, 10 Stone jewellery, Al Rida clothing and thoughtful gifts. Built as a new Next.js App Router storefront, prepared for deployment on Vercel, with Shopify as the commerce system of record.

## Current delivery

The application runs without merchant credentials in **collection preview mode**. It includes 16 clearly marked illustrative products, bilingual content, original editorial imagery, a persistent bag and wishlist, a gift selection builder, and a read-only operations studio. Preview items cannot create an order. No sales figures, inventory, shipping promises or payment success are fabricated.

When configured, product pages and listings read the real Shopify catalogue. The server creates a Shopify cart from validated variant IDs and redirects to hosted checkout only when the merchant explicitly enables it. Shopify owns inventory, payment, tax, fulfillment and order records. The custom single-owner studio provides a protected overview and limited product-status updates; detailed operations and staff permissions remain in Shopify Admin.

## Run locally

Requires Node.js 22 or 24 and npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/ar` or `/en`. With empty commerce variables the preview works immediately. Set `APP_URL=http://localhost:3000` for local same-origin requests. Never commit `.env.local` or tokens.

```bash
npm test
npm run typecheck
npm run build
npm start
```

The development wrapper also accepts the managed preview's `--host` and `--port` flags. Production uses the standard Next.js build and start commands.

## Included experiences

- Arabic and English URL routes, RTL layout, self-hosted Arabic/Latin fonts and mobile navigation.
- Homepage, five collections, three founding brand pages, product details and real size/variant choices.
- Server-side catalogue search, category/vendor/price filters, price/name sorting and cursor pagination.
- Persistent shopping bag, favourites, per-item quantities and a personal gift note.
- Gift builder that adds selected real variants atomically; no invented bundle discounts.
- Six bilingual journal articles and ten information pages, including FAQ, care and sizing.
- Optional verified support address and hosted customer-account handoff.
- Operations studio: truthful preview, protected live overview, product publication status, recent orders and links to authoritative Shopify workflows.
- Localized metadata, canonical and alternate links, structured data, controlled sitemap and robots output.

## Architecture

```text
Browser / Arabic + English server-rendered storefront
  -> same-origin Next.js routes on Vercel
  -> private Shopify Storefront/Admin API adapters
  -> Shopify hosted checkout / inventory / orders / fulfillment
```

Server-only adapters validate environment configuration, inputs and provider responses. Browser prices are display values only. Checkout accepts variant IDs, quantities and an optional note, and refuses altered or partial provider carts. Administrative API access requires an activated, authenticated server session. No custom payment-card storage, customer database or parallel inventory ledger is introduced.

The frontend is intentionally separate from the Aroma Souq repository. The approved Al Mutalib logo is the only reused branded graphic; its provenance is recorded in `docs/ASSETS.md`.

## Configure real commerce

Read [Commerce integration](docs/COMMERCE.md), [Admin security](docs/ADMIN.md) and [Launch checklist](docs/LAUNCH.md) before activation. `.env.example` lists the exact supported variables. Configure secrets through Vercel's environment settings, scoped to the intended project and environment.

For the initial release, use shared product handles across Arabic and English. Verified alternate metadata is used by the language switch; when no verified alternate product exists, the switch returns to the other language’s collection.

The initial market is **AED / AE**. This is an implementation default for review, not a declaration of the seller's registered location or delivery territory. The adapter intentionally rejects another currency rather than mislabeling prices. Adding another market requires extending the money model and checkout context together.

Products must use canonical Shopify product types `fragrance`, `oud`, `fashion`, `jewellery` or `gifts` and vendors `Al Mutalib`, `10 Stone`, `Al Rida` or `Arabian Souq`. Publish products to the configured headless sales channel. Add complete English and Arabic translations, approved product photography and correct variants/stock. See [Catalogue conventions](docs/CATALOG.md).

## Adding another house

The brand and collection registry is centralized in `src/lib/catalog.ts`; provider mappings live in `src/lib/store-catalog.ts`, and browse vendor names in `src/lib/browse.ts`. Add the new brand's identifier, bilingual copy and approved image to these registries, then assign its canonical vendor in Shopify. Existing product, listing and brand templates render the new house. This release uses a code-managed brand registry; it does not claim a custom brand CMS.

## SEO, AEO and GEO

Public content is rendered on the server in both languages. Product metadata and structured data come from the real catalogue; preview prices never become product offers. The journal, FAQ, clear heading structure and internal links help search and answer systems understand the catalogue. `LAUNCH_READY=false` keeps the review site noindexed and its sitemap empty. Set it to true only after approved merchant information and products are published. These are technical foundations, not guarantees of ranking, rich results or AI citations.

## Deployment

The target repository is [imrejaul007/arabiansouq](https://github.com/imrejaul007/arabiansouq). Import this repository into Vercel as Next.js, use Node 24, install with `npm ci`, and build with `npm run build`. No database or paid integration is needed for collection preview mode. For production, configure the private commerce variables, verified origin and activation flags through the project's settings, then redeploy the exact commit.

See `docs/LAUNCH.md` for the merchant activation sequence and `docs/VERIFICATION.md` for delivery checks.
