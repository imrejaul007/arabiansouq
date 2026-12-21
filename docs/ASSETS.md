# Arabian SouQ image assets

## Current storefront, 17 December 2026

The 1536 × 1024 hero now shows a gift composition with perfume, earrings and oud. The earlier courtyard photograph remains at `/images/architecture.webp`. Six new 412 × 621 department and directory tiles live under `/images/departments/`. Larger original portraits still serve collection banners and long-form features. All 20 Ramadan illustrations now use individual overhead presentations at 619 × 619 with no embedded brand claims. Sixteen 307 × 307 product illustrations replace category placeholders on named demonstration records only. They depict one possible design per sample and do not verify the selected colour, count or size. Source-specific demos without matching photos retain category imagery. The original logo remains unchanged.

These are generated editorial images. The two WebP files in `/images/products/` are exact copies from the existing catalogue uploads listed in the merchant manifest. The client uses them only as backups for those specific URLs. A shared oud photo shows the wood and does not represent a measured pack. See [the release review](STOREFRONT-2026-12-17.md).

## Original editorial set, 1 December 2026

Generated on 1 December 2026 using the built-in image generation tool. These are original, unbranded editorial concepts for the website design. They depict collection themes and are not documentary photographs of the brands' actual stocked products.

## Files and suggested usage

| File                        | Dimensions  | File size     | Suggested placement                                                 |
| --------------------------- | ----------- | ------------- | ------------------------------------------------------------------- |
| `/images/hero.webp`         | 1536 × 1024 | 212,918 bytes | Homepage hero; open left wall for copy, architectural arch at right |
| `/images/fragrance.webp`    | 1024 × 1536 | 158,306 bytes | Arabian fragrance category; unbranded attar and oud still life      |
| `/images/fashion.webp`      | 1024 × 1536 | 158,962 bytes | Arabian clothing category; forest green abaya editorial             |
| `/images/jewellery.webp`    | 1024 × 1536 | 180,118 bytes | Jewellery category; gold-tone filigree and green-stone concept      |
| `/images/gifting.webp`      | 1024 × 1536 | 209,120 bytes | Gifting category; unbranded gift wrapping and prayer beads          |
| `/images/oud.webp`          | 1024 × 1536 | 204,780 bytes | Natural oud still life for the oud collection                       |
| `/images/architecture.webp` | 1536 × 1024 | 212,918 bytes | Editorial architecture; intentional alias of the hero               |

All files were converted from generated PNG originals to WebP at the original dimensions (quality 87, method 6). No compositing, logo alteration, retouching, or design editing was performed. Generated originals remain outside this repository in the session's generated-images folder. The WebP assets in this repository are the website deliverables.

## Publication and content notes

- Use these images as editorial category/banner imagery. Actual purchasable product detail pages require approved product photographs that accurately match their inventory.
- The flacons, jewellery, garment, and gift packaging are visual concepts; the imagery does not establish materials, gemstone species, gold purity, origin, garment specifications, exact box contents, or product availability.
- No Al Mutalib, 10 Stone, or Al Rida logo was generated, redrawn, or placed on a product. Preserve the user's approved identities separately.
- A visual concept notice should accompany a demonstration catalog until approved product data and photographs replace demonstration items.
- Use responsive image rendering with explicit dimensions/aspect ratios. Preload only the hero when it is the largest contentful image; lazy-load below-the-fold category imagery.
- Suggested focus: hero at 65% 50% if cropped; fragrance at 50% 62%; fashion at 48% 58%; jewellery at 50% 64%; gifting at 50% 64%. Check both LTR and RTL layouts on mobile.

## Suggested accessible descriptions

