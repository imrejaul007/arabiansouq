import assert from "node:assert/strict";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

test("twenty distinct labelled draft gift mockups are generated locally", async () => {
  const root = path.resolve(import.meta.dirname, "..");
  const plan = JSON.parse(
    await readFile(
      path.join(root, "data/ramadan-2027-gift-composition-plan.json"),
      "utf8",
    ),
  ) as {
    sets: {
      slug: string;
      components: { sku: string; quantity: number }[];
      publicationAllowed: boolean;
      imageStatus: string;
    }[];
  };
  assert.equal(plan.sets.length, 20);
  assert.equal(new Set(plan.sets.map((item) => item.slug)).size, 20);
  assert.ok(
    plan.sets.every(
      (item) =>
        item.publicationAllowed === false &&
        item.imageStatus === "ILLUSTRATIVE_CONCEPT_NOT_REAL_PHOTOGRAPH" &&
        item.components.length >= 1,
    ),
  );
  execFileSync(process.execPath, ["scripts/generate-gift-concepts.mjs"], {
    cwd: root,
    timeout: 90000,
    stdio: "pipe",
  });
  const sizes = new Set<number>();
  for (const item of plan.sets) {
    assert.match(item.slug, /^concept-ramadan-[a-z0-9-]+$/);
    const file = path.join(
      root,
      "public/images/gift-concepts",
      item.slug + ".webp",
    );
    const metadata = await sharp(file).metadata();
    assert.equal(metadata.format, "webp");
    assert.equal(metadata.width, 800);
    assert.equal(metadata.height, 800);
    const details = await stat(file);
    assert.ok(details.size > 3000, item.slug);
    assert.ok(details.size < 200000, item.slug);
    sizes.add(details.size);
  }
  assert.ok(sizes.size >= 10, "Gift images should not all be identical");
});
