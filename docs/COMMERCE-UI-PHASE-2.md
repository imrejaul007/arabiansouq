# Commerce UI: retail journey improvements

## Implementation

- Fix the previous homepage formatting failure.
- Add native expandable department navigation using the existing catalogue taxonomy.
- Add prominent category and gift-shopping links.
- Distinguish choose-options, quick-add and enquiry states in product cards.
- Show a checkout continuation after a successful eligible product addition.
- Explicitly call enquiry submissions order requests rather than completed orders.
- Put gift sets and the Ramadan finder before long-form buying guidance.
- Compact collection headers and improve product detail typography.
- Preserve canonical routes, gift guides, product variant URLs, stock validation,
  hosted payment verification and Arabic/English locale support.

## Release gate

This branch must pass formatting, types, tests and build before promotion.
Inspect Arabic and English layouts and ensure native menus, filters, quantity,
  enquiries, cart and checkout remain operable. Verify published policies,
  actual SKU stock and real payment eligibility separately. Do not infer
  product photographs, merchant facts, delivery coverage or sales history.
