import assert from "node:assert/strict";
import test from "node:test";
import { localeNavigationHref } from "../src/lib/locale-navigation";
import {
  CHECKOUT_ATTEMPT_STORAGE,
  beginCheckoutAttempt,
  observeCheckoutOrder,
  readCheckoutAttempt,
  releaseRejectedCheckoutAttempt,
  saveCheckoutAttempt,
} from "../src/lib/checkout-attempt";
import { validatedCheckoutResult } from "../src/lib/checkout-session";
import { getStorefrontCatalogPage } from "../src/lib/storefront-catalog";
import { browseOptions } from "../src/lib/browse";
import { CommerceError } from "../src/lib/commerce/errors";
import type { CheckoutResult, OrderStatus } from "../src/lib/commerce/types";

const orderId = "10000000-0000-4000-8000-000000000001";
const key = "20000000-0000-4000-8000-000000000001";
const token = "a".repeat(43);
function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (name: string) => values.get(name) ?? null,
    setItem: (name: string, value: string) => {
      values.set(name, value);
    },
    removeItem: (name: string) => {
      values.delete(name);
    },
  };
}

test("switching order language keeps its private hash and catalog switching resets locale-bound cursors", () => {
  assert.equal(
    localeNavigationHref(`/en/orders/${orderId}`, "ar", "", `#token=${token}`),
    `/ar/orders/${orderId}#token=${token}`,
  );
  const next = new URL(
    localeNavigationHref(
      "/en/shop",
      "ar",
      "?q=oud&brand=al-mutalib&after=old-cursor&sort=low",
    ),
    "https://shop.example",
  );
  assert.equal(next.pathname, "/ar/shop");
  assert.equal(next.searchParams.get("q"), "oud");
  assert.equal(next.searchParams.get("brand"), "al-mutalib");
  assert.equal(next.searchParams.get("sort"), "low");
  assert.equal(next.searchParams.has("after"), false);
  assert.equal(
    localeNavigationHref(
      "/en/products/oud",
      "ar",
      "",
      "",
      "https://shop.example/ar/products/arabian-oud",
    ),
    "/ar/products/arabian-oud",
  );
  assert.equal(
    localeNavigationHref("/en/products/oud", "ar"),
    "/ar/products/oud",
  );
});

test("the first-render language href carries gift preferences and form anchor without copying private fields", () => {
  const source =
    "?topic=gift-advice&for=for-sister&occasion=birthday&city=dubai&limit=50&email=private&token=secret&after=old";
  for (const [from, to] of [
    ["en", "ar"],
    ["ar", "en"],
  ] as const) {
    const target = new URL(
      localeNavigationHref(`/${from}/contact`, to, source),
      "https://shop.example",
    );
    assert.equal(target.pathname, `/${to}/contact`);
    assert.equal(target.hash, "#gift-enquiry");
    assert.deepEqual(Object.fromEntries(target.searchParams), {
      topic: "gift-advice",
      city: "dubai",
      limit: "50",
      for: "for-sister",
      occasion: "birthday",
    });
    assert.equal(
      localeNavigationHref(`/${from}/contact`, to, "?email=private"),
      `/${to}/contact`,
    );
    assert.equal(
      new URL(
        localeNavigationHref(`/${from}/contact`, to, source, "#details"),
        "https://shop.example",
      ).hash,
      "#details",
    );
  }
});

