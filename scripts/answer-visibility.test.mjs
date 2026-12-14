import { summarize } from "./answer-visibility.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const sample = {
  date: "2026-12-06",
  market: "AE",
  locale: "ar",
  surface: "test",
  query: "Q1",
  run: "1",
  segment: "generic",
  success: true,
  citations: [
    "https://arabiansouq.ae",
    "https://arabiansouq.online.example.org",
  ],
  recommended: true,
};
test("citation and recommendation rates use successful runs only and exclude similar hosts", () => {
  const [g, b] = summarize([
    sample,
    { ...sample, run: "2", success: false },
    {
      ...sample,
      run: "3",
      recommended: false,
      citations: [
        "https://www.arabiansouq.online/en",
        "https://arabiansouq.online/ar",
      ],
    },
    { ...sample, query: "Q2", segment: "brand", success: false },
  ]);
  assert.equal(g.failed, 1);
  assert.equal(g.cited, 1);
  assert.equal(g.citationShare, 0.5);
  assert.equal(g.recommendationShare, 0.5);
  assert.equal(b.citationShare, null);
  assert.throws(() => summarize([sample, sample]), /Duplicate/);
});
