import test from "node:test";
import assert from "node:assert/strict";
import { allowance } from "../src/lib/gift-allowance";
test("gift estimates preserve strict ceilings, Arabic decimals and whole fils across boxes", () => {
  assert.equal(allowance("٢٥٠", "۴۰٫۵۰", "١", true), 20949);
  assert.equal(allowance("10000", "500", "100", false), 9500);
  assert.equal(allowance("10", "0", "3", false), 333);
  for (const x of ["", "-1", "1e2", "1.222", "1,000"])
    assert.equal(allowance(x, "0", "1", false), null);
  assert.equal(allowance("10", "0", "0", false), null);
});
