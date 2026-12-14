// Run a built Next app against an empty catalogue. Only the generated URLs
// use the public origin. The audit itself never leaves loopback.
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { once } from "node:events";
import { createServer } from "node:net";
const probe = createServer();
probe.listen(0, "127.0.0.1");
await once(probe, "listening");
const port = String(probe.address().port);
await new Promise((resolve) => probe.close(resolve));
const base = "https://www.arabiansouq.online";
const env = {
  PATH: process.env.PATH,
  NODE_ENV: "production",
  NEXT_TELEMETRY_DISABLED: "1",
  APP_URL: base,
  NEXT_PUBLIC_SITE_URL: base,
  LAUNCH_READY: "true",
  VERCEL: "0",
  VERCEL_ENV: "",
  ADMIN_AUTH_ENABLED: "false",
  COMMERCE_CHECKOUT_ENABLED: "false",
  DATABASE_URL: "",
  STRIPE_SECRET_KEY: "",
  ADMIN_SESSION_SECRET: "",
  ADMIN_PASSWORD_HASH: "",
  CRON_SECRET: "",
};
const app = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
  { env, stdio: "inherit" },
);
const stopped = once(app, "exit");
try {
  const local = "http://127.0.0.1:" + port;
  let ready = false;
  for (let attempt = 0; attempt < 80 && app.exitCode === null; attempt++) {
    try {
      const r = await fetch(local + "/robots.txt", {
        redirect: "manual",
        signal: AbortSignal.timeout(2000),
      });
      ready = r.ok && (await r.text()).includes(base + "/sitemap.xml");
      if (ready) break;
    } catch {}
    await delay(250);
  }
  if (!ready)
    throw Error(
      "Local search release server unavailable. Run npm run build first.",
    );
  const audit = spawn(
    process.execPath,
    ["scripts/audit-public-seo.mjs", "--full", "--discovery", "--local"],
    { env: { ...env, SITE_URL: base, SEO_TEST_PORT: port }, stdio: "inherit" },
  );
  const [code] = await once(audit, "exit");
  process.exitCode = code ?? 1;
} finally {
  app.kill("SIGTERM");
  await stopped;
}
