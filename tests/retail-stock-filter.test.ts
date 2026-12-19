import assert from "node:assert/strict";
import test from "node:test";
import {
  browseHref,
  browseOptions,
  isIndexableBrowse,
  languageSearch,
} from "../src/lib/browse";
import { readPublicBrowsePage } from "../src/lib/catalogue-page";

test("stock filter is validated, localized and excluded from indexing", () => {
  const options = browseOptions({ stocked: "1" });
  assert.equal(options.stocked, "1");
  assert.equal(browseHref("/en/shop", options), "/en/shop?stocked=1");
  assert.equal(languageSearch("?stocked=1&after=old"), "?stocked=1");
  assert.equal(isIndexableBrowse(options), false);
  assert.equal(browseOptions({ stocked: ["1", "1"] }).stocked, undefined);
  assert.equal(browseOptions({ stocked: "true" }).stocked, undefined);
});

test("stock filtering is independent of search-engine publication", async () => {
  const options = browseOptions({ stocked: "1" });
  await readPublicBrowsePage("en", options, {
    indexable: async () => false,
    readPage: async (request) => {
      assert.equal(request.availableOnly, true);
      assert.equal(request.includeEnquiries, false);
      assert.equal(request.includeSamples, false);
      return {
        products: [],
        pageInfo: { hasNextPage: false, endCursor: null },
      };
    },
  });
});
