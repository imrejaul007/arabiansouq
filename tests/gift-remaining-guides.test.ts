import assert from "node:assert/strict";
import test from "node:test";
import { remainingGiftGuides } from "../src/lib/content/gift-remaining-guides";
import { guideProductTypes } from "../src/lib/content/gift-guide-types";
import { getGiftGuideProducts } from "../src/lib/gift-guide-store";

test("caregiver, baptism and hospital-visit guidance do not trigger merchandise suggestions", async () => {
  for (const slug of ["for-a-caregiver", "baptism", "hospital-visit"]) {
    const guide = remainingGiftGuides.find((item) => item.slug === slug);
    assert.ok(guide);
    assert.deepEqual(guideProductTypes(guide), []);
    for (const locale of ["en", "ar"] as const) {
      let probes = 0;
      const failIfCalled = async (): Promise<never> => {
        probes++;
        throw new Error("Editorial advice requested a catalogue lookup");
      };
      const result = await getGiftGuideProducts(
        locale,
        guide,
        failIfCalled,
        failIfCalled,
      );
      assert.equal(probes, 0, slug);
      assert.deepEqual(result, { available: [], references: [] });
    }
  }
});

test("one stepparent guide covers both family relationships and only the suggested attar category", () => {
  const guide = remainingGiftGuides.find(
    (item) => item.slug === "for-a-stepparent",
  );
  assert.ok(guide);
  assert.equal(guide.group, "family");
  assert.match(guide.title.en, /stepmother/i);
  assert.match(guide.title.en, /stepfather/i);
  assert.match(guide.title.ar, /زوجة الأب/);
  assert.match(guide.title.ar, /زوج الأم/);
  assert.deepEqual(guideProductTypes(guide), ["attar"]);
});
