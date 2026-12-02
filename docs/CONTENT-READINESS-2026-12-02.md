# Arabian SouQ — editorial readiness checkpoint (2 December 2026)

## Verified state

- Ten detailed native editorial guides are already published, with English and Arabic variants.
- The 105 bilingual short-form research guides in `src/lib/research/` have been inserted into the live Neon editorial database as **drafts**, preserving the ten published records and all existing merchant records. Each new draft has its own revision and audit entry.
- Another 105 English and 105 Arabic Markdown files are archived in `content/ramadan-2027/`. These are a **separate drafting corpus**, not 105 additional approved publications. Many intents overlap the research collection; consolidate rather than publishing cannibalizing pages.
- The five recipient landing pages remain editorial drafts until genuine sellable products and fulfillment details can be linked.

## Pre-publication verification

Run `npm run content:audit` to check the 105 Markdown English/Arabic pairs, matching slugs, draft status, usable headings, safe source URL format and missing counterpart files. It reports word counts and warnings; it cannot establish factual accuracy or confirm that a source URL still serves the cited claim.

Google's people-first guidance warns against producing numerous similar pages purely to rank for search queries. Separate topics should answer genuinely different decisions, include original verified examples, and receive native-Arabic editorial review before publication.

**No article should be marked reviewed or indexed solely because it reached a particular word count.** Add original evidence, verified product data and distinct analysis instead of generic padding.

## Commercial readiness is independent

Production has 32 demo products, 99 zero-stock variants, zero sellable products and no paid orders at this checkpoint. Checkout must remain disabled. Live product and bundle offers require merchant-approved exact variant, image, inventory, composition/material, business policies, tax and delivery terms, and payment gateway onboarding. The research import has changed none of these.

## Deployment distinction

The GitHub source head and the deployed ReZ release must be verified separately. A Git push does not constitute a deployment when the existing Vercel project is not connected to this repository for automatic Git deployment.
