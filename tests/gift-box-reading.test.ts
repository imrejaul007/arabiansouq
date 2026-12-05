import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  giftBoxReadings,
  getGiftBoxReading,
} from "../src/lib/content/gift-box-reading";
import { getGiftGuide } from "../src/lib/gift-guides";
import { products, type Product } from "../src/lib/catalog";
import type { GiftingAttributes } from "../src/lib/gifting";

const manifest: { slug: string; gifting: GiftingAttributes; sku: string }[] =
  JSON.parse(
    readFileSync(
      new URL("../data/ramadan-gifts-20-concepts.json", import.meta.url),
      "utf8",
    ),
  );
function publicPreview(reference: (typeof manifest)[number]): Product {
  return {
    ...products[0],
    slug: reference.slug,
    category: "gifts",
    sample: true,
    gifting: reference.gifting,
    variants: [{ ...products[0].variants[0], sku: reference.sku }],
  };
}
test("all twenty public gift-box designs have distinct bilingual editorial notes and live guide routes", () => {
  assert.equal(manifest.length, 20);
  assert.deepEqual(
    giftBoxReadings.map((r) => r.slug).sort(),
    manifest.map((m) => m.slug).sort(),
  );
  for (const locale of ["en", "ar"] as const) {
    const questions = giftBoxReadings.map(
      (reading) => reading.exampleQuestion[locale],
    );
    assert.equal(new Set(questions).size, manifest.length);
    assert.ok(
      questions.every((question) =>
        locale === "ar"
          ? /[ء-ي].*؟$/u.test(question)
          : /[a-z].*\?$/i.test(question),
      ),
    );
    const paragraphs = giftBoxReadings.flatMap((r) => [
      r.forWhom[locale],
      r.beforeChoosing[locale],
    ]);
    assert.equal(new Set(paragraphs).size, 40);
    assert.ok(
      paragraphs.every(
        (p) =>
          p.includes(" ") &&
          (locale === "en" ? /[a-z]/i : /\p{Script=Arabic}/u).test(p),
      ),
    );
  }
  for (const reference of manifest) {
    const notes = getGiftBoxReading(publicPreview(reference));
    assert.ok(notes);
    assert.ok(notes.guideSlugs.length >= 1 && notes.guideSlugs.length <= 3);
    for (const slug of notes.guideSlugs) assert.ok(getGiftGuide(slug), slug);
  }
});
test("genuine merchandise, unrelated samples, other campaigns and draft identities have no reading notes", () => {
  const preview = publicPreview(manifest[0]);
  for (const product of [
    { ...preview, sample: false },
    { ...preview, category: "fragrance" as const },
    { ...preview, slug: "concept-ramadan-four-dehn-al-oud-discovery" },
    { ...preview, slug: "ramadan-other-gift-set" },
    { ...preview, gifting: undefined },
    { ...preview, gifting: { ...manifest[0].gifting, occasions: [] } },
    { ...preview, variants: [] },
    {
      ...preview,
      variants: [{ ...preview.variants[0], sku: manifest[1].sku }],
    },
    {
      ...preview,
      variants: [{ ...preview.variants[0], sku: "RETAIL-RAMADAN-01" }],
    },
  ])
    assert.equal(getGiftBoxReading(product), undefined);
});
