import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const value = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
};
// Accept the managed preview's Vite-compatible flags and translate for Next.js.
const host = value("--host", value("--hostname", "0.0.0.0"));
const port = value("--port", process.env.PORT || "3000");
if (
  !host ||
  !/^\d{1,5}$/.test(port) ||
  Number(port) < 1 ||
  Number(port) > 65535
)
  throw new Error("Invalid development host or port");
const child = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "dev",
    "--webpack",
    "--hostname",
    host,
    "--port",
    port,
  ],
  { stdio: "inherit", env: process.env },
);
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code || 0));
