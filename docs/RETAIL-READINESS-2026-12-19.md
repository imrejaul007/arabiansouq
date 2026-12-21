# Retail readiness and catalogue discovery

## Changes

- Add a bounded stock-only browse filter for actual non-sample inventory.
- Preserve the filter across locales, native forms and catalogue pagination.
- Exclude filtered inventory URLs from indexing.
- Include the clean public shop landing in search discovery and the sitemap
  when public catalogue content exists, without enabling merchant offers.
- Use a dedicated, compact bilingual suggestion endpoint with a bounded query.
- Only return public product names, public paths and enquiry status.
- Align the merchant SEO dashboard with the same approved-policy gate used
  by checkout instead of counting public request-only policy pages.
- Cover filtering, suggestion disclosure and policy readiness with tests.

Stocked products still require checkout eligibility and delivery validation.
Enquiry listings are not promoted to purchasable inventory. No warehouse
counts, payment credentials, policy approvals or delivery rates are changed.
