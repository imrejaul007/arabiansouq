import assert from "node:assert/strict";
import test from "node:test";
import { getGiftGuide } from "../src/lib/gift-guides";
import { guideProductTypes } from "../src/lib/content/gift-guide-types";
import { getGiftGuideProducts } from "../src/lib/gift-guide-store";
import { getGiftGuideConcepts } from "../src/lib/gift-guide-concepts";
import {
  getGiftEnquiryTopic,
  readGiftEnquiryTopic,
} from "../src/lib/gift-enquiry-topics";

test("editorial-only recipient guides do not query merchandise or previews", async () => {
  for (const slug of [
    "for-a-child",
    "for-a-mentor",
    "for-a-newborn",
    "for-new-father",
    "for-new-parents",
    "becoming-an-older-sibling",
  ]) {
    const guide = getGiftGuide(slug);
    assert.ok(guide);
    assert.deepEqual(guideProductTypes(guide), []);
    for (const locale of ["ar", "en"] as const) {
      let calls = 0;
      const selection = await getGiftGuideProducts(
        locale,
        guide,
        async () => {
          calls++;
          return {
            products: [],
            pageInfo: { hasNextPage: false, endCursor: null },
          };
        },
        async () => {
          calls++;
          return true;
        },
      );
      assert.deepEqual(selection, { available: [], references: [] });
      assert.deepEqual(
        await getGiftGuideConcepts(guide, locale, async () => {
          calls++;
          return [];
        }),
        [],
      );
      assert.equal(calls, 0);
    }
  }
  const manager = getGiftGuide("for-a-manager");
  const partner = getGiftGuide("for-a-partner");
  assert.ok(manager && partner);
  assert.deepEqual(guideProductTypes(manager), ["gift-set"]);
  assert.deepEqual(guideProductTypes(partner), ["jewellery", "attar"]);
});

test("budget guides request qualifying live stock and skip unpriced design previews", async () => {
  for (const cap of [50, 100, 250, 500]) {
    const guide = getGiftGuide(`under-${cap}-aed`);
    assert.ok(guide);
    assert.equal(guide.belowAed, cap);
    for (const ready of [false, true]) {
      const types: string[] = [];
      await getGiftGuideProducts(
        "ar",
        guide,
        async (options) => {
          assert.equal(options.query, `price:<${cap}`);
          assert.equal(options.availableOnly, true);
          assert.equal(options.includeSamples, false);
          assert.equal(options.locale, "ar");
          assert.ok(options.gifting?.productType);
          types.push(options.gifting.productType);
          return {
            products: [],
            pageInfo: { hasNextPage: false, endCursor: null },
          };
        },
        async () => ready,
      );
      assert.deepEqual(types, ready ? guideProductTypes(guide) : []);
    }
    let previewReads = 0;
    assert.deepEqual(
      await getGiftGuideConcepts(guide, "en", async () => {
        previewReads++;
        return [];
      }),
      [],
    );
    assert.equal(previewReads, 0);
  }
});

test("recipient and budget enquiries retain the precise guide as an owner-readable topic", () => {
  const topics = [
    "for-a-newborn",
    "for-new-father",
    "for-new-parents",
    "becoming-an-older-sibling",
    "for-a-child",
    "for-a-manager",
    "for-a-mentor",
    "for-a-partner",
    "under-50-aed",
    "under-100-aed",
    "under-500-aed",
  ];
  for (const slug of topics) {
    const guide = getGiftGuide(slug);
    assert.ok(guide);
    const topic = getGiftEnquiryTopic({ guide: slug });
    assert.deepEqual(topic, {
      key: slug,
      label: guide.label,
      path: "/gifts/" + slug,
    });
    assert.deepEqual(readGiftEnquiryTopic(slug), topic);
    assert.equal(
      getGiftEnquiryTopic({ guide: slug, service: "gift-advice" }),
      undefined,
    );
  }
});
