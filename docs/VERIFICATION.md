# Delivery verification — 1 December 2026

## Scope

The verified story is: browse a bilingual catalogue, select an exact variant, save a favourite or gift selection, manage a persistent bag, and hand a validated cart to a hosted commerce provider when merchant activation is configured. An administrator can review the preview safely; real reads and mutations require server authentication and explicit activation.

## Automated evidence

- `npm test`: **55 tests passed, zero failures**.
- `npm run typecheck`: passed.
- `npm run build`: optimized Next.js production build passed.
- `npm run format:check`: passed.
- `npm audit --omit=dev`: zero known production dependency vulnerabilities reported at delivery. This is a registry audit result, not a security guarantee.
- Shopify 2026-10 Storefront catalogue, product detail and cart operations, plus Admin overview/status operations, were checked with Shopify's schema validation tooling.

The tests cover checkout quantity/line limits, duplicate-merchandise merging, rejection of client prices, origin and body validation, server-only credentials, allowed checkout hosts, partial/changed carts, provider errors, admin authentication/session expiry/rotation, activation gates, unauthenticated API isolation, catalogue paging/filter bounds, price/currency integrity, complete bilingual sample content, atomic gift additions, persistent-bag migration and bounded direct product resolution.

## Browser evidence

Observed in the managed local browser preview:

- Arabic homepage renders RTL and English homepage renders LTR with the expected fonts and editorial images.
- Switching languages keeps the search query.
- Search for `oud` and Arabic `عود` returns the two intended oud/bakhoor sample products.
- Selecting quantity two of Sahar Attar produces an AED 380 preview subtotal.
- A saved Sahar Attar appears on the favourites page.
- Selecting Noor Abaya size M adds that exact option to the bag; together with two Sahar Attar items, the displayed preview subtotal is AED 800.
- Preview checkout is disabled and explicitly states that no order or payment is created.
- Arabic operations studio renders real preview counts and displays no invented orders or revenue.

Responsive inspection used two same-origin, 390 × 844 CSS-pixel iframe viewports in a temporary local test harness. The content viewport was 375 pixels wide after the browser scrollbar. Both languages had matching client/scroll widths with no horizontal page overflow. Mobile menu, Arabic search dialog, collection cards, garment options and bag layout were inspected. This is browser layout verification, not testing on physical iOS or Android hardware.

The temporary harness and its development-only framing exception were removed. Production `X-Frame-Options: DENY` and `frame-ancestors 'none'` remain in the delivery configuration. The only captured non-application browser errors were extension metadata messages. The observed Next.js smooth-scroll development warning was fixed by adding its documented HTML attribute.

A separate shell HTTP smoke attempt could not connect to the managed preview listener from the shell environment. It is not recorded as a passed HTTP or deployment check; protected handler behavior is covered by the automated tests above.

## Initial publishing attempt (before access correction)

At initial package delivery, the target GitHub repository existed and was empty: `imrejaul007/arabiansouq`. Creating the first README commit returned **403 — Resource not accessible by integration**. Inspection of the connected GitHub app installation showed selected-repository access and did not include `arabiansouq`. No commit or branch was published in that initial attempt.

Creating the `arabiansouq` project in the only available connected Vercel team returned **403 — You don't have permission to create the project**. No authenticated CLI credentials were available for the advertised fallback. No Vercel project, deployment URL or paid integration was created in that initial attempt. The code includes the Vercel project configuration. The owner subsequently connected the intended ReZ account and authorized publishing again. Final publication is verified separately through the repository branch and the ReZ Vercel deployment record.

## Still unverified / required for real sales

No actual merchant store, production credentials, payment transaction, tax/shipping setup, live stock, customer account login, operational firewall rule or approved legal policies were supplied. The current catalogue and product-concept images are review material. Live commerce behavior has schema and deterministic transport-test coverage, not a completed real merchant test order.

The admin is a limited single-owner studio, with detailed operations/staff roles delegated to Shopify Admin. New house metadata is added through the central code registry. The initial price model is AED and requires an explicit extension for other currencies. See `LAUNCH.md`, `COMMERCE.md`, `ADMIN.md` and `CATALOG.md` for activation and extension details.
