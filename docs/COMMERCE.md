# Native Arabian SouQ commerce

Arabian SouQ owns its catalogue, brand registry, inventory reservations, customer order records, policies, and operational audit log in PostgreSQL. The Next.js application runs on Vercel. Product images are stored in the connected public Blob store. A direct payment adapter sends the final server-calculated amount to a hosted payment page; the application never receives card numbers.

The database service is the dedicated Arabian SouQ Neon PostgreSQL 18 project, connected under Rejaul in AWS `us-east-1`. Production and development both have verified migrations and four founding brands, with no products/orders/owners at that checkpoint. The restricted production role and pooled Vercel connection are configured. New-deployment connectivity remains a separate check; the previous READY deployment predates the environment change. See [DATABASE.md](DATABASE.md) and [VERIFICATION.md](VERIFICATION.md).

## Configuration and launch gates

| Variable                    | Purpose                                                                                                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`              | PostgreSQL connection string. Remote connections require verified TLS; use the provider's pooled application URL where offered.                                                                       |
| `DATABASE_SSL_CA`           | Optional private certificate authority. The application does not disable certificate verification.                                                                                                    |
| `APP_URL`                   | Verified public HTTPS origin used for checkout return links and same-origin checks.                                                                                                                   |
| `STRIPE_SECRET_KEY`         | Server-only test or live merchant key. Never use a `NEXT_PUBLIC_` prefix.                                                                                                                             |
| `STRIPE_WEBHOOK_SECRET`     | Signing secret for this environment's webhook endpoint.                                                                                                                                               |
| `CHECKOUT_ACCESS_SECRET`    | At least 32 random characters for signed quote acceptance and private order access. Rotation invalidates deterministic retry links for existing orders; plan rotation with an order-access migration. |
| `CRON_SECRET`               | At least 32 random characters. Protects reconciliation with `Authorization: Bearer <secret>`.                                                                                                         |
| `COMMERCE_CHECKOUT_ENABLED` | Explicit environment activation flag; defaults to false.                                                                                                                                              |
| `LAUNCH_READY`              | Independent public indexing gate; defaults to false.                                                                                                                                                  |
| `SUPPORT_EMAIL`             | Verified customer support address. No automatic email delivery is implied.                                                                                                                            |

Use the migration operator identity for `npm run db:migrate` and initial seeding against the intended branch; the runtime `DATABASE_URL` uses the restricted `arabian_app` role's pooled connection. The verified development baseline already contains the three migrations and four founding brands. The seed preserves existing records and adds founding brands only. Optional `--samples` is for development and creates zero-stock draft examples; it does not invent sellable inventory. Keep production data and credentials out of Preview deployments.

Checkout requires a configured database, HTTPS origin, signing secrets, payment credentials, the environment gate, enabled admin checkout settings, approved shipping/tax values, and published bilingual contact, delivery, returns, privacy, and terms pages. Each request rechecks current data. No guessed shipping fee, tax rate, delivery territory, or legal entity is applied automatically.

The initial money model is **AED in integer fils**, with a 200-fils minimum order total for the direct card adapter. The merchant configures supported countries and flat delivery fees per country, tax basis points, and whether shipping is taxable. This is a deliberately explicit single-currency configuration; it is not a universal tax engine. Expanding currencies, exemptions, duties, or country-specific tax rules requires extending calculation, presentation, and tests together before accepting those orders.

## Catalogue and administration

`brands`, `products`, and `variants` are the catalogue authority. Live products must be ACTIVE, non-sample, attached to an active brand, with an active variant. Native UUIDs identify variants. Product names, descriptions, stories, options, and public page content support English and Arabic. Prices and stock are edited through the authenticated admin and written with an audit record in the same transaction. Stale product or stock revisions are rejected instead of overwriting another update.

Stock has two independent values: units physically on hand and units reserved by unpaid orders. Available quantity is on-hand minus reserved. Admin adjustments cannot lower physical stock below reservations. Archiving a product preserves past order snapshots. Order lines retain the purchased names, SKU, price, and quantities, even after the current product changes.

See [ADMIN.md](ADMIN.md) for authentication, owner setup, uploads, and operation limits.

## Checkout flow

1. The buyer chooses real variants and a supported delivery country. The quote endpoint reads current prices, stock, shipping, and tax from PostgreSQL and returns an expiring signed quote.
2. The buyer provides contact and delivery information and explicitly reviews the exact subtotal, delivery fee, tax, and total. The server rejects browser-supplied prices, unknown fields, invalid IDs, unsupported destinations, or expired/changed quotes.
3. A unique idempotency key identifies the checkout attempt. A transaction-scoped lock prevents two requests from creating separate orders with that key. Reusing a key with changed buyer/order data is rejected.
4. Inside one database transaction, the server locks variants in deterministic UUID order, verifies availability and the quote again, creates an order snapshot, and reserves stock. Amounts use integer arithmetic, with basis-point tax rounding defined in code.
5. After the transaction commits, the payment adapter creates the hosted payment session with an order-specific idempotency key. Network requests never run while stock rows are locked. A confirmed first-attempt processor rejection cancels the unpaid order and releases its stock. Ambiguous failures retain the reservation and reuse that same order/session request; a durable attempt counter prevents a later rejection from releasing stock after an earlier uncertain request.
6. The buyer is shown a private tracking link before opening payment, with an option to save it. Its token is in the URL fragment, so ordinary HTTP request paths do not contain the token. The tracking client submits it in a bounded POST body. The site does not claim an order-confirmation email was sent.
7. A verified signed payment event settles the order and consumes the reservation once. The return page also asks the server to check the processor. A browser redirect alone is never evidence that payment succeeded.

A cart contains at most 25 distinct variants, 10 units per variant, and 50 total units. Duplicate variant selections merge before limits are applied. Gift notes are plain text, limited to 500 characters. JSON requests are bounded to 24 KiB. No discount field or client-calculated amount is accepted.

## Public endpoints

| Endpoint                             | Behavior                                                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `GET /api/health`                    | Reports native configuration and database reachability without secrets or customer records.         |
| `GET /api/commerce/status`           | Reports definitive checkout readiness and supported delivery countries.                             |
| `GET /api/commerce/products`         | Bounded server-side catalogue pagination and sorting.                                               |
| `GET /api/commerce/resolve-products` | Resolves saved bag/wishlist references to current public products.                                  |
| `POST /api/commerce/quote`           | Returns authoritative totals and a 15-minute signed quote.                                          |
| `POST /api/commerce/checkout`        | Creates/reuses one native order and its hosted payment session.                                     |
| `POST /api/commerce/orders`          | Returns limited order status only with a matching private access token.                             |
| `POST /api/commerce/webhook`         | Validates the processor signature over the exact raw request bytes and durably deduplicates events. |
| `GET /api/commerce/reconcile`        | Secret-protected reconciliation of pending sessions and reservations.                               |

Quote body:

```json
{
  "locale": "en",
  "country": "AE",
  "lines": [
    { "variantId": "20000000-0000-4000-8000-000000000001", "quantity": 1 }
  ]
}
```

Checkout adds `idempotencyKey`, the returned `quoteToken`, `customer: { name, email, phone? }`, `shippingAddress: { line1, line2?, city, region?, postalCode?, country }`, and optional `giftNote`. Example UUIDs are documentation fixtures, not live products.

All mutation endpoints require an exact accepted browser origin, except the signed processor webhook and secret-protected scheduled route. Stateful public operations use atomic hashed-IP rate counters in PostgreSQL. Only Vercel's canonical client-IP header is trusted on Vercel; another host must supply a reviewed trusted-IP integration. Customer/admin responses use private no-store caching. Public errors do not expose credentials, database details, or raw processor errors.

## Payments, expiry, refunds, and fulfillment

The direct adapter pins Stripe API `2026-11-18.endive`, uses the documented `allowed_payment_method_types` card filter, disables adaptive currency pricing, validates returned checkout hosts, and refuses redirects from API requests. Configure the webhook URL as:

```text
https://arabiansouq.vercel.app/api/commerce/webhook
```

Subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, `charge.refunded`, `refund.created`, `refund.updated`, and `refund.failed`. Use matching test/live keys and webhook signing secrets. The endpoint checks live/test mode, signature timestamp, event identity, order/session metadata, amount, and currency.

Paid events consume stock once, including across retries and duplicate events. Expired sessions release held stock only after the processor confirms expiry. Admin cancellation first expires the hosted session to close the race with a payment in progress. A late payment after cancellation/expiry, a mismatched amount/session, or an unresolved session-creation attempt is placed into payment review and cannot be fulfilled. Uncertain session creation never produces a fresh session after the safe retry window; its stock remains held for investigation.

The reconciliation route checks overdue sessions and a bounded number of unlinked orders. Quotes also schedule a small reconciliation pass. The Vercel configuration schedules a daily invocation at 03:00 UTC; use a more frequent schedule if the hosting plan supports it and order volume requires it. Monitor failed or review counts. Browser cancellation or a local expiry timestamp never independently releases a potentially paid order's stock.

Migration `004_commerce_reconciliation.sql` adds durable two-minute claims for pending recovery work. Workers claim one order at a time with `FOR UPDATE SKIP LOCKED`, checking never-attempted and least-recently-attempted orders first. This prevents overlapping workers or a persistently failing oldest order from monopolizing the queue. Apply this migration before deploying the updated worker. A missed expiry webhook and no new quote/checkout traffic can still delay release until the daily scheduled run; configure a more frequent supported recovery schedule before meaningful sales volume.

Refunds are initiated in the merchant payment dashboard, linked from the authenticated order detail. Signed refund notifications trigger fresh processor reads of the charge, payment intent, and refund records. Only successful refunds count as refunded money; pending amounts are shown separately. A full successful refund changes the order to refunded. Partial, pending, failed, or canceled refund situations enter payment review and block automatic fulfillment until the merchant resolves the case. Historical completed fulfillment is retained. Verified late payments retain their payment reference so a subsequent real refund can reconcile even when the original reservation was already released. Refunds never automatically increase stock: physically returned items require a separate reviewed stock adjustment.

Fulfillment updates are permitted only for paid orders, from unfulfilled to processing/fulfilled, then processing to fulfilled. The admin cannot fabricate a paid status. Automated courier booking, shipping labels, transactional email delivery, and customer password accounts are not configured by this release. Guest tracking and the private saved link are the supported customer order experience.

## Operational verification

Run the full test suite, typecheck, and production build before deployment. Tests include actual temporary PostgreSQL migrations, native order transactions, stock constraints, idempotency, payment replay, cancellation, refunds, and authentication. PGlite serializes its embedded connection; those tests validate real SQL behavior and invariants but do not claim to load-test multi-instance production locking.

Before enabling sales, complete a real processor test-mode purchase in English and Arabic on a mobile device. Verify exact variant/size, stock changes, tax and shipping, failed payment, abandoned payment expiry, replayed webhook, tracking access, fulfillment, and refund synchronization. Then configure matching live credentials and review the merchant's final policies and product data. Database backups, retention, and recovery must be configured with the selected database service and validated for the actual merchant account.

Use the development branch and environment-specific signing/access secrets for those test-mode purchases. The payment test key and webhook secret must belong to the same test environment; production uses its own matching live configuration only after acceptance. A provisioned Neon database or successful health query does not establish payment readiness. Real catalogue/inventory, bilingual merchant policies, delivery/tax decisions and payment-account inputs remain merchant prerequisites.

## Primary references

- [Stripe checkout creation and current API fields](https://docs.stripe.com/api/checkout/sessions/create)
- [Stripe changelog and version pin](https://docs.stripe.com/changelog)
- [Stripe Charge object](https://docs.stripe.com/api/charges/object)
- [Stripe currency limits](https://docs.stripe.com/currencies)
- [Stripe Refund object](https://docs.stripe.com/api/refunds/object)
- [PostgreSQL transactions with node-postgres](https://node-postgres.com/features/transactions)
- [Verified TLS and connection-string precedence](https://node-postgres.com/features/ssl)

Implementation references checked 1 December 2026. Test fixtures are never seeded as approved merchant records.
