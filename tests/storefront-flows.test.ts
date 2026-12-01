import assert from "node:assert/strict";
import test from "node:test";
import { localeNavigationHref } from "../src/lib/locale-navigation";
import {
  CHECKOUT_ATTEMPT_STORAGE,
  readCheckoutAttempt,
  releaseCheckoutAttempt,
  saveCheckoutAttempt,
  validatedCheckoutResult,
} from "../src/lib/checkout-session";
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

test("closed orders release only their own checkout attempt while ambiguous payments keep it", () => {
  const storage = memoryStorage();
  const attempt = { fingerprint: "a".repeat(64), key, orderId };
  for (const status of ["pending_payment", "payment_review"] as OrderStatus[]) {
    saveCheckoutAttempt(storage, attempt);
    assert.equal(releaseCheckoutAttempt(storage, { orderId, status }), false);
    assert.deepEqual(readCheckoutAttempt(storage), attempt);
  }
  assert.equal(
    releaseCheckoutAttempt(storage, {
      orderId: "30000000-0000-4000-8000-000000000001",
      status: "paid",
    }),
    false,
  );
  for (const status of [
    "paid",
    "expired",
    "cancelled",
    "refunded",
  ] as OrderStatus[]) {
    saveCheckoutAttempt(storage, attempt);
    assert.equal(releaseCheckoutAttempt(storage, { orderId, status }), true);
    assert.equal(readCheckoutAttempt(storage), null);
  }
  saveCheckoutAttempt(storage, attempt);
  assert.equal(releaseCheckoutAttempt(storage, { key }), true);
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
