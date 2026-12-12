import test from "node:test";
import assert from "node:assert/strict";
import { brands } from "../src/lib/catalog";
import { editorialHousePaths, houseProfile } from "../src/lib/house-profiles";
import { collectionGuides } from "../src/lib/collection-guides";
import { catalogueMetadata } from "../src/lib/catalogue-seo";
import { browseOptions, type BrowseParams } from "../src/lib/browse";
test("only active authored houses get editorial URLs and all linked guides exist", () => {
  assert.deepEqual(editorialHousePaths([]), []);
  assert.deepEqual(
    editorialHousePaths(brands.filter((b) => b.id === "al-rida")),
    ["/brands", "/brands/al-rida"],
  );
  assert.equal(houseProfile("constructor"), undefined);
  for (const b of brands.filter((b) => b.id !== "arabian-souq")) {
    const p = houseProfile(b.id)!;
    assert.ok(p.sections.length >= 2);
    for (const type of p.types)
      assert.ok(collectionGuides.some((g) => g.type === type));
    for (const x of [
      p.summary,
      p.title,
      ...p.sections.flatMap((s) => [s.heading, s.body]),
    ]) {
      assert.match(x.ar, /\p{Script=Arabic}/u);
      assert.match(x.en, /[a-z]/i);
    }
  }
});
test("public editorial eligibility applies only to the clean landing and never to preview deployments or the shop", async () => {
  const prior = { ...process.env };
  try {
    Object.assign(process.env, {
      APP_URL: "https://www.arabiansouq.online",
      LAUNCH_READY: "true",
      VERCEL_ENV: "production",
    });
    const check = async (params: BrowseParams, editorial: boolean) =>
      (
        await catalogueMetadata(
          "en",
          "House",
          "Guide",
          "/brands/al-rida",
          {
            options: browseOptions(params, { brand: "al-rida" }),
            result: {
              products: [],
              pageInfo: { hasNextPage: false, endCursor: null },
            },
            resetCursor: false,
          },
          { brand: "al-rida" },
          editorial,
        )
      ).robots.index;
    assert.equal(await check({}, true), true);
    assert.equal(await check({}, false), false);
    for (const p of [
      { sort: "low" },
      { after: "cursor" },
      { q: "oud" },
      { budget: "under250" },
      { type: "abaya" },
    ])
      assert.equal(await check(p, true), false);
    process.env.VERCEL_ENV = "preview";
    assert.equal(await check({}, true), false);
  } finally {
    for (const key of ["APP_URL", "LAUNCH_READY", "VERCEL_ENV"])
      if (prior[key] === undefined) delete process.env[key];
      else process.env[key] = prior[key];
  }
});
