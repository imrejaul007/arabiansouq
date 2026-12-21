import { spawn } from "node:child_process";
import { readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

// Never inherit merchant or deployment credentials into tests. Integration
// tests create their own disposable PostgreSQL instances and payment fixtures.
const runtimeVariables = new Set([
  "PATH",
  "PATHEXT",
  "SYSTEMROOT",
  "WINDIR",
  "COMSPEC",
  "HOME",
  "USERPROFILE",
  "APPDATA",
  "LOCALAPPDATA",
  "TMPDIR",
  "TMP",
  "TEMP",
  "LANG",
  "LC_ALL",
  "LC_CTYPE",
  "TZ",
  "TERM",
  "NO_COLOR",
  "FORCE_COLOR",
  "CI",
]);
const testEnvironment = Object.fromEntries(
  Object.entries(process.env).filter(([name]) =>
    runtimeVariables.has(name.toUpperCase()),
  ),
);
Object.assign(testEnvironment, {
  NODE_ENV: "test",
  ADMIN_AUTH_ENABLED: "false",
  COMMERCE_CHECKOUT_ENABLED: "false",
  LAUNCH_READY: "false",
});

const projectDirectory = fileURLToPath(new URL("../", import.meta.url));
const tests = (await readdir(new URL("../tests/", import.meta.url)))
  .filter((name) => /^[A-Za-z0-9_-]+\.test\.ts$/.test(name))
  .sort()
  .map((name) => `tests/${name}`);
if (!tests.length) throw new Error("No test files were found.");

// Several suites each launch PostgreSQL in WebAssembly. Run one suite at a time to bound peak memory use on CI and small build machines.
const child = spawn(
  process.execPath,
  [
    // The disposable PostgreSQL engine uses WebAssembly. Parallel re-compilation
    // intermittently aborts Node 24 in UnregisterWasmAllocation on small hosts.
    // Limit only the isolated test workers, leaving the production runtime alone.
    "--wasm-num-compilation-tasks=1",
    "--no-wasm-tier-up",
    "--conditions=react-server",
    "--import",
    "tsx",
    "--test",
    "--test-concurrency=1",
    ...tests,
  ],
  {
    cwd: projectDirectory,
    env: testEnvironment,
    stdio: "inherit",
    shell: false,
  },
);
child.once("error", () => {
  console.error("The isolated test process could not start.");
  process.exitCode = 1;
});
child.once("exit", (code) => {
  process.exitCode = code ?? 1;
});
