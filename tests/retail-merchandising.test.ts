import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import {
  retailSearchQuery,
  retailShelfProducts,
  retailSuggestions,
} from "../src/lib/retail-merchandising";

test("retail shelves exclude private samples, duplicates and other departments", () => {
  const original = products[0];
  const real = { ...original, id: "real", sample: false };
  const enquiry = { ...original, id: "enquiry", enquiryListing: true };
  const privateSample = { ...original, id: "private", sample: true };
  const other: Product = {
    ...real,
    id: "other",
    category: original.category === "oud" ? "gifts" : "oud",
  };
  assert.deepEqual(
    retailShelfProducts(
      [real, enquiry, enquiry, privateSample, other],
      original.category,
      new Set(["real"]),
    ).map((product) => product.id),
    ["enquiry"],
  );
});

test("search suggestions use bounded native catalogue queries", () => {
  assert.equal(retailSearchQuery(""), undefined);
  assert.equal(retailSearchQuery("a"), undefined);
  assert.equal(retailSearchQuery(" oud "), '"oud"');
  assert.ok(!retailSearchQuery("brand:fake")?.includes("brand:"));
  assert.ok((retailSearchQuery("x".repeat(500)) ?? "").length <= 202);
});

test("suggestions never expose private samples or full inventory records", () => {
  const product = products[0];
  const enquiry = { ...product, enquiryListing: true };
  const result = retailSuggestions([product, enquiry], "ar");
  assert.equal(result.length, 1);
  assert.equal(result[0].name, enquiry.name.ar);
  assert.equal(result[0].enquiryOnly, true);
  assert.match(result[0].path, /^\/ar\/products\//);
  assert.deepEqual(Object.keys(result[0]), ["path", "name", "enquiryOnly"]);
});
