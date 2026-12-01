# Ramadan merchandising: the first six real gift sets

Prepared 2 December 2026. This is an operational worksheet, not a catalogue, price list or list of available SKUs. The concept references C01–C06 identify planning ideas only. No inventory, material, price, packaging service or delivery promise is established by this document.

Use 8 February 2027 as a planning estimate for Ramadan, subject to the UAE's official moon-sighting announcement. Work backwards from the actual delivery window agreed for each order. A custom order's lead time comes from confirmed stock, production and fulfilment capacity.

## 1. Select six concepts from actual stock

Each proposed composition below becomes an offer only after the merchant selects the exact constituent variants, confirms the contents and approves the price. If a required item does not exist, keep the concept in planning. Do not create a substitute product description from its photograph.

| Planning reference | Working concept in English / Arabic                   | Intended selection logic                                                        | Required actual components                                                                                                       | Decisions before it can be sold                                                                                                                                                                       |
| ------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C01                | Abaya and attar / عباية وعطر زيتي                     | For a recipient whose cut, measurements and scent preference are known          | One selected Al Rida abaya variant; one selected Al Mutalib attar variant; confirmed packaging                                   | Exact abaya size and length, colour, fabric and included accessories; actual perfume format, volume and composition wording; separate bottle protection                                               |
| C02                | Jalabiya and jewellery / جلابية وقطعة حلي             | A coordinated outfit chosen around the recipient's own style                    | One selected Al Rida jalabiya variant; one selected 10 Stone jewellery variant; confirmed packaging                              | Garment and lining information; fit and length; jewellery material, dimensions and any required size; a packing layout that separates metal from fabric                                               |
| C03                | Jewellery and attar / قطعة حلي وعطر زيتي              | A personal gift for someone whose accessory and fragrance preferences are known | One selected 10 Stone piece; one selected Al Mutalib attar; confirmed packaging                                                  | Jewellery base material and plating, if any; stone description where relevant; exact fragrance format and quantity; any sizing requirement; independent protective compartments                       |
| C04                | Dehn al oud and tasbih / دهن عود ومسبحة               | For someone who wants both a personal oud fragrance and a tasbih                | One selected Al Mutalib dehn al oud variant; one verified tasbih variant; confirmed packaging                                    | Actual oil/blend description and quantity; support for any origin or purity claim; tasbih bead count, dimensions, material and care; recipient preference for both items                              |
| C05                | Oud and bakhoor for the home / عود وبخور للبيت        | For a household that already enjoys these products and has compatible equipment | One selected oud-wood variant; one selected bakhoor variant; their original containers; confirmed packaging                      | Composition of each product, net weights, lot information where relevant, suitable use instructions and the recipient's burner method; a burner is not included unless separately selected and priced |
| C06                | Dress, jewellery and attar / لباس عربي وحلي وعطر زيتي | A fuller personal outfit gift where all three preferences can be confirmed      | One exact Al Rida garment variant; one exact 10 Stone jewellery variant; one exact Al Mutalib attar variant; confirmed packaging | Choose the actual garment type; establish size, length and included layers; verify jewellery specifications and fragrance quantity; approve the complete contents and protected packing arrangement   |

The bilingual labels above are working descriptions. The merchant chooses final names after selecting the real products. Avoid names that imply a precious metal, natural silk, gemstone, geographic origin, luxury grade or religious benefit unless supported by the specific items.

For each selected concept, complete this record:

| Input                                               | Merchant answer                                                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Planning reference                                  | C01–C06                                                                                                                  |
| Final English product name                          | To supply                                                                                                                |
| Final Arabic product name                           | To supply                                                                                                                |
| Stable year-free product slug                       | To supply after the final identity is agreed                                                                             |
| Selling brand                                       | Confirm the appropriate active brand; a mixed-brand set may use the Arabian Souq umbrella only when approved             |
| Component product and variant IDs/SKUs              | To supply from the actual catalogue                                                                                      |
| Quantity of each exact component                    | To confirm                                                                                                               |
| Customer choices                                    | State the allowed size, length, colour, scent and other options; do not offer unstocked combinations                     |
| Box, insert, bag, card and other included packaging | List exactly what is included and what is optional                                                                       |
| Personalisation service                             | Confirm availability, method, location, text limit, proof process, charge and lead time, or state that it is not offered |
| Approved selling price and price basis              | To supply; no suggested AED selling price is provided here                                                               |
| Inventory model                                     | Standalone prepacked set or component-tracked set; see section 3                                                         |
| Real available quantity                             | To establish from the chosen inventory model                                                                             |
| Photographs and ownership                           | To supply and approve for this precise offer                                                                             |
| Packed dimensions and weight                        | Measure the finished parcel                                                                                              |
| Delivery and return terms                           | Apply the merchant's actual published terms and any confirmed item-specific conditions                                   |
| Content and commercial approval                     | Record who approved the factual data and when                                                                            |

