import test from "node:test";
import assert from "node:assert/strict";
import {
  readMarkets,
  marketPath,
  marketName,
} from "../src/lib/international-coverage";
test("only current, documented export destinations with a real zone are listed", () => {
  const copy = { en: "Approved terms", ar: "شروط معتمدة" };
  const ok = {
    approved: true,
    until: "2027-01-01",
    duties: copy,
    eligibility: copy,
    returns: copy,
    timing: copy,
  };
  const zones = ["AE", "SA", "OM", "QA", "KW"].map((country) => ({
    country,
    feeMinor: 1234,
  }));
  const raw = JSON.stringify({
    AE: ok,
    SA: ok,
    US: ok,
    OM: { ...ok, approved: false },
    QA: { ...ok, until: "2030-99-99" },
    KW: { ...ok, returns: { en: "English only" } },
  });
  const rows = readMarkets(raw, "2027-01-01", zones);
  assert.deepEqual(
    rows.map((r) => [r.country, r.feeMinor]),
    [["SA", 1234]],
  );
  assert.equal(marketPath("SA"), "/international/sa");
  assert.match(marketName("SA", "ar"), /السعودية/);
  assert.deepEqual(readMarkets(raw, "2027-01-02", zones), []);
  assert.deepEqual(readMarkets("{", "2027-01-01", zones), []);
});
import {
  destinationOptions,
  destinationQuestion,
} from "../src/lib/international-coverage";
import { languageSearch } from "../src/lib/browse";
test("international enquiries use known country names and never echo arbitrary text", () => {
  const options = destinationOptions("ar");
  assert.ok(options.length > 240);
  assert.match(destinationQuestion("SA", "ar"), /السعودية/);
  assert.match(destinationQuestion("AE", "en"), /within the UAE/);
  assert.match(destinationQuestion("GB", "en"), /United Kingdom/);
  for (const x of ["ZZ", "sa", "<script>", ["SA", "AE"]])
    assert.equal(destinationQuestion(x, "ar"), "");
  assert.equal(
    languageSearch(
      "?topic=gift-advice&destination=GB&email=private",
      "contact",
    ),
    "?topic=gift-advice&destination=GB",
  );
  assert.equal(
    languageSearch(
      "?topic=gift-advice&destination=GB&destination=US",
      "contact",
    ),
    "?topic=gift-advice",
  );
});
