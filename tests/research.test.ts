import assert from "node:assert/strict";
import test from "node:test";
import {
  getResearchGuide,
  getResearchStructuredData,
  getReviewedResearchGuides,
  isReviewedResearchGuide,
  researchGroups,
  researchGuides,
} from "../src/lib/research-library";
import { buildStoreSitemap } from "../src/lib/sitemap-data";

test("research plan includes exactly 105 distinct guides across seven groups", () => {
  assert.equal(researchGroups.length, 7);
  assert.equal(researchGuides.length, 105);
  assert.equal(new Set(researchGuides.map((guide) => guide.slug)).size, 105);
  for (const group of researchGroups) {
    assert.equal(
      researchGuides.filter((guide) => guide.topic === group.id).length,
      15,
    );
  }
});

test("every guide contains bilingual advice, references and related links", () => {
  for (const guide of researchGuides) {
    assert.match(guide.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(["reviewed", "research_draft"].includes(guide.editorialStatus));
    assert.ok(guide.title.en.length > 15);
    assert.ok(guide.title.ar.length > 10);
    assert.ok(guide.excerpt.en.length > 40);
    assert.ok(guide.sections.length >= 5);
    assert.ok(guide.sources.length >= 2);
    assert.ok(guide.relatedGuides.length >= 2);
    const en = guide.sections.flatMap((section) =>
      section.paragraphs.map((paragraph) => paragraph.en),
    );
    const ar = guide.sections.flatMap((section) =>
      section.paragraphs.map((paragraph) => paragraph.ar),
    );
    assert¶»§q«^