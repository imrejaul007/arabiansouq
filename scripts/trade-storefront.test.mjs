import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  copyFileSync,
  readFileSync,
  rmSync,
  existsSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

test("trade storefront has reciprocal bilingual enquiry routes and keeps previews private", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "souq-trade-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const file of ["build.mjs", "discovery.mjs", "quote.mjs"])
    copyFileSync(
      new URL("../trade-storefront/" + file, import.meta.url),
      join(dir, file),
    );

  const read = (name) => readFileSync(join(dir, "dist", name), "utf8");
  for (const origin of [
    "https://shop.example.org",
    "https://test.chatgpt.site",
    "",
  ]) {
    const live = Boolean(origin);
    execFileSync(process.execPath, ["build.mjs"], {
      cwd: dir,
      env: live
        ? {
            PUBLIC_WHATSAPP_NUMBER: "+971500000000",
            TRADE_PUBLIC_ORIGIN: origin,
            TRADE_APPROVED_DESK: "arabiansouq",
          }
        : {},
    });
    const { pages, products, payments } = JSON.parse(read("catalogue.json"));
    assert.equal(payments, false);
    assert.ok(products.length > 0);
    assert.deepEqual(
      pages.map((x) => x.lang),
      ["en", "ar"],
    );
    const paths = new Set();
    for (const { lang, home, services, destinations } of pages) {
      assert.equal(new Set(destinations).size, 196);
      const html = read(home);
      assert.ok(html.includes('id="scent-filter"'));
      const targets = [
        home,
        ...services.map((s) => s.path),
        ...products.map((p) => p[lang]),
      ];
      for (const path of targets) {
        assert.ok(!paths.has(path), path);
        paths.add(path);
        const page = read(path);
        assert.ok(page.includes('lang="' + lang + '"'));
        assert.ok(
          page.includes(live ? 'content="index,follow"' : "noindex"),
          path,
        );
        if (live) {
          assert.ok(
            page.includes(
              'rel="canonical" href="' +
                origin +
                "/" +
                (path === "index.html"
                  ? ""
                  : origin.endsWith(".chatgpt.site")
                    ? path.replace(/\.html$/, "")
                    : path) +
                '"',
            ),
            path,
          );
          for (const l of ["en", "ar"])
            assert.ok(page.includes('hreflang="' + l + '"'));
        }
        if (products.some((p) => p[lang] === path))
          assert.equal(page.includes("https://wa.me/971500000000?text="), live);
        if (path === home || products.some((p) => p[lang] === path)) {
          assert.equal(page.includes('id="quote-list"'), live);
          if (live)
            assert.match(page, /data-to="https:\/\/wa.me\/971500000000"/);
          if (path !== home)
            assert.equal(
              products.filter((p) => page.includes('href="' + p[lang] + '"'))
                .length,
              3,
            );
        }
        if (path !== home) {
          assert.ok(html.includes('href="' + path + '"'), path);
          assert.ok(page.includes("/" + lang + "/arabiansouq#prepare"), path);
          assert.equal(
            (page.match(/<option value="[A-Z]{2}">/g) || []).length,
            196,
          );
        }
      }
    }
    assert.equal(existsSync(join(dir, "dist", "sitemap.xml")), live);
    if (live)
      assert.equal(read("sitemap.xml").match(/<loc>/g).length, paths.size);
  }
});

import { quoteText } from "../trade-storefront/quote.mjs";
test("multi-product requests use pack counts and reject unknown, fractional and invalid lines", () => {
  const labels = { a: "A · 2 × 30 ml", b: "B · 50 ml", c: "C", d: "D", e: "E" };
  const lines = { a: 2, b: 3, c: 1.5, d: -2, e: 10000, bad: 1 };
  assert.equal(quoteText(lines, labels, "", false), "");
  assert.equal(quoteText({ bad: 1 }, labels, "AE", false), "");
  assert.equal(
    quoteText(lines, labels, "Dubai", false),
    "Please confirm availability, price and delivery time to Dubai\n2 × A · 2 × 30 ml\n3 × B · 50 ml\nTotal packs: 5",
  );
  assert.match(
    quoteText(lines, labels, "الإمارات", true),
    /إجمالي العبوات: 5$/,
  );
});
