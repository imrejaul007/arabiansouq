import assert from "node:assert/strict";
import test from "node:test";
import {
  ramadanChapterPath,
  ramadanGuidebookChapters,
} from "../src/lib/content/ramadan-guidebook";
import { searchRamadanQuestions } from "../src/lib/ramadan-question-search";

test("each question in both languages and each manuscript slug finds its own visible section", () => {
  for (const chapter of ramadanGuidebookChapters) {
    for (const topic of chapter.topics) {
      const path = ramadanChapterPath(chapter.slug) + "#" + topic.slug;
      for (const q of [topic.question.en, topic.question.ar, topic.slug]) {
        for (const scoped of [true, false]) {
          assert.deepEqual(
            searchRamadanQuestions(q, scoped).map((hit) => hit.path),
            [path],
            q,
          );
        }
      }
    }
  }
});

test("guidebook searches can use topic names and real shopping details in either language", () => {
  for (const q of ["hotel reception", "hotel", "توصيل هدية رمضان إلى فندق"]) {
    assert.equal(
      searchRamadanQuestions(q, true)[0]?.topic.slug,
      "sending-a-ramadan-gift-to-someone-staying-at-a-hotel",
      q,
    );
  }
  for (const q of ["necklace length gift", "طول القلادة هدية"]) {
    assert.equal(
      searchRamadanQuestions(q)[0]?.topic.slug,
      "choosing-necklace-length-as-a-gift",
      q,
    );
  }
});

test("unrelated, empty and product-only shop queries keep their ordinary search results", () => {
  for (const q of [
    "",
    "   ",
    "oud",
    "earrings",
    "عطر",
    "overhead projector",
    "DEMO-AM-01",
    "ASQ-AM-ZY-12G",
    "gift for my godparent",
  ]) {
    assert.deepEqual(searchRamadanQuestions(q), [], q);
  }
  for (const q of ["", "   ", "DEMO-AM-01", "SKU oud", "zzzzQQ"]) {
    assert.deepEqual(searchRamadanQuestions(q, true), [], q);
  }
});