test("order tracking records only its own outcome and ambiguous payments retain their key", () => {
  const storage = memoryStorage();
  const attempt = { fingerprint: "a".repeat(64), key, orderId };
  for (const status of ["pending_payment", "payment_review"] as OrderStatus[]) {
    saveCheckoutAttempt(storage, attempt);
    observeCheckoutOrder(storage, orderId, status);
    assert.equal(readCheckoutAttempt(storage)?.status, status);
    assert.equal(
      beginCheckoutAttempt(
        attempt.fingerprint,
        readCheckoutAttempt(storage),
        () => {
          throw new Error("An unresolved attempt must reuse its key");
        },
      ).key,
      key,
    );
  }
  observeCheckoutOrder(storage, "30000000-0000-4000-8000-000000000001", "paid");
  assert.equal(readCheckoutAttempt(storage)?.status, "payment_review");
  for (const status of [
    "paid",
    "expired",
    "cancelled",
    "refunded",
  ] as OrderStatus[]) {
    saveCheckoutAttempt(storage, attempt);
    observeCheckoutOrder(storage, orderId, status);
    assert.equal(readCheckoutAttempt(storage)?.status, status);
    const nextKey = "20000000-0000-4000-8000-000000000002";
    assert.equal(
      beginCheckoutAttempt(
        attempt.fingerprint,
        readCheckoutAttempt(storage),
        () => nextKey,
      ).key,
      nextKey,
    );
  }
  saveCheckoutAttempt(storage, attempt);
  assert.equal(
    releaseRejectedCheckoutAttempt(
      storage,
      "20000000-0000-4000-8000-000000000002",
    ),
    false,
  );
  assert.deepEqual(readCheckoutAttempt(storage), attempt);
  assert.equal(releaseRejectedCheckoutAttempt(storage, key), true);
  assert.equal(storage.getItem(CHECKOUT_ATTEMPT_STORAGE), null);
  storage.setItem(CHECKOUT_ATTEMPT_STORAGE, "{invalid");
  assert.equal(readCheckoutAttempt(storage), null);
});

test("checkout accepts the configured store alias but rejects untrusted payment and private-order links", () => {
  const result: CheckoutResult = {
    orderId,
    orderNumber: "ASQ-100001",
    status: "pending_payment",
    accessToken: token,
    orderUrl: `https://shop.example/en/orders/${orderId}#token=${token}`,
    checkoutUrl: "https://checkout.stripe.com/c/pay/test-session",
  };
  const validate = (value: unknown) =>
    validatedCheckoutResult(
      value,
      "en",
      "https://preview.example",
      "https://shop.example",
    );
  assert.deepEqual(validate(result), result);
  assert.equal(
    validate({ ...result, checkoutUrl: result.orderUrl }).checkoutUrl,
    result.orderUrl,
  );
  for (const mutation of [
    { orderUrl: [result.orderUrl] },
    { checkoutUrl: [result.checkoutUrl] },
    { orderUrl: result.orderUrl.replace("shop.example", "attacker.example") },
    { orderUrl: result.orderUrl.replace(orderId, key) },
    { orderUrl: result.orderUrl.replace("#token=", "?token=") },
    { checkoutUrl: "https://checkout.stripe.com.attacker.example/pay" },
    { checkoutUrl: "https://checkout.stripe.com:8443/pay" },
    {
      checkoutUrl: "https://shop.example/redirect?to=https://attacker.example",
    },
    { checkoutUrl: "javascript:alert(1)" },
    { checkoutUrl: "https://user:pass@checkout.stripe.com/pay" },
    { accessToken: "invalid" },
    { status: "unexpected" },
  ])
    assert.throws(() => validate({ ...result, ...mutation }));
});

test("a stale collection cursor redirects to the same filters without disguising real failures", async () => {
  const options = browseOptions({
    q: "oud",
    sort: "low",
    after: "stale-cursor",
  });
  const redirect = (path: string): never => {
    throw new Error("Redirect to " + path);
  };
  await assert.rejects(
    getStorefrontCatalogPage("/en/shop", "en", options, redirect, async () => {
      throw new CommerceError("INVALID_INPUT");
    }),
    { message: "Redirect to /en/shop?q=oud&sort=low" },
  );
  await assert.rejects(
    getStorefrontCatalogPage("/en/shop", "en", options, redirect, async () => {
      throw new CommerceError("PROVIDER_UNAVAILABLE");
    }),
    (error: any) => error.code === "PROVIDER_UNAVAILABLE",
  );
  await assert.rejects(
    getStorefrontCatalogPage(
      "/en/shop",
      "en",
      browseOptions({}),
      redirect,
      async () => {
        throw new CommerceError("INVALID_INPUT");
      },
    ),
    (error: any) => error.code === "INVALID_INPUT",
  );
});
