import { isProductImageUrl } from "./media";
// Exact copies, keyed by the immutable upload URL. Never substitute a different batch,
// angle or variant when the merchant changes a photograph.
const originals = new Map<string, string>([
  [
    "https://knzhju6nfivzifwj.public.blob.vercel-storage.com/products/1eb8c3bb-f57c-42a1-a453-13ec48d51764-NUfiKStT7gq9QOrn5IJWqv4Gl3BuXN.webp",
    "/images/products/zura-yaumi.webp",
  ],
  [
    "https://knzhju6nfivzifwj.public.blob.vercel-storage.com/products/dc2b5259-7e46-446d-b445-f1340a72501b-lCoPw7iVKQdFFiUxdz8bD8aTd1oGwh.webp",
    "/images/products/seyufi-salla-naqwah.webp",
  ],
]);
export function photoSources(src: string) {
  if (!isProductImageUrl(src)) return [];
  const local = originals.get(src);
  return local ? [src, local] : [src];
}

export const illustratedPreviews = new Set([
  "demo-al-mutalib-dehen-oud-combodi-pursat",
  "demo-al-mutalib-dehnal-oud-hindi-seyufi",
  "demo2-dehen-oud-trat-elite",
  "demo2-dehn-oud-tarat-gaddim",
  "demo2-hindi-gadim",
  "demo2-hindi-khaas-al-khaas",
  "demo2-oud-vietnam-malaki",
  "demo2-trat-dugga-malaki",
  "demo2-visa-muri",
  "demo2-zura-malaki-imphal",
  "demo-al-mutalib-majlis-bakhoor",
  "demo-al-mutalib-soft-musk-attar",
  "demo-al-rida-everyday-open-abaya",
  "demo-al-rida-gathering-jalabiya",
  "demo-10-stone-geometric-pendant-necklace",
  "demo-10-stone-minimal-bracelet",
  "demo-arabian-souq-everyday-tasbih",
  "demo-arabian-souq-ramadan-hospitality-gift-box",
  "demo2-al-rida-emirati-kandura",
  "demo2-al-rida-festive-embroidered-kaftan",
  "demo2-10-stone-crescent-earrings",
  "demo2-10-stone-adjustable-statement-ring",
  "demo2-arabian-souq-oud-burner-hospitality-set",
  "demo2-arabian-souq-prayer-mat-tasbih-set",
  "demo2-arabian-souq-eid-jewellery-attar-set",
  "demo2-arabian-souq-corporate-ramadan-box",
]);

// Only replace a legacy category placeholder on the named demonstration record.
export function catalogueImage(
  slug: string,
  sample: boolean,
  original: string,
) {
  return sample &&
    illustratedPreviews.has(slug) &&
    /^\/images\/(fashion|fragrance|gifting|jewellery|oud)\.webp$/.test(original)
    ? "/images/previews/" + slug + ".webp"
    : original;
}
