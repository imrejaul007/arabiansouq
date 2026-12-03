# Arabian Souq — Ramadan 2027 Gift Products: Production Preparation

Date: 2 December 2026  
Storefront: `https://www.arabiansouq.online`  
Owner review: `/en/admin/gifts` or `/ar/admin/gifts`

## Verified batch

The `data/ramadan-2027-gift-composition-plan.json` source defines **20 distinct Ramadan/Eid gift-set concepts** with **46 linked component references**. Component links are persisted in PostgreSQL in `variant_components`, and each parent uses `inventory_mode='components'`. This is a bill of materials for preparation—not proof that the bundle is in physical stock.

To cover missing catalogue types, four internal placeholder products with six inactive SKUs were added: two finished perfume options, two attar profiles, an incense burner, and a child-size garment reference. These represent **selection requirements**, not actual manufactured or delivered merchandise.

All 20 parent gift sets, and the new placeholder component products, remain `status='DRAFT'`, `is_sample=true`. Gift variants have **price AED 0, zero stock and inactive variants**, so neither the customer checkout nor search index can interpret them as offers.

## Product preview artwork

The build script `scripts/generate-gift-concepts.mjs` creates twenty individual **WebP concept illustrations** (800 × 800 pixels), using the exact gift composition manifest to differentiate bottle, wood, garment, jewellery, tasbih, incense and perfume combinations. It generates assets at:

`public/images/gift-concepts/concept-ramadan-<type>.webp`

**These are illustrative mockups, not photographs of existing stock.** They must be replaced with real images when the merchant confirms each final box, its branded components, materials and contents. The script uses only local SVG artwork + Sharp; no remote runtime image-generation service or third-party copyrighted photograph is required. Generated output is deliberately excluded from Git; run `npm run images:gift-concepts`, or let `npm run build` generate it.

## Pricing and fulfillment controls

The private owner gift dashboard shows provisional component **reference subtotals** only from existing planning SKU prices. They are explicitly not selling prices or binding quotations; an incomplete subtotal excludes zero-price placeholder SKUs. Packaging, inserts, labour, commissions, delivery, VAT/tax and promotion costs are not estimated or silently added.

The real owner price field remains unapproved until the merchant enters an AED amount and authorizes it. All sample or out-of-stock component references remain unverified in the admin checklist even when they are linked in the bill of materials.

### Activate a real gift set only after

1. Identify exact physical products, batch identity, origin claims and sizes for each component; replace all demo and placeholder component SKUs with approved merchandise.
2. Confirm actual quantities and the inventory-reservation flow for the component SKUs.
3. Upload photographs of the assembled exact gift box and its components; verify brand marks and packaging copy.
4. Approve size charts, jewellery materials, bottle volumes, use instructions and any incense-burner safety requirements.
5. Approve packaging inclusion, protective inserts, card/label personalisation and available customisation rules.
6. Approve final AED sale price, shipping charges, tax treatment, delivery coverage, delivery dates and the five sales policies.
7. Change the parent set to non-sample `ACTIVE` with a valid, active, priced component-set variant **only after** all supplier and merchant reviews.
8. Run a payment-processor test transaction, stock reservation/reconciliation test and refund/returns test before taking real payment.

**Never use the reference or placeholder product price and stock to enable live sales automatically.** The existing native admin validation and checkout gates are expected to reject unapproved sample components in live active bundles.

## SEO / AEO / GEO release

Only verified commerce items should be indexed as product offers. Editorially reviewed gift-ideas content remains discoverable independently. Do not claim a gift-box SKU is deliverable, certified, tested or in stock until that specific claim is evidenced in the product record.

Product copy should use actual brand + included items + verified sizes, and meaningful buyer decisions (recipient, budget, fragrance strength, cloth sizing, materials, personalization). Each final product should have its own primary product photograph and descriptive image alt text. Once items are approved and published, verify the product URL in both languages, Product/Offer JSON-LD, correct stock indicator, canonical/hreflang and updated XML sitemap.

## Source of record

- `data/ramadan-2027-gift-composition-plan.json` — per-box reference bill of materials and merchant review checklist.
- `data/ramadan-gift-draft-batch-2027.json` — bilingual names and initial merchandise intentions.
- `src/lib/admin/gift-drafts.ts` — owner-only live diagnostics and provisional component values.
- `scripts/generate-gift-concepts.mjs` — deterministic illustrative concept images, not real SKU photography.
- `FIX.md` — release-wide dependencies and safeguard status.

## Merchant approval exports

The owner-only Ramadan dashboard provides two downloadable CSV worksheets.
The **components** export contains the complete 46-line bill of materials
with proposed SKU, quantity, sample/stock status and a separate blank field
for the actual approved physical SKU. The **boxes** export includes one
row per set with the preview reference total labelled non-cost/non-price,
and empty fields for approved costs, final AED sale price, packaging,
photography, shipping/tax review and merchant signoff.

The exports are intended for offline internal review, **not** a ready-to-import
stock or price feed. Existing catalogue prices in the worksheet are reference
figures and must not be treated as procurement costs. Merchant changes are
applied deliberately in the authenticated Commerce Studio after review.

## Private gift-costing review ledger (owner only)

The Commerce Studio Ramadan gift dashboard includes an editable review form
for each `concept-ramadan-*` draft, backed by
`gift_merchandising_reviews` (migration `008_gift_merchandising_reviews.sql`).
The owner may save bilingual packaging plans and notes, a review stage
(planning, supplier review, costing, or **awaiting signoff**), an estimated
component cost, packaging cost, assembly labour, a **proposed** AED selling
price, and estimated lead time.

Every change is version checked and audited in the same PostgreSQL
transaction. Concurrent stale edits cannot overwrite current reviews.
If a product or its variants change after review, the owner dashboard
warns that the review is out of date.

The cost calculator displays a planning gross-margin scenario only when all
figures are provided. These are explicitly **not verified supplier costs or
live customer prices**: tax, payment fees, delivery and other overheads may
change actual margins. Nothing in the review API changes `products`,
`variants`, `variant_components`, checkout, sitemaps or customer offers.
**Awaiting signoff is not merchant approval or product activation.**
