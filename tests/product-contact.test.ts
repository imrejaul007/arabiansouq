import test from "node:test";
import assert from "node:assert/strict";
import { products, type Product } from "../src/lib/catalog";
import { productChat } from "../src/lib/product-contact";
import {
  enquirySourceSlug,
  publicProductSlug,
  productVariantPath,
} from "../src/lib/product-presentation";
import {
  hasPublicProductDetails,
  itemPage,
  productSummary,
  productAnswers,
} from "../src/lib/product-discovery";
import { buildStoreSitemap } from "../src/lib/sitemap-data";

const base = "https://www.arabiansouq.online";
const phone = "971503764345";
const product: Product = {
  ...products[0],
  sample: true,
  enquiryListing: true,
  slug: "demo-oud",
  image: "/images/previews/oud.webp",
  gallery: [],
  name: { en: "Oud & Rose", ar: "عود وورد" },
  variants: [
    {
      id: "first",
      label: { en: "Small", ar: "صغير" },
      price: 10,
      available: false,
    },
    {
      id: "second",
      price: 123.5,
      label: { en: "Large", ar: "كبير" },
      sku: "PRIVATE-123",
      available: false,
    },
  ],
};

test("product chats carry the selected option, quantity, price and clean language link without exposing planning codes", () => {
  for (const l of ["en", "ar"] as const) {
    const url = new URL(productChat(phone, base, l, product, "second", 3)!);
    assert.equal(url.origin + url.pathname, "https://wa.me/" + phone);
    const message = url.searchParams.get("text")!;
    assert.ok(
      message.includes(product.name[l] + " · " + product.variants[1].label[l]),
    );
    assert.ok(message.includes("AED 123.50"));
    assert.ok(message.includes(" · 3\n"));
    assert.ok(
      message.endsWith(base + "/" + l + "/products/design-oud?variant=second"),
    );
    assert.doesNotMatch(message, /PRIVATE-123|demo-|Small/);
    assert.ok(
      productChat(
        phone,
        base,
        l,
        { ...product, sample: false, enquiryListing: false },
        "second",
      )!.includes("PRIVATE-123"),
    );
  }
  for (const bad of [undefined, "123", "12345?text=bad", "+123456789"])
    assert.equal(productChat(bad, base, "en", product, "second"), undefined);
  assert.equal(productChat(phone, base, "en", product, "missing"), undefined);
  assert.equal(
    productChat(
      phone,
      base,
      "en",
      { ...product, enquiryListing: false },
      "first",
    ),
    undefined,
  );
});

test("released designs are bilingual catalogue pages with answer text matching schema and no offers", async () => {
  assert.equal(hasPublicProductDetails(product), true);
  assert.equal(
    hasPublicProductDetails({ ...product, enquiryListing: false }),
    false,
  );
  assert.equal(
    hasPublicProductDetails({
      ...product,
      description: { en: "Test", ar: "" },
    }),
    false,
  );
  for (const slug of ["demo-oud", "demo2-oud", "concept-set", "zura-yaumi"])
    assert.equal(
      enquirySourceSlug(publicProductSlug({ ...product, slug })),
      slug,
    );
  for (const l of ["en", "ar"] as const) {
    const answers = productAnswers(product, l, false, true);
    const summary = productSummary(product, l);
    assert.ok(summary.description.includes(product.name[l]));
    const schema = itemPage(
      product,
      l,
      base,
      base + "/" + l + "/products/design-oud",
      answers,
    );
    assert.deepEqual(
      schema.hasPart.map((a) => a.acceptedAnswer.text),
      answers.map((a) => a.answer),
    );
    assert.ok(
      JSON.stringify(schema).includes(productVariantPath(product, "second", l)),
    );
    assert.doesNotMatch(JSON.stringify(schema), /PRIVATE-|InStock|Offer|demo-/);
  }
  const entries = await buildStoreSitemap({
    base,
    enabled: true,
    staticPaths: [],
    readPage: async () => ({
      products: [
        { ...product, slug: publicProductSlug(product) },
        { ...product, id: "other", enquiryListing: false },
      ],
      pageInfo: { hasNextPage: false, endCursor: null },
    }),
  });
  assert.deepEqual(
    entries.map((e) => e.url),
    [base + "/ar/products/design-oud", base + "/en/products/design-oud"],
  );
  assert.ok(entries.every((e) => !e.images));
});

import { customerProductNotes } from "../src/lib/product-presentation";
test("order requests retain product cautions without displaying imported setup instructions", () => {
  const caution = {
    en: "Purity and ingredients are unverified.",
    ar: "النقاء والمكونات غير مؤكدين.",
  };
  const notes = [
    { en: "Catalogue sample. Not available to order.", ar: "مثال" },
    caution,
    {
      en: "The source listing may include other vendors. Brand grouping is for shop layout only.",
      ar: "مثال",
    },
  ];
  const shown = customerProductNotes({ ...product, notes });
  assert.equal(shown.length, 2);
  assert.deepEqual(shown[0], caution);
  assert.match(shown[1].en, /Supplier and brand/);
  assert.match(shown[1].ar, /العلامة التجارية/);
  assert.deepEqual(
    customerProductNotes({ ...product, notes, sample: false }),
    notes,
  );
  assert.deepEqual(
    customerProductNotes({ ...product, notes, enquiryListing: false }),
    notes,
  );
});
