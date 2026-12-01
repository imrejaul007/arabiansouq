# Arabian SouQ native operations studio

The studio is part of Arabian SouQ and stores its catalogue, inventory, orders, settings, sessions and audit trail in the project’s PostgreSQL database. It is an owner-operated interface; no external commerce administration service is required.

The database is the dedicated Arabian SouQ Neon project connected under Rejaul; the application remains in ReZ on Vercel. Both branches have verified migrations and four-brand baselines. Production runtime grants and the pooled connection variable are configured and verified. See [DATABASE.md](DATABASE.md). A store-owner login is an application account, not a database-owner credential.

## Owner activation status

Production owner activation completed on **2 December 2026 (Asia/Kolkata)** through the existing `POST /api/admin/setup` endpoint. The database contains the singleton owner credential as a salted scrypt hash. A fresh sign-in, all seven authenticated admin read APIs (`overview`, `products`, `brands`, `orders`, `settings`, `pages` and `audit`), and sign-out were verified. The signed-out status reports `setupAvailable=false`; setup cannot be claimed again while the singleton owner exists. No plaintext owner password or setup token was saved to files or committed to Git.

The used `ADMIN_SETUP_TOKEN_HASH` environment variable has **not** been removed: the available connector does not support deleting it. The database singleton already makes the setup capability unusable. Remove the obsolete environment value during future deployment maintenance.

Production checkout and indexing remain disabled. Development authentication was left untouched, and Preview owner authentication remains disabled.

## Implemented operations

- Create and edit products with Arabic/English titles, descriptions, stories, specifications, fragrance notes, badges and image galleries; assign their house and collection; set draft, active or archived status.
- Create variants and manage SKU, bilingual option labels, AED prices, on-hand stock and active state. Existing variants are deactivated rather than deleted to preserve order references.
- Create and edit brand houses, bilingual descriptions and imagery. A brand with active products cannot be deactivated until those products are archived or moved.
- Upload approved images through the authenticated image endpoint, when the project’s object storage is configured. Product image URLs are restricted to local image paths and the approved object-storage host pattern.
- Search and page through actual orders, inspect line items and delivery details, start fulfilment, mark paid orders fulfilled, and safely cancel eligible unpaid orders through the commerce transaction helpers.
- Manage explicit delivery zones, tax rate, shipping-tax choice and checkout policy approval. Prices are tax-exclusive. Saving settings alone never bypasses the server checkout gate or missing payment credentials.
- Edit and publish bilingual customer information and policy pages through the content editor.
- Review an append-only application audit trail of product, variant, brand, policy, setting and order changes.

The dashboard displays actual database counts, including low-stock options, paid orders awaiting fulfilment and payment-review cases. It does not generate sales figures. The orders headline covers the last 60 days; the paginated orders list can inspect all stored orders.

## Secure owner provisioning

Required deployment variables:

| Variable                 | Purpose                                                                                                                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`           | Private PostgreSQL connection with TLS outside localhost.                                                                                                                                            |
| `ADMIN_AUTH_ENABLED`     | Exact `true` enables the authentication system once the database and credentials are ready.                                                                                                          |
| `ADMIN_SESSION_SECRET`   | Independent random secret of at least 32 non-whitespace characters; rotating it invalidates all sessions.                                                                                            |
| `ADMIN_SETUP_TOKEN_HASH` | SHA-256 digest of the private one-time setup token. Never put the plaintext token in source, query strings, public links, screenshots or status responses. A private `#setup=` handoff is supported. |
| `ADMIN_PASSWORD_HASH`    | Optional deployment-provided scrypt `salt:hash` override for controlled provisioning/recovery. Normally the first-owner setup stores the hash in the database instead.                               |
| `APP_URL`                | Verified HTTPS storefront origin.                                                                                                                                                                    |

Verify migrations through `003_admin.sql` on the production branch using the migration operator identity. The Vercel runtime uses the restricted `arabian_app` role, with only its required table and sequence privileges. For first setup, securely generate a random token and store only its digest in `ADMIN_SETUP_TOKEN_HASH`. Give the plaintext token privately to the owner after the production database and exact HTTPS deployment are verified. The owner opens `/en/admin` or `/ar/admin`, enters that token and chooses a password of at least 14 characters. Setup is protected by exact same-origin validation and the shared database rate limiter. An advisory lock and unique singleton credential row prevent simultaneous first-owner claims. Once an owner exists, the token no longer works and the setup form disappears; verify sign-out/sign-in and remove the setup-token environment variable afterward.

The application never chooses or displays an owner password. Use a password manager. The setup form sends the password only to the same-origin authenticated setup endpoint over HTTPS. Passwords use scrypt N=32768, r=8, p=3 with a unique 16-byte salt and 64-byte result.

The private handoff can use `/en/admin#setup=<private-token>` or `/ar/admin#setup=<private-token>`. The client prefills the masked token only while setup is available and removes the fragment from the address bar immediately. A fragment is not sent in the HTTP request URL, and the client does not save the token to browser storage. A token for unavailable setup is ignored. Keep the private link confidential, and never use a query parameter or publish it in source, screenshots or public messages. Manual token entry remains available.

