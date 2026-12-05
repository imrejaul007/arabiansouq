import { budgets, budgetPath } from "../src/lib/budget-pages";
import assert from "node:assert/strict";
import test from "node:test";
import {
  giftGuides,
  giftEditorialPaths,
  getGiftGuide,
} from "../src/lib/gift-guides";
import { getGiftGuideProducts } from "../src/lib/gift-guide-store";
import { products, type Localized } from "../src/lib/catalog";
import { collectionGiftCopy } from "../src/lib/content/gift-collections";
import { giftHubCopy } from "../src/lib/content/gift-hub";
import { giftProductTypes } from "../src/lib/gifting";
import type {
  CatalogPageOptions,
  StoreCatalogPage,
} from "../src/lib/store-catalog";

test("gift directory links unique, complete bilingual guides and valid related pages", () => {
  const commercialBudgets = new Set(budgets.map(([cap]) => budgetPath(cap)));
  const permanentPaths = giftGuides
    .map((guide) => "/gifts/" + guide.slug)
    .filter((path) => !commercialBudgets.has(path));
  assert.deepEqual(
    new Set(giftEditorialPaths),
    new Set(["/gifts", ...permanentPaths]),
  );
  for (const slug of ["for-sister", "for-siblings", "for-family"])
    assert.ok(getGiftGuide(slug));
  assert.equal(getGiftGuide("not-a-real-guide"), undefined);
  for (const source of [
    ...Object.values(collectionGiftCopy).map((entry) => entry.guides),
    ...giftHubCopy.situations.map((entry) => entry.links),
  ]) {
    assert.ok(
      source.every((slug) => getGiftGuide(slug)),
      "A shopping guide links to an unknown topic",
    );
  }
  for (const locale of ["en", "ar"] as const) {
    assert.equal(
      new Set(giftGuides.map((g) => g.summary[locale])).size,
      giftGuides.length,
    );
    const situations = giftGuides.flatMap((g) =>
      g.scenarios.map((s) => s.body[locale]),
    );
    assert.equal(new Set(situations).size, situations.length);
    assert.equal(
      new Set(giftGuides.map((g) => g.title[locale])).size,
      giftGuides.length,
    );
    assert.equal(
      new Set(giftGuides.map((g) => g.intro[locale])).size,
      giftGuides.length,
    );
  }
  for (const guide of giftGuides) {
    assert.match(guide.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(
      guide.choices.length >= 2 &&
        guide.questions.length >= 3 &&
        guide.scenarios.length >= 2,
    );
    assert.ok(
      guide.related.every((slug) => slug !== guide.slug && getGiftGuide(slug)),
    );
    const fields: Localized[] = [
      guide.label,
      guide.title,
      guide.intro,
      guide.summary,
    ];
    for (const scenario of guide.scenarios)
      fields.push(scenario.title, scenario.body);
    for (const choice of guide.choices) {
      if (choice.type !== undefined)
        assert.ok(giftProductTypes.includes(choice.type));
      fields.push(choice.title, choice.body);
    }
    for (const question of guide.questions) fields.push(question.q, question.a);
    for (const field of fields) {
      assert.match(field.en, /[a-z]/i);
      assert.match(field.ar, /\p{Script=Arabic}/u);
    }
  }
});

test("gift suggestions use the exact type, locale, strict budget and composite size rules", async () => {
  const requests: CatalogPageOptions[] = [];
  const empty = async (
    input: CatalogPageOptions,
  ): Promise<StoreCatalogPage> => {
    requests.push(input);
    return { products: [], pageInfo: { hasNextPage: false, endCursor: null } };
  };
  const ready = async () => true;
  await getGiftGuideProducts(
    "ar",
    getGiftGuide("under-250-aed")!,
    empty,
    ready,
  );
  assert.ok(requests.length);
  assert.ok(
    requests.every(
      (x) =>
        x.query === "price:<250" &&
        x.availableOnly &&
        !x.includeSamples &&
        x.locale === "ar",
    ),
  );
  assert.deepEqual(
    requests.map((x) => x.gifting?.productType),
    ["attar", "oud"],
  );
  requests.length = 0;
  await getGiftGuideProducts(
    "en",
    getGiftGuide("without-knowing-their-size")!,
    empty,
    ready,
  );
  assert.ok(requests.every((x) => x.gifting?.sizeKnown === false));
});

test("interest guides link from their collections and request matching merchandise", async () => {
  const cases = [
    {
      slug: "for-perfume-lovers",
      collection: "fragrance",
      type: "attar",
      sized: undefined,
    },
    {
      slug: "for-jewellery-lovers",
      collection: "jewellery",
      type: "jewellery",
      sized: false,
    },
  ] as const;
  for (const { slug, collection, type, sized } of cases) {
    const guide = getGiftGuide(slug)!;
    assert.ok(giftEditorialPaths.includes("/gifts/" + slug));
    assert.ok(collectionGiftCopy[collection].guides.includes(slug));
    assert.ok(giftGuides.some((g) => g.related.includes(slug)));
    const requests: CatalogPageOptions[] = [];
    await getGiftGuideProducts(
      "en",
      guide,
      async (query) => {
        requests.push(query);
        return {
          products: [],
          pageInfo: { hasNextPage: false, endCursor: null },
        };
      },
      async () => false,
    );
    assert.deepEqual(
      requests.map((q) => [
        q.gifting?.productType,
        q.gifting?.sizeKnown,
        q.includeSamples,
      ]),
      [[type, sized, false]],
    );
  }
});

test("before sales are ready, real public product details remain references only", async () => {
  const guide = getGiftGuide("for-family")!;
  const fixture = { ...products[0], sample: false };
  const result = await getGiftGuideProducts(
    "en",
    guide,
    async (input) => {
      assert.equal(input.availableOnly, false);
      assert.equal(input.includeSamples, false);
      return {
        products:
          input.gifting?.productType === guide.choices[0].type ? [fixture] : [],
        pageInfo: { hasNextPage: false, endCursor: null },
      };
    },
    async () => false,
  );
  assert.deepEqual(result.available, []);
  assert.deepEqual(result.references, [fixture]);
});

test("each calendar occasion has sources, an inbound guide and stable editorial routes", () => {
  const calendar = [
    "mothers-day",
    "fathers-day",
    "valentines-day",
    "emirati-womens-day",
    "uae-national-day",
    "diwali",
    "christmas",
    "secret-santa",
  ];
  for (const slug of calendar) {
    const guide = getGiftGuide(slug)!;
    assert.equal(guide.group, "occasion");
    assert.ok(giftEditorialPaths.includes("/gifts/" + slug));
    assert.ok(
      giftGuides.some(
        (g) => !calendar.includes(g.slug) && g.related.includes(slug),
      ),
      slug,
    );
    assert.ok(guide.sources?.length);
    for (const source of guide.sources) {
      assert.equal(new URL(source.url.en).protocol, "https:");
      if (source.url.ar)
        assert.equal(new URL(source.url.ar).protocol, "https:");
      assert.match(source.label.ar, /\p{Script=Arabic}/u);
    }
  }
});
