# Retail catalogue discovery and answer search

The previous storefront redesign is retained. Public merchandise is now
presented by department independently of online payment readiness. Explicit
enquiry designs remain clearly labelled and cannot become verified offers
through merchandising or a search suggestion.

## Release scope

- Catalogue shelves on the home page and visible gift-set designs on the gift hub.
- Department subtype navigation based on existing validated catalogue attributes.
- Product-card image and enquiry labels even when a price awaits approval.
- Bounded, abortable bilingual catalogue suggestions using the existing public
  product endpoint, with a native search form fallback.
- Dedicated answer-centre search; filtered answer URLs are not indexable.
- Automated regression tests for public merchandising and search normalization.

## Merchant prerequisites

The production audit on 18 December 2026 found two active non-sample products,
70 released enquiry listings, two additional active samples and five drafts.
No checkout settings record was present. Physical stock, exact SKU photos,
supplier attribution, prices, delivery zones, seller policies and payment
provider eligibility still require merchant verification. Do not change
sample or enquiry flags to manufacture offer eligibility.

## Release validation

Check both locales, query suggestions, department links and enquiry-only
products. Confirm that checkout, payments, canonical pages, product feeds,
answer feeds, privacy and admin permissions remain independent of previews.
