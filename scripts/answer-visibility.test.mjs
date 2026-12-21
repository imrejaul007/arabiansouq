import { summarize } from "./answer-visibility.mjs";
import test from "node:test";
import { readFileSync } from "node:fs";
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

test("country shopping entries have distinct codes and bilingual guidance", () => {
  const data = JSON.parse(
    readFileSync(
      new URL("../src/lib/content/country-shopping.json", import.meta.url),
      "utf8",
    ),
  );
  const categories = new Set([
    "fragrance",
    "oud",
    "fashion",
    "jewellery",
    "gifts",
  ]);
  assert.ok(data.length >= 43);
  assert.equal(new Set(data.map((entry) => entry.country)).size, data.length);
  for (const entry of data) {
    assert.match(entry.country, /^[A-Z]{2}$/);
    assert.match(entry.ar, /\p{Script=Arabic}/u);
    assert.ok(entry.en.length > 60);
    assert.equal(entry.terms.split(/[;؛]/).length, 3);
    assert.equal(entry.questions.split(";").length, 3);
    assert.ok(entry.categories.every((id) => categories.has(id)));
    assert.ok(Intl.DisplayNames.supportedLocalesOf([entry.language]).length);
  }
});
