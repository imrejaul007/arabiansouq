import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("all catalogue branches reject reset cursors and private localized flows stay out of robots", () => {
  const seo = readFileSync("src/lib/catalogue-seo.ts", "utf8");
  assert.match(
    seo,
    /const indexable =\s*launchReady\(\) &&\s*!page\.resetCursor/,
  );
  const robots = readFileSync("src/app/robots.ts", "utf8");
  assert.match(robots, /"checkout", "account", "orders"/);
  assert.match(robots, /"\/ar\/" \+ path, "\/en\/" \+ path/);
});
