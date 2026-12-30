# Arabian SouQ WhatsApp catalogue

The public enquiry storefront is at [Arabian SouQ](https://arabiansouq-sourcing.work848984.chatgpt.site/shop) with an [Arabic catalogue](https://arabiansouq-sourcing.work848984.chatgpt.site/shop-ar). The priced catalogue uses source commit 55d535cfce8232f69187e7fb20c460063778a48a in the separate hosted site repository.

## Rebuild

From the root of this repository, use a writable checkout of the existing static site and run both commands with its dist directory. The generator reads the existing branded landing pages, 22 fragrance references and service pages. It requires the site assets and existing bilingual catalogue. It leaves those routes and the multi-item quote feature in place.

    python scripts/whatsapp-store.py /path/to/site/dist
    python scripts/whatsapp-browser.py /path/to/site/dist

Use Python 3.10 or newer with Playwright and Chromium on PATH for browser tests. Check the diff before publishing. The release uses docs/product-photo-register.csv as the inclusion list. It matches 72 previously public listings to the repository data and skips the two superseded demonstration records. Check this list against the merchant database when access returns. The 70 design enquiries remain noindex and out of the sitemap. Neither the 139 registered options nor the 22 fragrance packs represent a verified stock count.

## Order handling

Customers select the option, quantity and optionally a delivery city. WhatsApp opens a draft for +971503764345. Staff must confirm the exact product or proposed design, current photo, available quantity, delivery date, shipping, tax and final total. No payment, inventory hold or accepted order is created by a click. Keep any analytics separate from message contents. The native Next.js storefront can direct visitors to this catalogue during database downtime. Recheck the public domain after any future hosting change.

## Price and image provenance

The 17 December 2026 Arabian SouQ price review supplied 139 estimates in AED for the 72 listings. The JSON table stores integer fils after the original 50% adjustment. Do not reapply it. Some estimates use demonstration values or sums of proposed components. Four references still lack a confirmed pack size. Replace these values with approved prices before enabling binding checkout or publishing structured offers.

Of the 70 designs, three have supplier product photos, 30 show a component reference, three show style examples and 34 use AI illustrations. Use the photo register to request the missing shots. Obtain approval for specifications, stock, photos and prices before removing the design indexing restriction. The two existing merchant listings have supplier photos as well.
