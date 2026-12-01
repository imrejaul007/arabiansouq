# Arabian SouQ audit and release checklist

The full code, security, checkout, admin and storefront findings are in [the 2 December 2026 audit](docs/AUDIT-2026-12-02.md).

The source fixes preserve the independently added demonstration catalogue. The updated isolated suite has 109 passing tests, and the production dependency audit reports zero vulnerabilities.

## Required release order

1. Apply `db/migrations/004_commerce_reconciliation.sql` through the existing controlled migration process, first in development and then production.
2. Deploy this reviewed source. Refresh open admin tabs because settings and brand updates now require record revisions.
3. Verify the deployed desktop/mobile flows and processor test-mode purchase before enabling sales.

The audit did not deploy, apply live migrations, change credentials, create payable inventory, enable checkout or enable indexing. Daily recovery cadence, canonical-origin redirects, launch inputs and the sitemap scale limit are explicitly recorded in the full report.
