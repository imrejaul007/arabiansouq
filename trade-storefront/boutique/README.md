# Arabian SouQ boutique

This is the production static storefront. The native Next.js application remains separate. The deployed site retains the path of every release 7 HTML page and adds bilingual collections, customer care and buyer tools. The product catalogue remains WhatsApp-only.

## Build

Use an unmodified release 7 dist directory from the hosted repository at commit 55d535cfce8232f69187e7fb20c460063778a48a. Use a separate output directory. Dependencies are Node 20+, Python 3.10+ and beautifulsoup4. Run from the GitHub repository root.

    python trade-storefront/boutique/build.py /path/to/release7/dist /path/to/new/dist
    python trade-storefront/boutique/check.py /path/to/new/dist

For local browser checks, place qa.html temporarily in the output directory. Open it through the development preview, wait for four completed rows and verify 161 options with zero errors on each. It loads the product markup in two languages at 390 and 1440 pixels and rebinds the production option handler. No messages are sent. Remove the test file before packaging. Review the home, category, buyer and service templates separately.

The order bag and favourites use browser-local item positions. Keep catalogue ordering stable or migrate saved entries before reordering. Preserve the unverified product noindex directives, imagery disclosures and price qualifiers until the associated records have been confirmed.
