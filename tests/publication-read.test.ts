import test from "node:test";
import assert from "node:assert/strict";
import { readWithReconnect } from "../src/lib/publication-read";
test("short connection failures retry once, query errors and persistent failures surface", async () => {
  let calls = 0;
  const drop = new Error("Connection terminated unexpectedly");
  assert.equal(
    await readWithReconnect(async () => {
      if (++calls === 1) throw drop;
      return 42;
    }),
    42,
  );
  assert.equal(calls, 2);
  calls = 0;
  await assert.rejects(
    readWithReconnect(async () => {
      calls++;
      throw new Error("bad statement");
    }),
    /bad statement/,
  );
  assert.equal(calls, 1);
  calls = 0;
  await assert.rejects(
    readWithReconnect(async () => {
      calls++;
      throw drop;
    }),
    /terminated/,
  );
  assert.equal(calls, 2);
});
