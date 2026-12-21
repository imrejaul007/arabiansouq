import test from "node:test";
import assert from "node:assert/strict";
import { launchChecks } from "../src/lib/admin/launch-checks";
test("an indexable catalogue alone cannot pass the order readiness checks", () => {
  const configured = {
    provider: true,
    policyCount: 0,
    stock: 2,
    checkout: true,
    settings: {
      enabled: true,
      policiesApproved: true,
      currency: "AED" as const,
      taxRateBps: 0,
      taxShipping: false,
      shippingZones: [{ country: "AE", feeMinor: 100 }],
    },
  };
  assert.ok(launchChecks(configured).every((c) => c.ok));
  for (const change of [
    { provider: false },
    { stock: 0 },
    { policyCount: 1 },
    { settings: null },
    { checkout: false },
    { settings: { ...configured.settings, shippingZones: [] } },
  ]) {
    assert.ok(launchChecks({ ...configured, ...change }).some((c) => !c.ok));
  }
});
