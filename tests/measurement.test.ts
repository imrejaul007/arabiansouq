import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanPath, token } from "../src/lib/measurement";
import { pixels } from "../src/lib/pixels";
import { POST } from "../src/app/api/analytics/route";
import { POST as save } from "../src/app/api/admin/pixels/route";
test("store paths discard private order identifiers, search strings and fragments", () => {
  assert.equal(
    cleanPath("/en/orders/private?email=a#token=secret"),
    "/en/orders",
  );
  assert.equal(cleanPath("/ar/products/oud?variant=1"), "/ar/products/oud");
  for (const path of [
    "/en/admin",
    "/ar/admin/analytics",
    "https://wa.me/123",
    "/en/a@example.com",
  ])
    assert.equal(cleanPath(path), "");
  assert.equal(token("a@example.com"), "");
});
test("pixel settings accept only public destination IDs", () => {
  assert.ok(
    pixels.safeParse({ meta: "123456789", ga: "G-AB12", gtm: "GTM-AB12" })
      .success,
  );
  assert.ok(!pixels.safeParse({ meta: "</script>", ga: "", gtm: "" }).success);
});
test("collector rejects cross-origin traffic, missing consent, private fields and forged purchases before database access", async () => {
  const post = (body: object, origin = "https://store.test", consent = "yes") =>
    POST(
      new Request("https://store.test/api/analytics", {
        method: "POST",
        headers: {
          origin,
          "content-type": "application/json",
          "x-store-consent": consent,
        },
        body: JSON.stringify(body),
      }),
    );
  const row = {
    id: crypto.randomUUID(),
    visit: crypto.randomUUID(),
    event: "click",
    page: "/en",
    product: "",
    control: "Buy",
    destination: "",
    source: "",
    campaign: "",
    device: "mobile",
    variant: "",
    quantity: 0,
    amount_minor: 0,
  };
  assert.equal((await post(row, "https://other.test")).status, 403);
  assert.equal((await post(row, undefined, "no")).status, 403);
  for (const patch of [
    { event: "purchase" },
    { email: "private" },
    { page: "/en/orders/secret" },
    { destination: "/en?token=secret" },
  ])
    assert.equal((await post({ ...row, ...patch })).status, 400);
  assert.equal((await post({ ...row, control: "x".repeat(5000) })).status, 413);
  assert.equal(
    (
      await save(
        new Request("https://store.test/api/admin/pixels", { method: "POST" }),
      )
    ).status,
    403,
  );
});
