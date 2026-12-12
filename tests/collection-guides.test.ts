import test from "node:test";
import assert from "node:assert/strict";
import {
  collectionGuides,
  guidePath,
  findCollectionGuide,
} from "../src/lib/collection-guides";
import { giftProductTypes } from "../src/lib/gifting";
test("each supported product type has one bilingual guide and a strict parent route", () => {
  assert.deepEqual(
    collectionGuides.map((g) => g.type).sort(),
    [...giftProductTypes].sort(),
  );
  for (const g of collectionGuides) {
    const [, root, category, slug] = guidePath(g).split("/");
    assert.equal(root, "collections");
    assert.equal(findCollectionGuide(category, slug), g);
    assert.equal(findCollectionGuide("unknown", slug), undefined);
    for (const field of [g.title, g.intro, g.question, g.answer, g.check]) {
      assert.match(field.ar, /\p{Script=Arabic}/u);
      assert.match(field.en, /[a-z]/i);
    }
  }
});
