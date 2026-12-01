# Arabian Souq operations studio

## Implemented scope

This is a protected **single-owner** operations studio backed by Shopify Admin API. It reads actual recent orders and products, changes only product status, and links into Shopify's native admin for detailed commerce work. It does not invent sales metrics, customer records or order history. It is not a multi-user RBAC, SSO or MFA implementation; use Shopify's native user roles and secure login for the wider operating team.

Without configured credentials, the custom studio stays in a clearly identified review mode. Protected data and mutation endpoints fail closed. Shopify Storefront and Admin tokens are separate credentials and are never interchangeable.

## Configuration

| Variable                           | Requirement                                                                                                                                                                                    |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ADMIN_AUTH_ENABLED`               | Defaults to disabled. Set to the exact value `true` only after the deployment's login protection is configured and tested. Credentials alone never activate this studio.                       |
| `ADMIN_LOGIN_PROTECTION`           | Must equal `vercel-firewall`, explicitly acknowledging that the documented Vercel login rate rule is active. This configuration value does not create or independently verify a firewall rule. |
| `ADMIN_PASSWORD_HASH`              | Scrypt `salt:hash` generated with the included helper. No default or plaintext passwords.                                                                                                      |
| `ADMIN_SESSION_SECRET`             | A unique cryptographically random secret of at least 32 characters. Store only in the deployment's server environment.                                                                         |
| `SHOPIFY_STORE_DOMAIN`             | Canonical `your-shop.myshopify.com` hostname, without protocol/path.                                                                                                                           |
| `SHOPIFY_ADMIN_ACCESS_TOKEN`       | Server-only Admin API token with `read_products`, `read_orders`, and `write_products` only when the status action is needed. Never use a public-prefixed variable.                             |
| `SHOPIFY_API_VERSION`              | Defaults to the validated `2026-10` API.                                                                                                                                                       |
| `APP_URL` / `NEXT_PUBLIC_SITE_URL` | Canonical application origin for same-origin request checks.                                                                                                                                   |

Run `node scripts/hash-admin-password.mjs` in a trusted terminal. The helper asks for a password without echoing it and prints only the resulting salt:hash. Use a password manager to create and store a strong unique password of at least 14 characters. Do not put the password in command-line arguments, shell history or an `.env` committed to Git. The helper also accepts secure stdin for secret-management integrations. It uses scrypt N=32768, r=8, p=3 with a random 16-byte salt and a 64-byte derived key.

Generate the separate session secret with a cryptographically secure password manager or deployment-secret workflow. Do not reuse the password or the Shopify token as the session secret. Credential provisioning is intentionally not included in the repository.

## Session behavior

Successful login sets `arabian_admin`, a host-only cookie with `HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`. Its payload is signed with HMAC-SHA256 and checked using constant-time comparison. The server validates issued-at time, expiration, version and token shape. The absolute lifetime is eight hours; it does not silently extend on every request. Rotating either the session secret or password hash invalidates all existing sessions. Password changes need a newly generated hash.

Cookies remain Secure in development. Use localhost with browser secure-cookie support or local HTTPS. Never remove Secure for a public deployment. Logout clears the browser's cookie. Sessions are stateless: logout does not revoke an already stolen copy of a token. Rotate credentials for immediate global revocation; a durable session store is required for per-session revocation.

## API

- `GET /api/admin/status`: configuration booleans and whether the current request has a valid session. No secrets or store details.
- `POST /api/admin/login`: JSON `{ "password": "..." }`; returns `{ "authenticated": true }` and sets the cookie. No token in the JSON body.
- `POST /api/admin/logout`: same-origin request; clears the cookie.
- `GET /api/admin/overview`: authenticated only. Returns the latest 30 products and 15 accessible orders, product/order count objects with provider precision, `ordersWindowDays: 60`, and a safe native-admin URL.
- `POST /api/admin/products`: authenticated and same-origin. Accepts only `{ "productId": "gid://shopify/Product/123", "status": "DRAFT" }`. Allowed statuses are `ACTIVE`, `DRAFT`, and `ARCHIVED`. It cannot edit prices, run arbitrary GraphQL, issue refunds or modify orders.

Order fields are limited to ID, order number, created date, financial status and current total/currency. Customer names, addresses, emails, phone numbers and gift notes are not requested. Counts are capped at 10,000 and expose `EXACT` versus `AT_LEAST`; the UI must preserve that distinction. Order queries explicitly cover the last 60 days, consistent with ordinary order access. They are not lifetime revenue or all-time order metrics. Detailed reporting, fulfillment, refunds, customer work and permissions remain in Shopify's native admin.

**Product status is store-wide.** A status change can affect all sales channels connected to the configured Shopify store. The UI must state this and request a concrete confirmation before applying an operator's change. Setting ACTIVE does not by itself publish the product to every channel. Use a dedicated store/token arrangement when operational separation is required.

## Server integration

`@/lib/admin` exports `getAdminStatus()`, `getCurrentAdminSession()`, `requireAdminRequest(request)`, `verifyRequestSession(request)`, `getAdminOverview()`, `updateAdminProductStatus(value)`, and `nativeAdminLinks()`.

`getAdminStatus()` returns `{ authConfigured, commerceConfigured }`; both are configuration checks rather than proof that the provider accepts the token. `authConfigured` is true only when credentials **and both activation gates** are correctly configured. If either gate is disabled, existing sessions stop validating as well as new logins being rejected. Server components should call `getCurrentAdminSession()` before fetching protected data. APIs enforce authentication independently, even if UI controls are hidden. No arbitrary Admin API endpoint is exposed.

## Operational security before activating credentials

All custom mutations enforce an exact trusted Origin. Request bodies are bounded to 4 KiB, output is `private, no-store`, provider destinations are restricted to the configured Shopify hostname, requests time out after ten seconds, redirects are refused and public errors are fixed strings. The server never logs passwords, token values or raw provider errors.

The login endpoint limits attempts to five per 15-minute client-IP window **within each running server process**. This is defense in depth, not a durable distributed lockout. Authentication stays unavailable until `ADMIN_AUTH_ENABLED=true` and `ADMIN_LOGIN_PROTECTION=vercel-firewall` are explicitly set. Keep the default `ADMIN_AUTH_ENABLED=false` and leave the acknowledgment empty while configuring the deployment.

Before setting those gates, configure and test a **Vercel Firewall rate rule** matching `POST /api/admin/login`, counting by the trusted client IP and blocking excessive attempts. Use a supported rate window and limit appropriate to the platform plan (for example, no more than five attempts per minute per client IP, with a longer block after repeated violations), and verify the block applies across function instances and all public deployment aliases. The application additionally imposes its stricter local five-per-15-minute window. Add deployment protection or an identity-provider/MFA layer when operationally appropriate. If the deployed plan cannot supply the required rule, keep custom studio authentication disabled and use Shopify's native admin. The acknowledgment is an operator-controlled release gate; the code cannot independently certify that an external firewall is configured correctly.

Only Vercel's validated client-IP header is trusted when deployed on Vercel. Do not claim a distributed limiter is implemented by the application. Secure authentication remains gated until platform protection has been verified.

Use native Shopify staff identities and audit capabilities for broader team operations. This single-owner studio does not yet provide actor-specific change auditing, per-brand staff permissions, MFA, recovery emails or SSO. The absence of those capabilities is a reason to delegate sensitive detailed actions to native Shopify admin, not to present placeholder controls as functional.

## Verification

Run `npm test` and `npm run typecheck`. Automated tests cover fail-closed configuration and activation gates, scrypt verification, session tampering/expiry/rotation, cookie protections, origin checks, request bounds, mutation allowlisting, safe admin links, provider failures, scoped real-data mapping and the stdin helper. Direct route tests confirm that unauthenticated and disabled-session overview/product requests never invoke the Shopify transport. Tests use fictional credentials and mocked provider transports. No live Shopify calls or orders are created by the tests.

After credentials are configured, verify login, expiry, logout, protected reads, provider-scope errors and an explicitly approved test-product status change in the intended store. Confirm the UI does not show demo figures as actual commerce data.

## References

- [Shopify Admin ProductUpdateInput](https://shopify.dev/docs/api/admin-graphql/2026-10/input-objects/ProductUpdateInput)
- [Shopify Admin Order](https://shopify.dev/docs/api/admin-graphql/2026-10/objects/Order)
- [Shopify Admin productUpdate](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/productUpdate)
- [Shopify staff roles](https://help.shopify.com/en/manual/your-account/users/roles/index)
- [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
- [Vercel WAF rule configuration](https://vercel.com/docs/vercel-firewall/vercel-waf/rule-configuration)

API operations were checked with the bundled Shopify Admin 2026-10 GraphQL validator; toolkit telemetry was disabled.
