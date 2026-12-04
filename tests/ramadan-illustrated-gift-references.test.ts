import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";

test("all 20 illustrated gift sets have unique, explicitly unapproved physical-SKU references", () => {
  const catalog = JSON.parse(
    readFileSync(
      new URL("../data/ramadan-gifts-20-concepts.json", import.meta.url),
      "utf8",
    ),
  );
  const plan = JSON.parse(
    readFileSync(
      new URL("../data/ramadan-gifts-20-sku-references.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(plan.status, "REFERENCE_ONLY_NOT_FOR_SALE");
  assert.equal(plan.sets.length, 20);
  assert.deepEqual(
    new Set(plan.sets.map((x: { slug: string }) => x.slug)),
    new Set(catalog.map((x: { slug: string }) => x.slug)),
  );
  assert.ok(
    plan.sets.every(
      (s: any) =>
        s.physicalInventoryConfirmed === false &&
        s.pricingApproved === false &&
        s.components.length >= 2,
    ),
  );
  assert.ok(
    plan.sets.every(
      (s: any) =>
        s.giftSku.startsWith("CONCEPT-RAM27-") &&
        new Set(s.components.map((c: any) => c.sku)).size ===
          s.components.length,
    ),
  );
  assert.ok(
    plan.sets.every((s: any) =>
      s.components.every(
        (c: any) =>
          c.quantity === 1 && /^(?:ASQ-AM-|DEMO|CONCEPT-COMP-)/.test(c.sku),
      ),
    ),
  );
  assert.ok(
    plan.placeholder.isSample &&
      plan.placeholder.priceMinor === 0 &&
      plan.placeholder.stockOnHand === 0 &&
      plan.placeholder.active === false,
  );
  assert.ok(
    plan.sets.filter((s: any) =>
      s.components.some((c: any) => c.sku === plan.placeholder.sku),
    ).length === 2,
  );
});
