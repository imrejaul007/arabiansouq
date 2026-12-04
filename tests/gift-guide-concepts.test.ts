import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { products, type Product, type Localized } from "../src/lib/catalog";
import { getGiftGuideConcepts } from "../src/lib/gift-guide-concepts";
import { giftGuides } from "../src/lib/gift-guides";

// Existing public campaign fixtures, distinct from the private planning batch.
const manifest: { slug: string; name: Localized; image: string }[] = JSON.parse(
  readFileSync(
    new URL("../data/ramadan-gifts-20-concepts.json", import.meta.url),
    "utf8",
  ),
);
const illustrations: Product[] = manifest.map(({ slug, name, image }) => ({
  ...products[0],
  slug,
  name,
  image,
  sample: true,
}));

test("editorial pairings resolve to bounded, localized public illustrated previews", async () => {
  for (const guide of giftGuides) {
    let calls = 0;
    const read = async (locale: "en" | "ar") => {
      assert.equal(locale, "ar");
      calls++;
      return illustrations;
    };
    const matches = await getGiftGuideConcepts(guide, "ar", read);
    assert.ok(calls <= 1);
    if (calls)
      assert.ok(matches.length > 0, `Missing preview for ${guide.slug}`);
    assert.ok(matches.length <= 2);
    assert.equal(new Set(matches.map((p) => p.href)).size, matches.length);
    for (const card of matches) {
      assert.match(card.reason, /\p{Script=Arabic}/u);
      assert.match(card.name, /\p{Script=Arabic}/u);
      assert.match(card.href, /^\/ar\/products\/ramadan-[a-z0-9-]+$/);
      assert.deepEqual(Object.keys(card).sort(), [
        "href",
        "image",
        "name",
        "reason",
      ]);
    }
  }
  const sister = await getGiftGuideConcepts(
    { slug: "for-sister" },
    "en",
    async () => illustrations,
  );
  assert.equal(sister.length, 2);
  assert.match(sister[0].reason, /graduation/);
  assert.match(sister[0].href, /jewellery-and-attar-gift-set$/);
});

test("intents with unverified budget, size or scent constraints do not request any previews", async () => {
  for (const guide of [
    { slug: "under-250-aed" },
    { slug: "without-knowing-their-size" },
    { slug: "for-someone-who-doesnt-wear-perfume" },
    { slug: "for-sister", belowAed: 100 },
    { slug: "for-sister", sizeUnknown: true },
    { slug: "absent-guide" },
  ]) {
    let fetched = false;
    assert.deepEqual(
      await getGiftGuideConcepts(guide, "ar", async () => {
        fetched = true;
        return [];
      }),
      [],
    );
    assert.equal(fetched, false);
  }
});

test("unpublished, converted-to-merchandise and unillustrated concepts drop out individually", async () => {
  const pair = illustrations.find(
    (p) => p.slug === "ramadan-jewellery-and-attar-gift-set",
  )!;
  const other = illustrations.find(
    (p) => p.slug === "ramadan-abaya-and-attar-gift-set",
  )!;
  const read = (rows: Product[]) =>
    getGiftGuideConcepts({ slug: "for-sister" }, "en", async () => rows);
  assert.equal((await read([other, { ...pair, sample: false }])).length, 1);
  assert.equal(
    (await read([other, { ...pair, image: "/images/gifting.webp" }])).length,
    1,
  );
  assert.deepEqual(await read([]), []);
  assert.deepEqual(
    await getGiftGuideConcepts({ slug: "for-sister" }, "en", async () => {
      throw new Error("database offline");
    }),
    [],
  );
});
