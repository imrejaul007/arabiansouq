# Online orders and Ramadan reading

An order is submitted directly on a published product page. Use the order option, quantity, delivery city and email. Keep the ASQ reference. The owner sees the saved option, quantity, unit price and subtotal in the private gift inbox. A question is not an order. A WhatsApp chat remains separate.

Apply 014_online_orders.sql before switching traffic. The insert uses the same transaction as the inbox entry. It reads the active choice from the catalogue and stores the server price in fils. An order awaits manual confirmation. No automatic inventory reservation, paid order, dispatch promise or payment is created. Check the real item and quote before acceptance.

The five bilingual request policies apply when no CMS entry exists. A CMS entry takes priority, including a deliberate withdrawal. The request policies do not approve checkout. Paid sales require a verified seller, shipping and tax settings, merchant-approved terms, eligible physical items and payment configuration.

## Reading edition

The 105 topics in the original 2027 manifest map to 105 short articles in each language. The live edition combines the chapter answers with original cases, checks and links in src/lib/content/ramadan-cases-*.json. Chapter anchors remain stable for answer feeds. Each chapter links to its seven articles. A topic belongs to one chapter only.

The December planning manuscripts are retained as historical drafts. The old word-count audit applies to those files. Run the Ramadan edition test and npm run seo:release to check the current edition. The independent journal research drafts have their own publication workflow.
