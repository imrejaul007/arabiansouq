# Arabian SouQ WhatsApp catalogue

The public enquiry storefront is at [Arabian SouQ](https://arabiansouq-sourcing.work848984.chatgpt.site/shop) with an [Arabic catalogue](https://arabiansouq-sourcing.work848984.chatgpt.site/shop-ar). Static release 6 uses source commit 92d54b59e7e2987fabb581da959e2bc5714b97fe in the separate hosted site repository.

## Rebuild

From the root of this repository, use a writable checkout of the existing static site and run both commands with its dist directory. The generator reads the existing branded landing pages, 22 fragrance references and service pages. It requires the site assets and existing bilingual catalogue. It leaves those routes and the multi-item quote feature in place.

    python scripts/whatsapp-store.py /path/to/site/dist
    python scripts/whatsapp-browser.py /path/to/site/dist

Use Python 3.10 or newer with Playwright and Chromium on PATH for browser tests. Check the diff before publishing. The release uses docs/product-photo-register.csv as the inclusion list. It matches 72 previously public listings to the repository data and skips the two superseded demonstration records. Check this list against the merchant database when access returns. The 70 design enquiries remain noindex and out of the sitemap. Neither the 139 registered options nor the 22 fragrance packs represent a verified stock count.

## Order handling

Customers select the option, quantity and optionally a delivery city. WhatsApp opens a draft for +971503764345. Staff must confirm the exact product or proposed design, current photo, available quantity, delivery date, shipping, tax and final total. No payment, inventory hold or accepted order is created by a click. Keep any analytics separate from message contents. The native Next.js storefront can direct visitors to this catalogue during database downtime. Recheck the public domain after any future hosting change.
