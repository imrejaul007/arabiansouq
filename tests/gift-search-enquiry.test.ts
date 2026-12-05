import assert from "node:assert/strict";
import test from "node:test";
import { getGiftGuide } from "../src/lib/gift-guides";
import {
  giftSearchEnquiryPath,
  searchGiftBrief,
} from "../src/lib/gift-search-enquiry";
import { shoppingMatches } from "../src/lib/gift-search";
import { languageSearch } from "../src/lib/browse";
test("a recipient, occasion, city and AED ceiling survive the journey into an editable request in either language", () => {
  const sister = getGiftGuide("for-sister")!,
    birthday = getGiftGuide("birthday")!;
  const path = giftSearchEnquiryPath([sister, birthday], "dubai", 50, 50)!;
  const url = new URL(path, "https://example.test");
  assert.equal(url.hash, "#gift-enquiry");
  for (const locale of ["en", "ar"] as const) {
    const params = Object.fromEntries(
      new URLSearchParams(languageSearch(url.search, "contact")),
    );
    const { guide, message } = searchGiftBrief(locale, params);
    assert.equal(guide?.slug, "for-sister");
    for (const part of [
      sister.label[locale],
      birthday.label[locale],
      locale === "en" ? "Dubai" : "دبي",
      "50",
    ])
      assert.ok(message.includes(part), part);
  }
  assert.equal(giftSearchEnquiryPath([sister]), undefined);
});
test("invalid categories, dates and personal free text are never copied from a query into a search enquiry", () => {
  const { guide, message } = searchGiftBrief("en", {
    for: "birthday",
    occasion: "for-sister",
    city: "unknown",
    limit: "1200",
    q: "private",
    email: "private@example.com",
  });
  assert.equal(guide, undefined);
  assert.equal(message, "");
  assert.equal(
    languageSearch(
      "?topic=gift-advice&for=private%40example.com&occasion=not%20a%20slug&q=testing",
      "contact",
    ),
    "?topic=gift-advice",
  );
});

test("a custom AED ceiling is quoted precisely without linking a wider catalogue range", () => {
  const url = new URL(
    giftSearchEnquiryPath([], undefined, undefined, 75)!,
    "https://example.test",
  );
  const mapped = Object.fromEntries(
    new URLSearchParams(languageSearch(url.search, "contact")),
  );
  assert.deepEqual(mapped, { topic: "gift-advice", maxAed: "75" });
  assert.equal(
    searchGiftBrief("en", mapped).message,
    "My budget is under AED 75",
  );
  assert.match(searchGiftBrief("ar", mapped).message, /75 درهم/);
  for (const cap of ["0", "075", "12.50", "1e3", "-1", "1000000", ["75"]]) {
    assert.equal(searchGiftBrief("en", { maxAed: cap }).message, "");
  }
});

test("an inclusive budget is passed to the merchant as the shopper's stated budget", () => {
  const path = giftSearchEnquiryPath(
    [getGiftGuide("for-sister")!],
    undefined,
    100,
  );
  const params = new URL(path!, "https://example.test").searchParams;
  assert.equal(params.get("budgetAed"), "100");
  const message = searchGiftBrief("en", Object.fromEntries(params)).message;
  assert.ok(
    message.includes("My gift budget is AED 100") && !message.includes("under"),
  );
});

test("custom strict and inclusive AED budgets survive in standalone and recipient searches", () => {
  const sister = getGiftGuide("for-sister")!;
  for (const [q, standalone, key, amount] of [
    ["under AED 43", true, "maxAed", "43"],
    ["حتى ٨٥ درهم", true, "budgetAed", "85"],
    ["gift for my sister up to AED 85", false, "budgetAed", "85"],
    ["perfume under AED 43", false, "maxAed", "43"],
  ] as const) {
    const b = shoppingMatches(q);
    assert.equal(b.budgetOnly, standalone);
    const path = giftSearchEnquiryPath(
      q.includes("sister") ? [sister] : [],
      undefined,
      b.limit,
      b.requestedLimit,
      b.statedBudget,
    );
    const params = new URL(path!, "https://example.test").searchParams;
    assert.equal(params.get(key), amount, q);
    assert.ok(
      searchGiftBrief("ar", Object.fromEntries(params)).message.includes(
        amount,
      ),
    );
  }
  const foreign = shoppingMatches("gift for my sister up to USD 85");
  assert.equal(
    giftSearchEnquiryPath(
      [sister],
      undefined,
      foreign.limit,
      foreign.requestedLimit,
      foreign.statedBudget,
    ),
    undefined,
  );
});
