# Arabian Souq commerce connection

## Current behavior

The application has a server-only Shopify Storefront API adapter, a real hosted-checkout handoff, paginated catalog reads and an explicit commerce launch gate. No store, payment gateway, live product inventory or settlement account is created by this code. Without a configured store the API returns HTTP 503. It never simulates payment, creates a fake paid order, or submits a browser-supplied amount.

The storefront may show clearly identified editorial preview products while the live catalog is unconfigured. Those items must never be given invented Shopify variant IDs or sold through this endpoint. Live ordering requires actual Storefront API variant IDs from the configured store.

## Server environment

| Variable                          | Purpose                                                                                                                                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SHOPIFY_STORE_DOMAIN`            | Exact canonical shop hostname, for example `your-shop.myshopify.com`; no protocol or path.                                                                                                                |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | **Private** Storefront API token from the shop's Headless channel. Server-only; never prefix it with `NEXT_PUBLIC_`. The adapter uses `Shopify-Storefront-Private-Token`. This is not an Admin API token. |
| `SHOPIFY_API_VERSION`             | Pinned supported API version. Default `2026-10`, validated against that version's schema.                                                                                                                 |
| `SHOPIFY_MARKET_COUNTRY`          | Two-letter country code for the initial catalog/checkout context. Default `AE`. This is server configuration, not a browser-controlled price selector.                                                    |
| `SHOPIFY_CHECKOUT_DOMAIN`         | Optional verified custom checkout hostname if Shopify returns a checkout URL on that hostname. Default allowed hosts are the configured shop and `checkout.shopify.com`.                                  |
| `COMMERCE_CHECKOUT_ENABLED`       | Must equal `true` to allow cart creation after commerce configuration. Keep false until real catalog, payment, shipping, tax and refund checks pass.                                                      |
| `APP_URL`                         | Canonical application origin, such as `https://your-domain.example`, for origin validation. `NEXT_PUBLIC_SITE_URL` is also recognized.                                                                    |

Request the minimum storefront scopes needed for published products and carts. Publish the intended products to the Headless channel. Configure Arabic and English translations, UAE market, stock, shipping, payment methods, transactional email and policies in Shopify before enabling checkout. A token being syntactically present does not prove it is valid or that the shop can take payments.

## Public API

- `GET /api/commerce/status`: `{ configured, checkoutEnabled, provider: "shopify" }`. This is configuration state, not proof of provider connectivity.
- `GET /api/health`: `{ ok: true, commerce: { configured, checkoutEnabled, provider } }`. Does not disclose secrets, hostnames, customer data, stack traces or order counts.
- `GET /api/commerce/products?locale=ar&first=24&after=...&query=...&sortKey=PRICE&reverse=true`: paginated products from the provider. `locale` is `ar` or `en`, `first` is 1–50, query length at most 200, cursor at most 1,024 characters. `sortKey` is restricted to `RELEVANCE`, `TITLE` or `PRICE`; `reverse` accepts only `true` or `false`. Defaults are TITLE and false. Relevance without a non-empty search query falls back to TITLE. Sorting happens at the provider before pagination, not just within one fetched page.
- `POST /api/commerce/checkout`: accepts the body below with `Content-Type: application/json` and an exact same-origin `Origin` header. Returns `{ checkoutUrl }` on success or `{ error, code }` on failure.

```json
{
  "lines": [
    { "variantId": "gid://shopify/ProductVariant/123456789", "quantity": 1 }
  ],
  "locale": "ar",
  "giftNote": "رمضان كريم"
}
```

Limits: 25 distinct submitted lines, 1–10 units per variant, 50 total units, gift note up to 500 Unicode characters, 16 KiB request body. Duplicate variant lines merge before provider submission and cannot bypass the quantity cap. Unknown fields, including client prices/currency/discount totals, are rejected. Notes are sent as plain cart attributes, not executable HTML.

The provider computes all monetary values. The adapter checks that the provider retained every requested variant and quantity and did not report warnings or unavailable merchandise. A changed or incomplete cart returns HTTP 409 instead of silently taking the buyer to a partial cart. Shopify hosted checkout performs final stock, delivery, payment and total validation; creating a cart is not a stock reservation or a completed sale.

## Code integration

