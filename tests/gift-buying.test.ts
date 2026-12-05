import assert from "node:assert/strict";
import test from "node:test";
import evidence from "../src/lib/content/gift-research-links.json";
const pending = new Set(
  Object.entries(evidence)
    .filter(([, v]) => v.itemEvidence)
    .map(([slug]) => slug),
);
import {
  giftBuyingPaths,
  giftBuyingChapters,
  researchGiftLink,
  giftBuyingBase,
} from "../src/lib/content/gift-buying";
import { buyingBook } from "../src/lib/content/gift-guidebooks";
import { searchBookQuestions } from "../src/lib/gift-question-search";
import {
  researchGuides,
  isReviewedResearchGuide,
} from "../src/lib/research-library";
import { languageSearch } from "../src/lib/browse";

test("each additional gift question has a sourced bilingual answer, a stable section and an exact search result", () => {
  const notes = giftBuyingChapters.flatMap((c) => c.topics);
  assert.equal(notes.length, 38);
  assert.equal(new Set(notes.map((t) => t.slug)).size, 38);
  assert.equal(giftBuyingPaths.length, 6);
  for (const c of giftBuyingChapters)
    for (const t of c.topics) {
      const path = giftBuyingBase + "/" + c.slug + "#" + t.slug;
      assert.deepEqual(researchGiftLink(t.slug), {
        target: path,
        itemEvidence: pending.has(t.slug),
      });
      assert.ok(t.sources?.length);
      for (const source of t.sources!) {
        assert.equal(new URL(source.url).protocol, "https:");
        assert.ok(source.title.en && source.title.ar);
      }
      for (const l of ["en", "ar"] as const) {
        assert.ok(t.question[l].length && t.answer[l].length > 100, t.slug);
        for (const scoped of [true, false])
          assert.equal(
            searchBookQuestions(buyingBook, t.question[l], scoped)[0]?.path,
            path,
            t.question[l],
          );
      }
    }
  assert.equal(
    new URLSearchParams(
      languageSearch("?scope=gift-buying&q=gold", "browse"),
    ).get("scope"),
    "gift-buying",
  );
});

test("every draft research page has an applicable published answer or a path for item-specific evidence", () => {
  const drafts = researchGuides.filter((g) => !isReviewedResearchGuide(g));
  const links = drafts.map((g) => researchGiftLink(g.slug));
  assert.equal(links.length, 85);
  assert.ok(links.every((l) => l?.target));
  assert.equal(
    researchGiftLink("gold-hallmarks-questions")?.target,
    "/gift-buying/jewellery#gold-hallmarks-questions",
  );
  assert.equal(
    researchGiftLink("gold-hallmarks-questions")?.itemEvidence,
    true,
  );
  assert.equal(links.filter((l) => l?.itemEvidence).length, 16);
  assert.equal(researchGiftLink("invalid"), undefined);
  for (const guide of researchGuides.filter(isReviewedResearchGuide))
    assert.equal(researchGiftLink(guide.slug), undefined);
});
