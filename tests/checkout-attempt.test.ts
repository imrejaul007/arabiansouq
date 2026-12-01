import assert from "node:assert/strict";
import test from "node:test";
import {
  beginCheckoutAttempt,
  CHECKOUT_ATTEMPT_STORAGE,
  observeCheckoutOrder,
  parseCheckoutAttempt,
  readCheckoutAttempt,
  recordCheckoutOrder,
  saveCheckoutAttempt,
} from "../src/lib/checkout-attempt";

const fingerprint = "a".repeat(64);
const key = "30000000-0000-4000-8000-000000000001";
const nextKey = "30000000-0000-4000-8000-000000000002";
const orderId = "40000000-0000-4000-8000-000000000001";

test("unknown, pending and review outcomes keep their key across component reloads", () => {
  for (const status of [
    undefined,
    "pending_payment",
    "payment_review",
  ] as const) {
    const previous = parseCheckoutAttempt({
      fingerprint,
      key,
      ...(status ? { orderId, status } : {}),
    });
    assert.ok(previous);
    assert.equal(
      beginCheckoutAttempt(fingerprint, previous, () => nextKey).key,
      key,
    );
  }
  assert.equal(
    beginCheckoutAttempt("b".repeat(64), { fingerprint, key }, () => nextKey)
      .key,
    nextKey,
  );
});

test("a deliberate purchase after a verified terminal outcome gets a fresh key", () => {
  for (const status of ["paid", "expired", "cancelled", "refunded"] as const) {
    const previous = recordCheckoutOrder({ fingerprint, key }, orderId, status);
    assert.equal(
      beginCheckoutAttempt(fingerprint, previous, () => nextKey).key,
      nextKey,
    );
  }
});

test("private tracking updates only its own persisted attempt and tolerates unavailable storage", () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: (name: string) => values.get(name) ?? null,
    setItem: (name: string, value: string) => {
      values.set(name, value);
    },
  };
  saveCheckoutAttempt(
    storage,
    recordCheckoutOrder({ fingerprint, key }, orderId, "pending_payment"),
  );
  observeCheckoutOrder(storage, "40000000-0000-4000-8000-000000000002", "paid");
  assert.equal(readCheckoutAttempt(storage)?.status, "pending_payment");
  observeCheckoutOrder(storage, orderId, "paid");
  const reloaded = readCheckoutAttempt(storage);
  assert.equal(reloaded?.status, "paid");
  assert.equal(
    beginCheckoutAttempt(fingerprint, reloaded, () => nextKey).key,
    nextKey,
  );
  values.set(CHECKOUT_ATTEMPT_STORAGE, JSON.stringify({ fingerprint, key }));
  assert.equal(
    readCheckoutAttempt(storage)?.status,
    undefined,
    "legacy attempts remain uncertain, not expired",
  );
  assert.equal(
    parseCheckoutAttempt({ fingerprint, key, status: "paid" }),
    null,
  );
  for (const invalid of [
    { fingerprint: [fingerprint], key },
    { fingerprint, key: [key] },
    { fingerprint, key, orderId: [orderId] },
  ])
    assert.equal(parseCheckoutAttempt(invalid), null);
  assert.equal(
    readCheckoutAttempt({
      getItem: () => {
        throw Error("storage unavailable");
      },
    }),
    null,
  );
  assert.doesNotThrow(() =>
    saveCheckoutAttempt(
      {
        setItem: () => {
          throw Error("storage unavailable");
        },
      },
      { fingerprint, key },
    ),
  );
});