Production and development require separate setup tokens, owner passwords and session secrets. Do not copy production authentication records or credentials into an accessible Preview environment. The intended production handoff is the one-time setup flow; the password-hash override below is a controlled recovery alternative, not a default login supplied by the release.

For trusted recovery or deployment provisioning, `node scripts/hash-admin-password.mjs` reads a password from hidden terminal input or secure stdin and prints only the salt:hash. It rejects command-line passwords. Do not commit credentials or save them in shell history. Rotating the password hash invalidates existing sessions. The deployment override deliberately takes precedence over database credentials; remove it to return to the database owner password.

## Sessions and request protections

Owner sessions are opaque 256-bit random tokens, held in a host-only `arabian_admin` cookie with `HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`. The database stores only the SHA-256 token digest, authentication version and absolute eight-hour expiry. A password or signing-secret change invalidates old authentication versions. Logout deletes the server-side session record before clearing the cookie, so a stolen copy of that session does not remain valid after a successful logout.

Login and first-owner setup share a persistent PostgreSQL limit of five attempts per fifteen-minute trusted-client-IP window. Missing or failed database access fails closed. The platform’s canonical client-IP header is accepted only on Vercel; other environments use an unidentified bucket. The rate limiter hashes its bucket keys before storage. Platform firewall protection remains useful in addition to this application control; no acknowledgment flag can substitute for a durable limiter.

All privileged data endpoints independently await a valid session. All mutations require exact trusted Origin. Authentication requests are bounded to 4 KiB; product requests to 64 KiB; brand requests to 32 KiB; settings requests to 16 KiB. Policy/media routes have their own explicit limits. Responses are `private, no-store`; public errors redact SQL, credentials and customer data. The client clears private state after session expiry and aborts stale requests on sign-out or view changes.

## Stock and concurrency

Product/variant writes are transactional and use row locks. Existing records include PostgreSQL row revisions; a stale editor cannot overwrite inventory or prices changed by another transaction. Stock on hand cannot be reduced below stock reserved for pending orders. Both prior and new stock/price state are included in the same committed audit entry. Product handles remain immutable after creation, avoiding accidental broken public URLs; a future handle-renaming workflow must provide redirects.

The admin cannot set an order to paid, manufacture a refund or directly adjust order totals. Payment status follows verified payment events. Fulfilment is allowed only for eligible paid orders. Unpaid cancellation calls the commerce helper, which coordinates payment-session expiration and stock release. Paid refunds and payment-review cases require actual payment-account reconciliation; the studio does not report success without that operation.

## Endpoints

| Endpoint                           | Purpose                                                                      |
| ---------------------------------- | ---------------------------------------------------------------------------- |
| `GET /api/admin/status`            | Non-secret database/authentication/setup booleans and current session state. |
| `POST /api/admin/setup`            | One-time owner claim: `{setupToken,password}`.                               |
| `POST /api/admin/login`, `/logout` | Create/revoke owner session.                                                 |
| `GET /api/admin/overview`          | Actual operational counts.                                                   |
| `GET /api/admin/products`          | Bounded search/page; `?id=` fetches one product.                             |
| `POST /api/admin/products`         | Validated bilingual product/variant create or update.                        |
| `GET/POST /api/admin/brands`       | Brand directory and create/edit/deactivate.                                  |
| `GET /api/admin/orders`            | Bounded search/page; `?id=` returns authorized order details.                |
| `POST /api/admin/orders`           | `{orderId,action}`; action is processing, fulfilled or cancel.               |
| `GET/POST /api/admin/settings`     | Actual delivery/tax/checkout configuration.                                  |
| `GET/POST /api/admin/pages`        | Versioned bilingual merchant content.                                        |
| `POST /api/admin/media`            | Authenticated image upload and processing.                                   |
| `GET /api/admin/audit`             | Bounded chronological audit history.                                         |

List endpoints default to 25 records and cap page size at 50. Search text and pagination values are validated before parameterized SQL execution. Customer data is visible only inside authenticated order operations.

## Limits and verification

This release is single-owner administration. It does not claim multi-user staff roles, per-brand permission scopes, MFA or automated password recovery. These require a separate identity/authorization implementation before additional operators are admitted.

Unit/route checks cover strict product/brand inputs, concurrency-revision requirements, trusted image URLs, bounded pagination, order-action allowlists, session token/cookie formats, setup-token hashing, request bounds, origin rejection, disabled-route protection and redacted errors. The admin test suite also runs the actual migrations in disposable PostgreSQL through PGlite and verifies one-time setup, password validation, session revocation/expiry, secret rotation, product/variant revision conflicts, reserved-stock invariants, brand publication rules and rollback when auditing fails. Separate commerce integration tests cover order fulfilment and payment reconciliation. Verify the live owner flow after secure configuration; never label an unconfigured preview as an operational admin account.