Import `getCommerceStatus`, `getProducts`, `getProductByHandle`, or `createHostedCheckout` from `@/lib/commerce/shopify` in server code only. Product and variant types are in `@/lib/commerce/types` and may be imported as types by the UI. Monetary amounts remain provider decimal strings. Product images/descriptions are catalog content; the adapter returns plain `description`, not `descriptionHtml`.

`getProducts` accepts `CatalogOptions`: locale, first, after, query, sortKey and reverse. Keep all filter/search/sort values consistent when advancing a cursor, and reset the cursor when any of them changes. Treat human search terms as escaped search literals when combining them with server-defined vendor or product-type filters; do not let a free-text field inject Shopify search operators into the storefront's selected filters.

Catalog listing reads return one image and one variant per product to keep collection payloads small; fetch `getProductByHandle` for the full product selection. Product detail reads include the first 100 variants and explicit `variantsPageInfo`. Products with more than 100 variants require an additional variant-pagination integration before showing all selections; do not silently treat the returned first page as a complete variant list. Product listing pagination is supported. No browser-facing GraphQL proxy or arbitrary mutation endpoint is exposed.

Catalog and cart fetches currently use `no-store`. This prioritizes correctness while the live connection is being established. A measured server-side catalog cache can be added later, partitioned by market and locale, with provider-driven invalidation. Never use that cache for cart/account responses, and never use a cached storefront price as the checkout authority.

## Security and operational boundaries

The adapter is marked `server-only`; it uses a fixed HTTPS `myshopify.com` destination, a 10-second timeout, redirect refusal, private token headers, exact origin checking, request-body limits, and fixed public error messages. Browser mutations require HTTPS origins except explicit loopback hosts in local development. It does not log request bodies, gift notes, provider errors or credentials. All API responses are `private, no-store`.

On Vercel, only a valid IP from `x-vercel-forwarded-for` is forwarded to Shopify. Other deployments must add a deployment-specific trusted-client-IP integration. Do not take the first value from arbitrary incoming forwarding headers.

Same-origin protection is not rate limiting or bot protection. Before public checkout activation, configure deployment-level rate controls for `/api/commerce/checkout`, provider bot controls as available, request/error monitoring and alerts. A client can retry cart creation and create another unpaid cart; this code does not implement order creation or payment capture, so it cannot duplicate a paid order itself. The UI should disable repeated checkout clicks while a request is pending.

Inventory, orders, payments, refunds and fulfillment remain Shopify's authority. No order mirror or webhook endpoint is shipped in this module. If downstream order/stock/fulfillment integrations are added, verify webhook HMAC, durably deduplicate deliveries, process asynchronously and reconcile missed/out-of-order events. Do not mark an order paid based on a browser redirect.

## Release checks

Run `npm test` and `npm run typecheck`. The commerce tests cover invalid IDs and totals, quantity caps, foreign/missing origins, malformed and oversized bodies, fail-closed configuration, explicit activation, private headers, provider exceptions, partial/changed carts, safe checkout destinations and catalog context. Tests use injected mock transports and never contact an actual store.

Before turning on `COMMERCE_CHECKOUT_ENABLED`, run real Arabic and English mobile test purchases against the intended shop. Verify exact variant/size, stock, shipping eligibility, final totals, payment failure and cancellation, refund, transactional email and the provider's order record. Confirm custom checkout domain allowlisting where relevant. Review bundle compatibility before using gift bundles with clothing options or multiple warehouses. Re-run these checks when changing API version or payment/shipping integrations.

## Sources

- [Storefront API 2026-10: private-token authentication and buyer IP](https://shopify.dev/docs/api/storefront/2026-10)
- [Cart creation and hosted checkout](https://shopify.dev/docs/api/storefront/2026-10/mutations/cartCreate)
- [Storefront language context](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/markets/multiple-languages)
- [Contextual queries and buyer identity](https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/in-context)
- [Vercel request headers](https://vercel.com/docs/headers/request-headers)
- [Shopify webhook guarantees and reconciliation](https://shopify.dev/docs/apps/build/webhooks)

Documentation checked 1 December 2026. GraphQL operations were validated with Shopify's bundled Storefront API schema validator for `2026-10`; toolkit telemetry was disabled.