| Image     | English                                                                  | Arabic                                                       |
| --------- | ------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Hero      | Sunlit Arabian courtyard with a carved arch, green door and incense tray | فناء عربي مضاء بالشمس مع قوس مزخرف وباب أخضر وصينية بخور     |
| Fragrance | Amber perfume flacons and oud wood on a stone shelf                      | قوارير عطر كهرمانية وقطع عود على رف حجري                     |
| Fashion   | Flowing forest green abaya in a sunlit colonnade                         | عباية خضراء انسيابية في رواق مضاء بالشمس                     |
| Jewellery | Gold-tone filigree earrings and a green-stone ring on velvet             | أقراط بلون ذهبي بتفاصيل دقيقة وخاتم بحجر أخضر على قماش مخملي |
| Gifting   | Ivory and green gift boxes with ribbons and prayer beads                 | صناديق هدايا عاجية وخضراء مع شرائط ومسبحة                    |
| Oud       | Natural agarwood pieces in a bronze bowl beside an incense censer        | قطع عود طبيعية في وعاء برونزي بجانب مبخرة                    |

For a linked category card whose adjacent text already names the destination, the image can use an empty alt attribute to avoid repeating the same link name.

## Approved Al Mutalib identity

`/images/al-mutalib-logo.png` is an exact byte-for-byte copy of `public/assets/01_identity/al-mutalib/original-logo.png` from the user's Aroma Souq repository at commit `18fae9375591dae3a3f2235e04670bb34f6938ae` (blob `10175667d8d0e5ef85545b40baf1316f01921e5f`). Visually inspected: the transparent intertwined ribbon emblem has the approved burgundy-to-crimson gradient. It was not generated, recolored, retouched, or resized. Preserve its proportions and original colors. Do not substitute an older falcon mark. Source: https://github.com/imrejaul007/aroma-souq/blob/18fae9375591dae3a3f2235e04670bb34f6938ae/public/assets/01_identity/al-mutalib/original-logo.png

## Generation prompts

### oud

Use case: photorealistic-natural. Asset type: luxury Arabian oud category editorial photograph. Generate a single original portrait 2:3 close still-life photograph: beautifully textured natural agarwood chips, dark resin-veined wood splinters and larger tactile pieces carefully arranged in a shallow, patinated antique brass bowl on a pale travertine block. A small traditional bronze incense censer set back out of focus releases one delicate thin thread of white incense smoke. Deep forest green shadowed wall and a fold of emerald silk along one side; warm sculptural sunlight brings out the wood grain and authentic uneven, fibrous textures. Genuine natural materials, restrained Arabian heritage mood, no claims about species, geographic origin or grade. Premium editorial medium format macro photography, elegant composition, shallow focus, rich natural browns, bronze, dark green #163b31 and ivory #f8f7f3, lovely fine film grain. Frame so wood bowl occupies the lower middle and there is quiet negative space in upper third. No perfume bottles, no branded objects, no words, no labels, no watermark, no collage, no CGI aesthetic.

### hero-courtyard

Use case: photorealistic-natural. Asset type: wide desktop hero photograph for an exceptionally refined Arabian luxury lifestyle store, Arabian Souq. Generate one single original photographic image, wide landscape 3:2 composition, no graphic design or lettering. An intimate Arabian courtyard with a monumental carved limestone pointed arch and softly weathered ivory plaster, a dark deep forest green wooden door, architectural shadows of date palm leaves, subtly seen lush green leaves beyond. In the lower foreground, a low stone bench with an unbranded antique bronze incense censer and a small bowl of real richly textured oud chips, a fold of deep emerald silk. Subject should feel like an authentic high-end architectural fashion editorial, sophisticated and calm, no tourist kitsch. Rich sculptural midday sunlight from the right, soft haze from a tiny thread of incense smoke. Dramatic but natural light, exquisite tactility, actual fine-grain 35 mm film photography, warm limestone, dark forest green #163b31, ivory #f8f7f3 and muted bronze. Keep the upper left and center relatively uncluttered for website copy. Real materials, believable details, beautiful editorial color grading. No people, no text, no logo, no watermark, no montage, no render appearance.

