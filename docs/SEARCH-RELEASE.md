# Search release checks

Run `npm run seo:smoke` against production. Add `-- --full` to fetch every sitemap URL with four workers and check HTTP status, canonical URLs, document language, reciprocal alternates, duplicate titles, descriptions, headings, indexing directives and JSON-LD syntax. A passing crawl does not confirm search engine inclusion. The smoke check uses one reviewed guide and one draft as fixtures. Update the draft fixture if its editorial status changes.

The bilingual glossary links definitions to reviewed research and buying guides. Keep terms and links together in `src/lib/buying-terms.ts`. Research pagination uses self-canonical URLs. Filtered views remain outside the index. Legacy pagination links redirect to the normalized address.

## Commercial publication

Open the [owner search report](https://www.arabiansouq.online/en/admin/seo). Check the live status before publishing.

1. Approve the seller identity and monitored contact method, shipping areas and charges, return conditions, privacy disclosures and terms. Publish the five customer pages in both languages.
2. Verify a real active bilingual product, active brand and individually priced variant. Confirm photos, stock and fulfilment before accepting orders. Keep examples and illustrated concepts separate.
3. Recheck the report and public sitemap. Inspect a product and both language versions in Search Console. Submit the canonical sitemap and monitor exclusions, selected canonicals and search queries. Check Bing Webmaster Tools separately.
4. Review outstanding manuscript claims, sources and overlap with existing guides before publication. Expand only where the buyer needs more evidence.
