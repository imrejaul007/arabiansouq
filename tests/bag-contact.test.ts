import test from "node:test";
import assert from "node:assert/strict";
import { bagContact } from "../src/lib/bag-contact";
import type { BagItem } from "../src/lib/bag-state";
const item: BagItem = {
  key: "abc",
  productId: "one",
  slug: "one",
  brand: "brand",
  image: "/one.jpg",
  name: { en: "Rose & Oud", ar: "ورد وعود" },
  variantId: "v1",
  variantLabel: { en: "50 ml", ar: "٥٠ مل" },
  quantity: 2,
  sample: false,
  price: 100,
};
test("bag handoff keeps both variants and quantities with no checkout details", () => {
  for (const locale of ["en", "ar"] as const) {
    const draft = bagContact(
      [
        item,
        { ...item, quantity: 3, variantLabel: { en: "30 ml", ar: "٣٠ مل" } },
      ],
      locale,
      "AE",
    )!;
    const url = new URL(draft.url);
    assert.equal(url.origin + url.pathname, "https://wa.me/971503764345");
    assert.equal(url.searchParams.get("text"), draft.message);
    assert.ok(draft.message.includes("2 × " + item.name[locale]));
    assert.ok(draft.message.includes("3 × " + item.name[locale]));
    assert.match(draft.message, /AE/);
    assert.doesNotMatch(draft.message, /100|abc/);
  }
});
test("no empty, sample or invalid order and no silent long-list truncation", () => {
  for (const lines of [
    [],
    [{ ...item, sample: true }],
    [{ ...item, quantity: 0 }],
  ])
    assert.equal(bagContact(lines, "en"), undefined);
  const long = bagContact(
    Array(25).fill({ ...item, name: { ar: "عطر".repeat(15), en: "Perfume" } }),
    "ar",
  )!;
  assert.equal(long.copy, true);
  assert.equal(long.url, "https://wa.me/971503764345");
  assert.equal(long.message.split(" × ").length, 26);
});
