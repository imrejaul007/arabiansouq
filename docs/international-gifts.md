# International gifts

The bilingual international guide separates a foreign sender buying for a UAE recipient from an export. The UAE city approval process stays separate.

For a verified export lane, set INTERNATIONAL_GIFT_COVERAGE to a JSON object keyed by uppercase ISO country code. Each value needs an approved boolean, an inclusive until date in YYYY-MM-DD format (UAE time), and four objects called eligibility, timing, duties and returns. Each object needs en and ar text of at most 900 characters. Describe actual eligible items, exclusions, service areas, carrier windows, import responsibility and return arrangements. Keep private data out of this public copy.

Only approve after checking carrier acceptance and checkout for the advertised range. A destination page documents terms. It does not enforce item restrictions at checkout. Leave the lane disabled if checkout could accept unsupported items. The fee comes from the configured checkout zone in AED. The site requires commercial publication, an enabled checkout, compatible tax treatment and at least one stocked item. Unapproved or expired routes return 404 and leave navigation and XML together. Renew before expiry. Recheck both languages, checkout and sitemap after changing deployment settings.
