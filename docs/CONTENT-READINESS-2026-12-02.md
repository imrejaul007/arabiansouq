# Arabian SouQ — editorial readiness (2 December 2026)

## First research publication

- Ten substantial bilingual journal guides were already published in the production CMS.
- An additional twenty bilingual research guides have been promoted to the reviewed state in Git: fifteen Ramadan/Eid guides and five long-form oud buying guides.
- The research pages are eligible for production indexing once the corresponding Vercel source commit is deployed. The site launch flag still governs indexing.
- The remaining 85 shorter research pages retain `research_draft` status and `noindex`. Most do not meet the previously requested article depth; they need distinct reporting, supplier evidence, edited Arabic and specific examples rather than generic filler.
- The separate 105 Markdown pairs under `content/ramadan-2027/` remain source-linked editorial drafts and overlap topics. Do not double publish these as duplicative pages.
- Five recipient gift landing pages remain drafts until real sellable gift products exist for those audiences.

## Product publication

- Two sourced Al Mutalib oud-wood products with eight variants are published in production as out of stock. Source sizes and provisional AED prices are recorded in `data/merchant-catalogue-batch-01.json`.
- All 32 demo rows remain clearly separated and cannot be purchased. Other sellers' goods have not been relabelled as Al Mutalib products.
- Physical stock counts, final prices, product-specific photos for other categories, tax/delivery/policies, and payment acceptance still require merchant input and a real transaction test.

## Domain

- The owner is connecting `arabiansouq.online`. This release deliberately does not change domain, DNS, canonical origin, or Vercel APP_URL settings.

## Verification

- Editorial status changes must pass tests and a production build; confirm the exact deployed SHA, robots, sitemap, and Arabic/English article URLs before treating the pages as live.
- Editorial articles do not assert real checkout, stock, supplier certifications, delivery dates, or paid order completion.
