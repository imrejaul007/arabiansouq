import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/lib/catalog";
import {
  selectedProductVariant,
  productCardPrice,
} from "../src/lib/product-presentation";
test("card and default agree for unordered, unavailable and restocked packs", () => {
  const variants = [2500, 900, 200, 1500].map((price) => ({
    ...products[0].variants[0],
    id: String(price),
    price,
    available: false,
  }));
  const item = { ...products[0], sample: false, variants };
  assert.equal(selectedProductVariant(item)?.price, 200);
  assert.equal(selectedProductVariant(item, "2500")?.price, 2500);
  variants[0].available = true;
  variants[1].available = true;
  assert.equal(selectedProductVariant(item)?.price, 900);
  assert.equal(
    selectedProductVariant(item)?.price,
    productCardPrice(item).price,
  );
  assert.equal(selectedProductVariant(item, "200")?.price, 200);
  assert.equal(selectedProductVariant({ ...item, variants: [] }), undefined);
});
