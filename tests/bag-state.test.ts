import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import {
  applyBagAdditions,
  applyBagQuantity,
  applyPaidOrder,
  bagLimitError,
  readSavedBag,
  refreshBagDisplay,
  safeProductSlug,
  type BagItem,
} from "../src/lib/bag-state";
import { handleProductResolutionRequest } from "../src/lib/product-resolution";
import { resolveSavedProducts } from "../src/lib/client-product-resolution";

function product(index: number, sample = true): Product {
  return {
    ...products[0],
    id: "product-" + index,
    slug: "product-" + index,
    sample,
    variants: [
      {
        id: "variant-" + index,
        label: { en: "12 ml", ar: "12 مل" },
        price: 100,
        available: !sample,
        ...(sample
          ? {}
          : {
              commerceVariantId:
                "10000000-0000-4000-8000-" +
                String(index + 1).padStart(12, "0"),
            }),
      },
    ],
  };
}
function item(index: number, quantity = 1, sample = true): BagItem {
  const p = product(index, sample);
  return {
    key: p.id + ":" + p.variants[0].id,
    productId: p.id,
    slug: p.slug,
    name: p.name,
    brand: p.brand,
    image: p.image,
    variantId: p.variants[0].id,
    variantLabel: p.variants[0].label,
    commerceVariantId: p.variants[0].commerceVariantId,
    price: 100,
    quantity,
    sample,
  };
}

test("gift additions are atomic when one component exceeds the remaining variant limit", () => {
  const current = [item(1, 9)];
  const result = applyBagAdditions(current, [
    { product: product(2), variantId: "variant-2", quantity: 1 },
    { product: product(1), variantId: "variant-1", quantity: 2 },
    { product: product(3), variantId: "variant-3", quantity: 1 },
  ]);
  assert.deepEqual(result, { ok: false, error: "variant_limit" });
  assert.deepEqual(
    current.map((value) => [value.productId, value.quantity]),
    [["product-1", 9]],
  );
  const valid = applyBagAdditions(current, [
    { product: product(2), variantId: "variant-2" },
    { product: product(3), variantId: "variant-3" },
  ]);
  assert.equal(valid.ok, true);
  if (valid.ok)
    assert.deepEqual(
      valid.items.map((value) => value.productId),
      ["product-1", "product-2", "product-3"],
    );
});

test("all UI bag limits align with checkout, including duplicate merchandise identifiers", () => {
  assert.deepEqual(
    applyBagAdditions(
      Array.from({ length: 25 }, (_, i) => item(i)),
      [{ product: product(26), variantId: "variant-26" }],
    ),
    { ok: false, error: "line_limit" },
  );
  assert.deepEqual(
    applyBagAdditions(
      Array.from({ length: 5 }, (_, i) => item(i, 10)),
      [{ product: product(6), variantId: "variant-6" }],
    ),
    { ok: false, error: "total_limit" },
  );
  assert.deepEqual(
    applyBagAdditions(
      [item(1, 10)],
      [{ product: product(1), variantId: "variant-1" }],
    ),
    { ok: false, error: "variant_limit" },
  );
  const duplicate = {
    ...item(2, 6, false),
    commerceVariantId: item(1, 6, false).commerceVariantId,
  };
  assert.equal(bagLimitError([item(1, 6, false), duplicate]), "variant_limit");
});

test("invalid or unavailable gift components leave the existing bag intact", () => {
  const unavailable = product(3, false);
  unavailable.variants[0].available = false;
  assert.deepEqual(
    applyBagAdditions(
      [item(1)],
      [
        { product: product(2), variantId: "variant-2" },
        { product: unavailable, variantId: "variant-3" },
      ],
    ),
    { ok: false, error: "unavailable" },
  );
  assert.deepEqual(
    applyBagAdditions(
      [],
      [{ product: product(1), variantId: "variant-1", quantity: 1.5 }],
    ),
    { ok: false, error: "invalid_quantity" },
  );
});

test("legacy oversized quantities remain visible and can be deliberately reduced", () => {
  const restored = readSavedBag({ items: [item(1, 20)], saved: ["product-1"] });
  assert.equal(restored.items[0].quantity, 20);
  assert.deepEqual(restored.savedEntries, [{ id: "product-1" }]);
  assert.equal(bagLimitError(restored.items), "variant_limit");
  const decreased = applyBagQuantity(restored.items, restored.items[0].key, 19);
  assert.equal(decreased.ok, true);
  if (decreased.ok) assert.equal(decreased.items[0].quantity, 19);
  assert.deepEqual(
    applyBagQuantity(restored.items, restored.items[0].key, 21),
    { ok: false, error: "variant_limit" },
  );
});

test("adding a previously unavailable option refreshes its price and stock display", () => {
  const old = { ...item(1, 2, false), price: 100, available: false };
  const fresh = product(1, false);
  fresh.variants[0].price = 125;
  const result = applyBagAdditions(
    [old],
    [{ product: fresh, variantId: fresh.variants[0].id }],
  );
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.items[0].quantity, 3);
    assert.equal(result.items[0].price, 125);
    assert.equal(result.items[0].available, true);
  }
  assert.equal(old.available, false);
});