## 2. Supply bilingual product and variant fields

The current native editor accepts the following structure. Keep both languages equivalent on contents, material, size, quantity, care and conditions; translating a claim does not verify it.

### Product-level data

| Field                              | Required merchant input                                                                                                                            |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`                             | A stable lowercase URL slug using letters, digits and hyphens. Keep the same product identity across EN/AR.                                        |
| `name.en`, `name.ar`               | Accurate names for the actual offer.                                                                                                               |
| `description.en`, `description.ar` | Plain-language description of what is included, who might choose it based on preferences, and any meaningful option choices.                       |
| `story.en`, `story.ar`             | Optional original background that is true. Do not invent a workshop, founder story, artisanal method or heritage.                                  |
| `brandId`                          | Existing active brand ID: `al-rida`, `10-stone`, `al-mutalib`, or an approved umbrella-brand assignment.                                           |
| `category`                         | `gifts` for a set. Individual components retain their appropriate category.                                                                        |
| `status`                           | Keep `DRAFT` while evidence or operating details remain incomplete. Activate only the reviewed real offer.                                         |
| `isSample`                         | A real fully entered product can be marked false; changing a design sample's flag is not a substitute for replacing its invented data and imagery. |
| `image`, `gallery`                 | Approved photographs of the exact offer and choices, using the supported image upload.                                                             |
| `specs[]`                          | Each specification has a bilingual label and bilingual value. Use actual quantities and clear units.                                               |
| `notes[]`                          | Optional factual fragrance-note descriptions supported by the supplier; a note is not automatically proof of an ingredient.                        |
| `badge`                            | Optional, supported wording only. Do not invent “bestseller,” a discount or a certification.                                                       |
| `featured`                         | A merchandising choice, not evidence of sales volume.                                                                                              |

Useful bilingual specification labels include **Included items / المحتويات**, **Garment measurements / قياسات القطعة**, **Fabric composition / تركيب القماش**, **Lining / البطانة**, **Material / المادة**, **Plating / الطلاء**, **Dimensions / الأبعاد**, **Net quantity / الكمية الصافية**, **Bead count / عدد الحبات**, **Care / العناية**, and **Packaging included / التغليف المشمول**. Fill values from real records; do not paste labels as empty specifications into a live page.

### Variant-level data

| Field                  | Required merchant input                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `sku`                  | The merchant's unique real SKU. C01–C06 are not SKUs.                                                                                                        |
| `label.en`, `label.ar` | A complete human-readable option label. Include the distinguishing size, length, colour, capacity or set choice.                                             |
| `priceMinor`           | Approved AED amount expressed as integer fils. Convert the approved amount by multiplying AED by 100; confirm the storefront's current tax basis separately. |
| `active`               | Whether that precise variant may be offered, subject to stock and checkout readiness.                                                                        |
| `soldIndividually`     | Whether the variant is purchasable on its own. An internal packaging component need not be a customer-facing offer.                                          |
| `inventoryMode`        | `standalone` or `components`, following the stock model below.                                                                                               |
| `stockOnHand`          | Real counted standalone inventory. Component-tracked parent variants use zero here because their stock is derived from components.                           |
| `components[]`         | For a component-tracked variant, exact existing `variantId` or `sku` plus a positive quantity for each component. No loose product-only reference.           |
| `attributes.size`      | The actual size notation used for this variant, where relevant.                                                                                              |
| `attributes.lengthCm`  | Measured garment length in centimetres when relevant; record the measurement method in the specifications.                                                   |
| `attributes.colour`    | Bilingual actual colour name.                                                                                                                                |
| `attributes.material`  | Bilingual verified material description.                                                                                                                     |
| `attributes.finish`    | Bilingual finish or plating description, where relevant.                                                                                                     |
| `attributes.volumeMl`  | Actual declared volume in millilitres where appropriate.                                                                                                     |
| `attributes.weightG`   | Actual declared weight in grams where appropriate. Keep net contents distinct from packed shipping weight.                                                   |

`stockReserved` is managed by the server's reservation flow. The merchant should not treat reserved stock as freely available or copy a displayed availability label into prose as a permanent claim.

### Gift-finder data

The Ramadan finder depends on merchant-entered attributes and currently purchasable variants. Complete these fields accurately:

- `gifting.occasions`: include `ramadan` for an offer intentionally merchandised for Ramadan; add `eid` only where appropriate.
- `gifting.productType`: use `gift-set` for the assembled set. Individual products use their actual type: `abaya`, `jalabiya`, `jewellery`, `attar`, `dehn-al-oud`, `oud`, `bakhoor` or `tasbih`.
- `gifting.recipients`: choose among `for-her`, `for-him`, `parents`, `hosts` and `corporate` based on a real selection use case. These tags are navigation choices, not claims that every person in a group likes the product.
- `gifting.sizeRequired`: true if any component needs a recipient size or fit decision. A garment set should not appear as a gift that needs no sizing.
- `gifting.giftPackagingIncluded`: true only when the stated offer includes the actual documented packaging. It does not automatically imply a printed name, engraving, greeting card or delivery charge.

## 3. Choose one stock model for each selling variant

### A physically prepacked set

Use `inventoryMode: "standalone"` when a real set is assembled and counted as its own stock unit. Count only complete saleable sets. Establish a stockroom process that allocates the constituent items to those sets, so the same physical bottle or garment is not also promised as loose available inventory. Record the exact contents of every set variant. Do not enter a set quantity based only on an intention to assemble it later.

### A set assembled from tracked components

Use `inventoryMode: "components"` when the selling variant is tied to exact existing component variants. Its own `stockOnHand` is zero. Enter a quantity for every tracked component, including a box or other packaging if that packaging is managed as stock. The stock limit depends on the least available required component and its quantity per set; reservations and server validation must remain authoritative.

Select exact component variants for each combination. A size change or a different fragrance bottle may require a different selling variant or the supported gift-builder path. Do not promise every cross-combination just because all parent products exist. Verify one real component-tracked order and its stock release/reconciliation flow before relying on it commercially.

For either model, a substitute requires an approved change to the order specification. It should not silently replace the selected material, scent, size or quantity.

## 4. Gather category-specific evidence

### Al Rida abayas, jalabiyas and dresses

For every actual cut and size, record whether the chart is a body chart or finished-garment chart. Provide the measurement method and units, shoulder-to-hem length, chest and hip dimensions, sleeve length, arm opening/cuff details and any relevant lining measurements. Distinguish a flat width from a circumference. Record the available size and length combinations and any measurement tolerance actually confirmed by the manufacturer.

Supply the outer fabric composition, lining composition and coverage description, fastenings, pockets, decoration and every included item such as a shayla, belt or inner dress. Photograph and transcribe the care label. Do not copy another brand's size chart or infer a universal fit from a length number. Confirm whether alterations are offered, their actual scope and how they affect the order terms.

### 10 Stone jewellery

Provide the base metal, any plating/finish, stone or decorative material, dimensions, closure, weight where relevant and size or adjustment range. Distinguish a gold colour from gold plating and from a documented gold alloy. If a precious-metal or gemstone claim is made, retain the supporting product documentation. Do not describe the entire brand as solid gold, sterling silver, natural stone or hypoallergenic without item-level evidence.

Record the intended care instructions, included case and any confirmed resizing or engraving option. For rings and bangles, identify the size system and measurement process; for necklaces and bracelets, distinguish total length from pendant size or extension length.

### Al Mutalib fragrance, dehn al oud, oud and bakhoor

Identify the actual format and intended use. Record quantity and unit, dispenser, composition wording, any supported origin or purity claim, maker/supplier information, product label and care/use directions. Separate a scent-note description from an ingredient statement. Do not equate all “oud” names with pure extracted oud oil or assume every perfume oil is alcohol-free.

For wood/incense, record the specific material or blend, net weight, claimed treatment and provenance if supported, and the relevant burner instructions. For a liquid, obtain the information needed by the actual delivery provider to assess carriage. No blanket shipping acceptance is established by the product's name.

### Tasbih

Record main bead count, bead shape and dimensions, overall dimensions and weight where useful, stated material, any treatment or coating, string/end-piece/tassel details and the maker's care guidance. Explain what is counted as a bead and what is a spacer. A colour or trade name is not a material certificate. Confirm any custom name placement and the actual method before offering it.

## 5. Photograph the real offer

Keep original photographs and identify which actual variant each one depicts. Use the same colour treatment across the set; avoid edits that change a metal finish, stone colour, fabric texture, label or bottle quantity. Existing editorial illustrations must not be relabelled as SKU photographs.

Required shot list for each selected set:

1. **Complete contents, unpacked:** every included item visible, with no unlisted props that could be mistaken for contents.
2. **Open gift box:** the actual compartments, bottle protection and card placement; show the real packing service that the price covers.
3. **Closed packaging:** front, side and closure, with an accurate sense of scale.
4. **Each component separately:** clear front image and a close view of important identifying details.
5. **Garment views:** front, back, neckline, cuffs, hem, fastenings and lining; a flat measurement reference or accurate diagram using the measured data.
6. **Jewellery views:** front, back, clasp or fastening and a size reference; show the actual finish and relevant marks without claiming that a photograph independently certifies them.
7. **Fragrance/incense views:** bottle or container, closure/dispenser, quantity and actual label details; show every size variant clearly.
8. **Tasbih views:** complete strand, bead detail, separators, end piece/tassel and a scale reference.
9. **Personalisation proof, if offered:** the actual printable area and final sample treatment. Label example names as examples and use approved artwork.
10. **Packed transport view:** an internal fulfilment record of the protected arrangement, measured parcel dimensions and weight.

Supply English and Arabic image descriptions that identify what the image actually shows. Confirm use rights for the photographer's and any model images. Check portrait and square crops on a mobile page so a bottle size, garment hem or included item is not misleadingly cut away.

## 6. Decide fulfilment and corporate terms from real capability

### Delivery and customer service

- Confirm destinations and service coverage: distinguish Abu Dhabi city, other parts of the emirate and any additional UAE locations where the provider actually operates.
- Supply rates, calculation method, service choices, processing time and the basis for any estimate. Do not publish same-day, next-day or free-delivery wording before those services are established.
- Define how holidays, access restrictions, recipient unavailability, address changes and unsuccessful attempts are handled under the real service.
- Confirm the packing process for mixed liquid/textile/jewellery sets and which carrier accepts the exact products.
- Publish the actual returns, exchanges, cancellation and damaged-item process in both languages, including any verified conditions for personalisation, alteration or opened items.
- Establish the support contact and who handles a time-sensitive gift issue. A displayed contact does not prove that outbound email or another service is configured.

### Corporate orders

- Confirm whether bulk orders are offered and which of the real sets can be supplied in the requested quantity.
- Obtain the recipient count, approved choices, destination pattern, budget basis, requested handover window and decision-maker.
- State any actual minimum quantity, sample cost, customisation charge and production lead time in the quote. Leave them undecided until the merchant confirms them.
- Approve the logo file, Arabic/English message, individual name list and final proof before production.
- Agree the substitution process, spares, split deliveries, handover evidence and response to missing/damaged sets.
- Keep commercial payment terms and invoice details accurate to the merchant's real business; no corporate credit terms are assumed.
- Collect only recipient data needed for the order and keep it with the people responsible for fulfilment.

## 7. Release the first real offers

Start with whichever concepts have the most complete stock and evidence, rather than requiring all six to launch together. For each release:

1. Confirm exact components, stock model, price and packaging.
2. Enter complete equivalent EN/AR text and real product/variant specifications.
3. Attach approved photographs of the actual offer.
4. Verify gift-finder attributes, sizing flags and any component relationships.
5. Review the product page in both languages against the physical set and source documents.
6. Confirm the current delivery, returns and payment setup and complete the required order verification.
7. Activate only the real approved variant; keep unfinished concepts and recipient landing pages in draft.

Once real offers exist, associate them with the relevant guides and recipient pages using their actual slugs. Keep editorial advice distinct from inventory and operating claims, and update the product record whenever a component, price, packaging option or term changes.

## References

The guidance for product distinctions and care is documented in [SOURCES-RAMADAN.md](SOURCES-RAMADAN.md). The operational fields above were checked against `src/lib/admin/validation.ts`, `src/lib/gifting.ts`, `src/lib/product-attributes.ts` and the native catalogue contract during this implementation. The [International Astronomy Center](https://astronomycenter.net/icop/ram48.html?l=ar) supports the provisional Ramadan date; the merchant's own confirmed records must supply every commercial fact.
