# Merchant activation

The shipped code is usable for review with no credentials. A public review deployment is not a store authorized to accept real orders. Complete the following with the actual merchant information and configured service accounts.

## 1. Catalogue and business identity

Approve the portal and brand Arabic spellings. Replace all 16 illustrative records and generated editorial product concepts with actual goods, photographs, attributes, SKUs, variants and stock in Shopify. Verify the canonical product types and vendor names in README. Assign the storefront sales channel and publish Arabic translations.

Supply the legal seller name, registered contact/address, support email and approved territories. Finalize delivery, returns, privacy and terms copy in `src/lib/policies.ts`. Current information pages explicitly describe the preview and do not invent commercial guarantees. Customer support is displayed only when a valid `SUPPORT_EMAIL` is configured.

The current money model is AED. Confirm AE as the intended initial checkout market or extend the currency model before changing `SHOPIFY_MARKET_COUNTRY`. Change product translations and photographs in Shopify; add future house metadata through the central brand registry.

## 2. Commerce

Create or connect the merchant's Shopify store and headless sales channel. Configure `SHOPIFY_STORE_DOMAIN`, private `SHOPIFY_STOREFRONT_ACCESS_TOKEN`, the version pinned in `.env.example`, and the intended market. Use narrowly scoped tokens and separate development/test credentials from production. Configure payments, shipping, tax and stock in Shopify. Hosted checkout owns these calculations.

Set the actual HTTPS `APP_URL`. If checkout uses a verified custom host, put only its exact hostname in `SHOPIFY_CHECKOUT_DOMAIN`. Set `SHOPIFY_CUSTOMER_ACCOUNT_URL` to the verified hosted customer-account URL if customer sign-in is offered.

With the checkout flag still disabled, verify both languages, catalogue translations, variants and availability. Enable `COMMERCE_CHECKOUT_ENABLED=true` only in a test environment to run the merchant's supported test transaction. Verify the resulting Shopify order, stock behavior, confirmation email, shipping/tax and refund flow. Then authorize production checkout with production merchant configuration. A success callback or browser page alone is not proof of a paid order.

## 3. Operations studio

The custom studio is a single-owner interface, not an identity provider or multi-role staff directory. Use Shopify Admin for staff roles, MFA, customer management, refunds, discounts, fulfillment, exports and detailed product editing.

Configure a least-privilege `SHOPIFY_ADMIN_ACCESS_TOKEN` with the scopes in `docs/ADMIN.md`. Generate the password hash using the stdin-only helper documented there and generate an independent strong `ADMIN_SESSION_SECRET`. Store both as private Vercel environment values.

Before enabling custom login, install and test the Vercel Firewall rule described in `docs/ADMIN.md` for `/api/admin/login`. Then explicitly set `ADMIN_LOGIN_PROTECTION=vercel-firewall` and `ADMIN_AUTH_ENABLED=true`. The acknowledgment is not a provisioned rule; the operator must verify protection. Credentials alone do not enable the studio. Existing sessions stop working when the gate is disabled or credentials rotate.

## 4. Domain and discovery

Connect the owner-controlled domain in Vercel and update `APP_URL`. No domain purchase is made by this project. Verify both language variants, reciprocal alternates, canonical URLs, sitemap pagination, structured data, image indexing and real policies.

Set `LAUNCH_READY=true` only after real products and approved policies are present. Verify the deployed HTML no longer has `noindex`. Submit the real sitemap to the desired search consoles and measure actual indexing. AEO/GEO foundations do not guarantee inclusion in answer engines.

## 5. Release verification

Run `npm ci`, `npm test`, `npm run typecheck` and `npm run build`. Verify mobile/desktop navigation, Arabic RTL, filters, saved products, bag updates, all chosen garment sizes, error recovery and checkout using real test merchant data. Verify live admin access from a signed-out session and a valid session. Check logs for redacted failures and no credentials or customer PII.

Keep platform protection enabled, enable desired monitoring and merchant alerts, and retain a known-good Vercel deployment for rollback. The preview has no third-party analytics, advertising cookies or newsletter database. If added, update the privacy notice and consent behavior to match actual processing.
