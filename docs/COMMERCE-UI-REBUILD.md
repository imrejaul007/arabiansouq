# Commerce-first storefront rebuild

Baseline: d513478c96d0fc523a00cc337bea1cc40e70384a (17 December 2026).

## First release candidate

- Retain the native checkout, order, inventory, locale and publication controls.
- Use checkout and published-policy readiness rather than the indexing flag
  to decide whether the homepage features available stock.
- Show up to eight available products, or clearly labelled catalogue references.
- Move the brand ribbon and shopping guidance below the merchandise on home.
- Render product results before matching guides on unscoped shop searches.
- Use bilingual retail labels and a separate retail CSS layer.

## Release checks

Run formatting, route type generation, unit tests and production build in CI.
Review Arabic RTL and English home, shop, search, product and cart on desktop
and mobile. Check empty, enquiry-only and checkout-ready catalogue states.
Verify canonical, hreflang, sitemap, feeds and visible product data parity.
Do not change production prices, stock, policy approvals or payment credentials.
Do not promote until checks and browser review pass.

## Remaining phases

1. Accessible department mega menus and product search suggestions.
2. Real asset audit and consistent gallery and merchandising templates.
3. Category-specific filters, product cards and product detail purchase states.
4. Cart, checkout, WhatsApp, order tracking and payment test-mode verification.
5. Gift, brand and location storefronts; preserve existing editorial routes.
6. SEO, AEO, GEO and AXO validation, research and FAQ architecture.
7. Admin analytics, privacy, security, accessibility and performance testing.
8. Production promotion, smoke tests and rollback verification.
