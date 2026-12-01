import assert from "node:assert/strict";
import test from "node:test";
import { createRequire } from "node:module";
import { MockAgent, getGlobalDispatcher, setGlobalDispatcher } from "undici";
import { put } from "@vercel/blob";

test("the patched Vercel config dependency remains compatible with Blob uploads", async () => {
  const projectRequire = createRequire(import.meta.url);
  const blobRequire = createRequire(projectRequire.resolve("@vercel/blob"));
  const oidcRequire = createRequire(blobRequire.resolve("@vercel/oidc"));
  const config = oidcRequire("@vercel/cli-config");
  for (const method of [
    "getGlobalPathConfig",
    "tryReadAuthConfig",
    "writeAuthConfig",
    "getLikelyEffectiveCredStorage",
  ])
    assert.equal(typeof config[method], "function");
  assert.equal(typeof config.parseGlobalConfig({}), "object");
  const previous = getGlobalDispatcher();
  const agent = new MockAgent();
  agent.disableNetConnect();
  setGlobalDispatcher(agent);
  const expectedUrl =
    "https://teststore.public.blob.vercel-storage.com/products/test.webp";
  agent
    .get("https://vercel.com")
    .intercept({
      path: "/api/blob/?pathname=products%2Ftest.webp",
      method: "PUT",
    })
    .reply(
      200,
      {
        url: expectedUrl,
        downloadUrl: `${expectedUrl}?download=1`,
        pathname: "products/test.webp",
        contentType: "image/webp",
        contentDisposition: 'inline; filename="test.webp"',
      },
      { headers: { "content-type": "application/json" } },
    );
  try {
    const result = await put(
      "products/test.webp",
      Buffer.from("isolated test fixture"),
      {
        access: "public",
        token: "vercel_blob_rw_teststore_testfixture",
        contentType: "image/webp",
        addRandomSuffix: false,
        allowOverwrite: false,
      },
    );
    assert.equal(result.url, expectedUrl);
    assert.equal(result.pathname, "products/test.webp");
    agent.assertNoPendingInterceptors();
  } finally {
    setGlobalDispatcher(previous);
    await agent.close();
  }
});
