import assert from "node:assert/strict";
import test from "node:test";
import { products, type Product } from "../src/lib/catalog";
import { browseOptions } from "../src/lib/browse";
import {
  readBrowsePage,
  readPublicBrowsePage,
} from "../src/lib/catalogue-page";
import { createStoreCatalog } from "../src/lib/store-catalog";
import { CommerceError } from "../src/lib/commerce/errors";

const demo: Product = {
  ...products[0],
  id: "test-demo",
  slug: "test-demo",
  sample: true,
  name: { en: "A test demonstration", ar: "نموذج تجريبي" },
  variants: [
    {
      id: "demo-option",
      label: { en: "Preview", ar: "معاينة" },
      price: 100,
      available: false,
    },
  ],
};
const real: Product = {
  ...demo,
  id: "test-real",
  slug: "test-real",
  sample: false,
  name: { en: "B test merchant product", ar: "منتج تاجر للاختبار" },
  variants: [
    {
      id: "real-option",
      label: { en: "Option", ar: "خيار" },
      price: 200,
      available: true,
    },
  ],
};
const catalogue = () =>
  createStoreCatalog(
    {
      query: async () => {
        throw Error("Fixture must not query a database");
      },
    },
    () => false,
    [demo, real],
  );

test("public browsing shows explicit demos during preview and hides them when commercial readiness passes", async () => {
  const store = catalogue();
  const preview = await readPublicBrowsePage("en", browseOptions({}), {
    indexable: async () => false,
    readPage: store.getCatalogPage,
  });
  assert.deepEqual(
    preview.result.products.map((product) => product.id),
    [demo.id, real.id],
  );
  assert.ok(
    preview.result.products
      .find((product) => product.sample)!
      .variants.every((variant) => !variant.available),
  );
  const launched = await readPublicBrowsePage("en", browseOptions({}), {
    indexable: async () => true,
    readPage: store.getCatalogPage,
  });
  assert.deepEqual(
    launched.result.products.map((product) => product.id),
    [real.id],
  );
  assert.deepEqual(
    (await store.getCatalogPage({ locale: "en" })).products.map(
      (product) => product.id,
    ),
    [real.id],
    "ordinary catalogue callers do not opt into samples",
  );
  assert.equal(demo.sample, true);
  assert.equal(
    demo.variants[0].available,
    false,
    "preview inclusion never changes sample stock",
  );
});

test("a preview cursor safely restarts after the store launches without carrying samples into the real catalogue", async () => {
  const store = catalogue();
  const first = await store.getCatalogPage({
    locale: "en",
    first: 1,
    includeSamples: true,
  });
  assert.ok(first.pageInfo.hasNextPage && first.pageInfo.endCursor);
  const launched = await readPublicBrowsePage(
    "en",
    browseOptions({ after: first.pageInfo.endCursor }),
    { indexable: async () => true, readPage: store.getCatalogPage },
  );
  assert.equal(launched.resetCursor, true);
  assert.equal(launched.options.after, undefined);
  assert.deepEqual(
    launched.result.products.map((product) => product.id),
    [real.id],
  );
});

test("readiness failures never reopen previews, and injected pure browse reads do not consult publication state", async () => {
  let catalogueCalls = 0;
  await assert.rejects(
    readPublicBrowsePage("en", browseOptions({}), {
      indexable: async () => {
        throw new CommerceError("PROVIDER_UNAVAILABLE");
      },
      readPage: async () => {
        catalogueCalls++;
        return {
          products: [],
          pageInfo: { hasNextPage: false, endCursor: null },
        };
      },
    }),
    (error: unknown) =>
      error instanceof CommerceError && error.code === "PROVIDER_UNAVAILABLE",
  );
  assert.equal(catalogueCalls, 0);
  await readBrowsePage("en", browseOptions({}), async (request) => {
    assert.equal(request.includeSamples, undefined);
    return { products: [], pageInfo: { hasNextPage: false, endCursor: null } };
  });
});