### category-fragrance

Use case: photorealistic-natural. Asset type: portrait luxury Arabian fragrance collection editorial photograph, no branded product depiction. Generate a single portrait 2:3 fine-art commercial photograph. Close still life of three elegant unlabelled amber glass attar flacons with small antique bronze caps, arranged with genuine resinous oud wood chips in a small shallow patinated bronze dish, on a pale travertine shelf. One deep forest green silk fold behind, dark emerald shadowed background with an arched beam of warm light. Highly sophisticated composition with airy negative space at top, perfume flacons in lower middle two thirds. Unbranded illustrative concept imagery, honest glass reflections and imperfections, amber oil catching natural window sunlight, soft incense mist barely visible. A luxury magazine still-life photographed on a medium format camera, palpable wood grain and brushed metal, warm ivory #f8f7f3 and dark green #163b31. No invented logo or marks, absolutely no writing on bottles, no text, no watermark, no collage. It must look like real photography not a 3D mockup.

### category-fashion

Use case: photorealistic-natural. Asset type: portrait editorial image for a luxury Arabian clothing collection, no branded product depiction. Generate a single portrait 2:3 luxury fashion photograph. A dignified adult Arab woman wearing a flowing rich deep forest green abaya and matching draped hijab, seen from the back and three-quarter side, walking slowly through a pale ivory limestone Arabian colonnade. Full graceful flowing silhouette, natural cloth weight and subtle embroidered cuff detail, one hand relaxed at side, elegant contemporary modest dress, face not prominently visible. Strong compositional light and shadow with a beautifully carved arch and palm shadow, sumptuous realistic crepe fabric, muted bronze jewelry accent if visible. The woman and garment occupy lower central area, space above. Premium Middle Eastern fashion editorial, warm sun, cinematic but natural tones, realistic anatomy. Palette forest #163b31, ivory #f8f7f3, warm sandstone. No brand marks, no words, no logos, no watermark, no tourist costumes, no excessive embellishment, no artificial mannequin.

### category-jewellery

Use case: photorealistic-natural. Asset type: portrait jewellery collection editorial concept photograph. Generate one single portrait 2:3 macro still-life editorial photograph for a premium Arabian jewellery store. A beautifully crafted pair of unbranded antique-inspired gold filigree drop earrings and a refined oval green gemstone ring arranged on a fold of deep forest emerald velvet over warm pale limestone. Focus on believable fine gold metal texture, exquisitely delicate filigree workmanship, tiny realistic imperfections, a deep green gemstone catching sunlight; no outrageous impossible gem cuts, not cartoon. Sculptural side lighting, luminous highlights, rich shadows. Close luxury magazine macro photography with shallow depth of field and room at top, precious but restrained, modern Arabian heritage. Gold tone and gemstone are purely visual concepts and should carry no purity certification or text. Palette dark #163b31, warm #f8f7f3, muted gold. No writing, no logos, no hands, no watermark, no collage, no glossy 3D rendering.

### category-gifting

Use case: photorealistic-natural. Asset type: portrait Arabian luxury gifting collection editorial image. Generate a single portrait 2:3 high-end still-life photograph. Two exquisitely wrapped UNBRANDED rigid gift boxes, one ivory rectangular box and one smaller deep forest green box, tied in tactile wide emerald silk ribbon, alongside an elegant loose strand of dark green prayer beads with a simple bronze tassel. On an ivory plaster table before an architectural niche with warm low-angle sunlight and date palm shadows. A tiny shallow brass dish holds a few oud chips nearby. Gift wrapping looks handmade and luxurious, visible paper grain, silk weave, soft creases, attractive restrained shapes. Editorial natural photography, photorealistic textures and subtle film grain, warm ivory #f8f7f3, forest #163b31, muted bronze. Balanced portrait composition, space at upper third. No actual brand logo, no fake product certification, no words, no text, no watermark, no collage, no digital render appearance.
