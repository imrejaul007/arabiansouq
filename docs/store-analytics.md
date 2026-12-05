# Arabian Souq store analytics

Open Commerce Studio → Store analytics in English or Arabic. Choose 1, 7, 30 or 90 rolling days. Refresh to see new activity. Select a product slug to narrow activity and paid line items. Storewide gross sales include verified payments before refunds, shipping and tax as charged. Use the orders screen for reconciliation.

## Connect destinations

Enter your public Meta Pixel ID, GA4 measurement ID or Google Tag Manager container ID and save. Blank disables that destination on newly loaded pages. Use only a container controlled by the store. Avoid firing the same tag directly and through GTM.

GTM receives custom events prefixed with `store_`, including `store_whatsapp`, `store_add_to_cart`, `store_begin_checkout` and `store_purchase`. Configure triggers and map ecommerce.items, ecommerce.value, ecommerce.currency, ecommerce.transaction_id, event_id, store_page, product and control. Publish the container. The sandbox prevents access to the parent page and first-party storage. Tags requiring cookies, DOM scraping or additional network hosts may need integration changes. The frame policy currently allows Meta, Google measurement and TikTok analytics hosts.

## Verify

1. In a fresh private window reject optional tracking. No collector requests or vendor scripts should run.
2. Select store analytics only in the footer. Open a product, tap WhatsApp if configured, add an available variant and visit checkout. Check recent events and verify no vendor requests.
3. Select allow all. Use Meta Test Events, GA4 Realtime and the destination's test console to check receipt. Test a paid sandbox order and refresh its confirmation. Check that one transaction ID is used. Revoke consent and confirm subsequent clicks stop.
4. Check Arabic, English and mobile. Verify the privacy notice lists actual partners before enabling tags.

Browser events are best effort. Sessions are per tab with a 30-minute inactivity timeout. Campaign labels use first-entry utm_source and utm_campaign. Keep personal information out of campaign names. A WhatsApp click cannot confirm a sent message. Checkout views measure entry. Purchase pixels require a consenting browser to load a verified paid order. Blocking, navigation, sandbox limitations and cross-device returns can affect delivery or deduplication. There is no server-side advertising relay. Sales totals come directly from orders. Public event counts can include automation.

Apply numbered migrations and runtime grants on new databases. Incoming events prune records older than 90 days in batches. On inactive stores schedule a database cleanup if strict deletion deadlines apply.
