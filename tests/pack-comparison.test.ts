import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import { comparablePacks } from "../src/lib/pack-comparison";
import { productStructuredData } from "../src/lib/product-seo";
const item: Product = {
  ...products[0],
  category: "oud",
  sample: false,
  variants: [60, 12].map((n) => ({
    id: String(n),
    sku: "W" + n,
    label: { en: n + " g", ar: n + " غ" },
    price: n * 15,
    available: n === 12,
    attributes: { weightG: n },
  })),
};
test("verified weight packs stay comparable when sold out and identify their exact structured offers", () => {
  assert.deepEqual(
    comparablePacks(item).map((x) => [
      x.amount,
      x.unit,
      x.rate,
      x.variant.available,
    ]),
    [
      [12, "g", 15, true],
      [60, "g", 15, false],
    ],
  );
  const group = productStructuredData(
    item,
    "ar",
    "https://www.arabiansouq.online",
  )!;
  assert.equal(group["@type"], "ProductGroup");
  assert.deepEqual(
    group.hasVariant.map((x) => x.size),
    ["60 g", "12 g"],
  );
  assert.match(group.hasVariant[0].offers.url, /variant=60$/);
  assert.match(group.brand["@id"], /brands\/al-mutalib#brand$/);
});
test("do not infer amounts from titles, compare mixed units or assign unit prices to bundles", () => {
  for (const attributes of [
    {},
    { weightG: 0 },
    { volumeMl: 12 },
    { weightG: 60 },
    { weightG: 12, volumeMl: 12 },
  ]) {
    assert.deepEqual(
      comparablePacks({
        ...item,
        variants: [item.variants[0], { ...item.variants[1], attributes }],
      }),
      [],
    );
  }
  assert.deepEqual(comparablePacks({ ...item, sample: true }), []);
  assert.deepEqual(comparablePacks({ ...item, category: "gifts" }), []);
  assert.deepEqual(
    comparablePacks({
      ...item,
      variants: item.variants.map((v) => ({
        ...v,
        inventoryMode: "components",
      })),
    }),
    [],
  );
});