test("saved handles survive persistence and untrusted image hosts cannot reach the image optimizer", () => {
  const restored = readSavedBag({
    items: [{ ...item(1), image: "https://attacker.example/track" }],
    savedEntries: [{ id: "product-77", slug: "piece-beyond-first-page" }],
  });
  assert.equal(restored.items[0].image, "/images/architecture.webp");
  assert.equal(restored.savedEntries[0].slug, "piece-beyond-first-page");
  assert.equal(safeProductSlug("عطر-سحر"), true);
  assert.equal(safeProductSlug("../admin"), false);
  assert.equal(safeProductSlug("https://attacker.example"), false);
});

test("locale refresh preserves the other translation and quantity while updating availability", () => {
  const old = {
    ...item(1, 3, false),
    name: { en: "Old English", ar: "الاسم العربي" },
  };
  const fresh = product(1, false);
  fresh.name = { en: "New English", ar: "New English" };
  fresh.variants[0].price = 125;
  fresh.variants[0].available = false;
  const result = refreshBagDisplay(
    [old, item(2, 1, false), item(3)],
    [fresh],
    "en",
  );
  assert.deepEqual(result[0].name, { en: "New English", ar: "الاسم العربي" });
  assert.equal(result[0].quantity, 3);
  assert.equal(result[0].price, 125);
  assert.equal(result[0].available, false);
  assert.equal(result[1].available, false);
  assert.equal(result[2].sample, true);
});

test("direct product resolution is bounded, deduplicated, localized and never scans a catalog", async () => {
  const calls: Array<[string, string]> = [];
  const response = await handleProductResolutionRequest(
    new Request(
      "https://example.test/api/commerce/resolve-products?locale=ar&handle=product-77&handle=product-77&handle=missing",
    ),
    async (slug, locale) => {
      calls.push([slug, locale]);
      return slug === "missing" ? null : product(77);
    },
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, [
    ["product-77", "ar"],
    ["missing", "ar"],
  ]);
  const body = await response.json();
  assert.equal(body.products[0].slug, "product-77");
  assert.deepEqual(body.missingHandles, ["missing"]);
  assert.match(response.headers.get("cache-control")!, /no-store/);
});

test("malformed or oversized product-resolution requests make no provider calls", async () => {
  let calls = 0;
  for (const query of [
    "locale=fr&handle=product-1",
    "locale=en&handle=..%2Fadmin",
    "locale=en&handle=product-1&url=https://attacker.example",
    "locale=en&" +
      Array.from({ length: 9 }, (_, i) => "handle=product-" + i).join("&"),
  ]) {
    const response = await handleProductResolutionRequest(
      new Request(
        "https://example.test/api/commerce/resolve-products?" + query,
      ),
      async () => {
        calls++;
        return product(1);
      },
    );
    assert.equal(response.status, 400);
  }
  assert.equal(calls, 0);
});

test("product-resolution failures do not leak provider details or masquerade as deleted products", async () => {
  const response = await handleProductResolutionRequest(
    new Request(
      "https://example.test/api/commerce/resolve-products?handle=product-1",
    ),
    async () => {
      throw new Error("secret-provider-token");
    },
  );
  assert.equal(response.status, 502);
  const body = await response.text();
  assert.equal(body.includes("secret-provider-token"), false);
  assert.equal(body.includes("missingHandles"), false);
});

test("client resolves saved handles beyond the first page in batches of at most eight", async (t) => {
  const calls: URL[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const url = new URL(String(input), "https://example.test");
    calls.push(url);
    const handles = url.searchParams.getAll("handle");
    return Response.json({
      products: handles.map((handle) => product(Number(handle.split("-")[1]))),
      missingHandles: [],
    });
  });
  const resolved = await resolveSavedProducts(
    Array.from({ length: 9 }, (_, i) => "product-" + (i + 60)),
    "ar",
  );
  assert.equal(resolved.length, 9);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].searchParams.getAll("handle").length, 8);
  assert.equal(calls[1].searchParams.getAll("handle").length, 1);
  assert.equal(
    calls.every((url) => url.searchParams.get("locale") === "ar"),
    true,
  );
  assert.equal(
    calls.every((url) => url.pathname === "/api/commerce/resolve-products"),
    true,
  );
});

test("native paid-order cleanup removes only purchased quantities and preserves other products", () => {
  const existing = [item(1, 5, false), item(2, 2, false), item(3, 1, false)];
  const next = applyPaidOrder(existing, [
    { variantId: existing[0].commerceVariantId!, quantity: 2 },
    { variantId: existing[1].commerceVariantId!, quantity: 2 },
  ]);
  assert.deepEqual(
    next.map((line) => [line.productId, line.quantity]),
    [
      ["product-1", 3],
      ["product-3", 1],
    ],
  );
  assert.equal(existing[0].quantity, 5);
});
test("native saved bag permits new brands and safe media but invalid variant IDs are rejected", () => {
  const live = {
    ...item(2, 1, false),
    brand: "new-arabian-house",
    brandName: { en: "New House", ar: "دار جديدة" },
    image: "https://sample.public.blob.vercel-storage.com/product.webp",
  };
  assert.equal(
    readSavedBag({ items: [live] }).items[0].brand,
    "new-arabian-house",
  );
  assert.equal(
    readSavedBag({ items: [{ ...live, commerceVariantId: "invalid-id" }] })
      .items.length,
    0,
  );
  assert.equal(
    readSavedBag({ items: [{ ...live, image: "/images/../../private.jpg" }] })
      .items[0].image,
    "/images/architecture.webp",
  );
});
test("partial client resolution responses cannot silently delete saved products", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ products: [], missingHandles: [] }),
  );
  await assert.rejects(
    resolveSavedProducts(["product-1"], "en"),
    /Incomplete catalog response/,
  );
});
