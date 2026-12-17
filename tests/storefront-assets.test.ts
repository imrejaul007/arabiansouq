import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { categories, products } from "../src/lib/catalog";
import { productImageSources } from "../src/lib/product-presentation";
import {
  catalogueImage,
  illustratedPreviews,
  photoSources,
} from "../src/lib/product-photos";

async function image(path: string) {
  const bytes = await readFile("public" + path);
  const data = await sharp(bytes).metadata();
  assert.equal(data.format, "webp");
  assert.ok(data.width >= 400 && data.height >= 400, path);
  assert.ok(bytes.length < 300000, path);
  return createHash("sha256").update(bytes).digest("hex");
}

test("verified uploads resolve only to their exact original and never shadow a replacement SKU photo", async () => {
  const { items } = JSON.parse(
    await readFile("data/merchant-catalogue-batch-01.json", "utf8"),
  );
  const hashes: Record<string, string> = {
    "seyufi-salla-naqwah":
      "50b980d11f4a62a08f9094ef12c5d9323ec22a8d33ff584d07de65cbbf5cca5e",
    "zura-yaumi":
      "f1f0b4f4c76221a6be311e3b74b2c3bf0163b735da41d80a5981f5e142a3dd79",
  };
  for (const { payload } of items) {
    const path = "/images/products/" + payload.slug + ".webp";
    assert.deepEqual(photoSources(payload.image), [payload.image, path]);
    assert.equal(await image(path), hashes[payload.slug]);
    const changed = payload.image.replace(".webp", "-new.webp");
    assert.deepEqual(photoSources(changed), [changed]);
  }
  assert.deepEqual(photoSources("https://example.org/image.webp"), []);
});

test("editorial images remain separate from merchandise and all campaign concepts have distinct files", async () => {
  const concepts = JSON.parse(
    await readFile("data/ramadan-gifts-20-concepts.json", "utf8"),
  );
  assert.equal(concepts.length, 20);
  const paths = [
    "/images/hero.webp",
    "/images/architecture.webp",
    "/images/departments/courtyard.webp",
    ...categories.flatMap((c) => [
      c.image,
      "/images/departments/" + c.id + ".webp",
    ]),
  ];
  for (const concept of concepts) {
    assert.equal(concept.is_sample, true);
    assert.equal(concept.available_stock, 0);
    paths.push(concept.image);
  }
  assert.equal(new Set(await Promise.all(paths.map(image))).size, paths.length);
  const original = products[0];
  const preview = {
    ...original,
    sample: true,
    image: concepts[0].image,
    gallery: [],
    variants: [
      { ...original.variants[0], attributes: { image: concepts[0].image } },
    ],
  };
  assert.deepEqual(productImageSources(preview), [concepts[0].image]);
  assert.deepEqual(productImageSources({ ...preview, sample: false }), []);
});

test("preview art only replaces the old demo placeholders, never merchant uploads or real stock", async () => {
  const placeholder = "/images/fashion.webp";
  const real = "https://catalogue.public.blob.vercel-storage.com/pack.webp";
  assert.equal(illustratedPreviews.size, 26);
  const unique = new Set<string>();
  for (const slug of illustratedPreviews) {
    const path = catalogueImage(slug, true, placeholder);
    assert.equal(path, "/images/previews/" + slug + ".webp");
    const meta = await sharp("public" + path).metadata();
    assert.ok(meta.width && meta.width >= 307);
    assert.equal(meta.height, meta.width);
    unique.add(
      createHash("sha256")
        .update(await readFile("public" + path))
        .digest("hex"),
    );
    assert.equal(catalogueImage(slug, false, placeholder), placeholder);
    assert.equal(catalogueImage(slug, true, real), real);
  }
  assert.equal(unique.size, illustratedPreviews.size);
  assert.equal(catalogueImage("another", true, placeholder), placeholder);
});

import manifest from "../src/lib/supplier-photos.json";
import { supplierPhotos, photoLabel } from "../src/lib/supplier-photos";
test("public style references stay tied to their exact SKU, existing artwork, and local assets", async () => {
  const checked = new Set<string>();
  const skus = new Set<string>();
  for (const [slug, { prior, options }] of Object.entries(manifest)) {
    for (const [sku, files] of Object.entries(options)) {
      assert.ok(!skus.has(sku));
      skus.add(sku);
      const sources = supplierPhotos(slug, sku, prior);
      assert.equal(sources.length, files.length);
      assert.deepEqual(
        supplierPhotos(slug, sku, "/images/products/replaced.webp"),
        [],
      );
      assert.deepEqual(supplierPhotos(slug, "unlisted", prior), []);
      for (const src of sources) {
        if (!checked.has(src)) await image(src);
        checked.add(src);
      }
    }
  }
  assert.equal(skus.size, 58);
  assert.equal(checked.size, 20);
  const dress = manifest["demo-al-rida-everyday-open-abaya"];
  assert.notDeepEqual(
    supplierPhotos(
      "demo-al-rida-everyday-open-abaya",
      "DEMO-AR-ABAYA-BLK-L",
      dress.prior,
    ),
    supplierPhotos(
      "demo-al-rida-everyday-open-abaya",
      "DEMO-AR-ABAYA-SAND-L",
      dress.prior,
    ),
  );
  assert.equal(
    photoLabel(
      "/images/supplier/abaya-black.webp",
      { sample: true, slug: "example", category: "gifts" },
      "en",
    ),
    "Component example",
  );
});

import designs from "../src/lib/studio-images.json";
import { cataloguePhotos } from "../src/lib/supplier-photos";
test("studio previews match exact packs, disclose origin and yield to uploads", async () => {
  const paths = new Set<string>();
  let count = 0;
  for (const [slug, { prior, options }] of Object.entries(designs)) {
    for (const sku of Object.keys(options)) {
      count++;
      const [src] = cataloguePhotos(slug, sku, prior);
      assert.match(src, /^\/images\/studio\//);
      if (!paths.has(src)) await image(src);
      paths.add(src);
      const p = { slug, sample: true, category: "gifts" as const };
      assert.match(photoLabel(src, p, "en"), /AI-generated/);
      assert.match(photoLabel(src, p, "ar"), /الذكاء/);
      assert.deepEqual(
        cataloguePhotos(slug, sku, "/images/replacement.webp"),
        [],
      );
      assert.deepEqual(cataloguePhotos(slug, "unknown", prior), []);
    }
  }
  assert.equal(count, 96);
  assert.equal(paths.size, 68);
});
