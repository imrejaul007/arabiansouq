// Exercise the production event handlers without sending orders or requiring a browser.
const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const source =
  fs.readFileSync(process.argv[2] + "/items.js", "utf8") +
  "\n" +
  fs.readFileSync(__dirname + "/boutique.js", "utf8");
for (const lang of ["en", "ar"]) {
  const nodes = {};
  const select = (key) =>
    (nodes[key] ??= {
      value: "",
      innerHTML: "",
      selectedIndex: 0,
      valueAsNumber: 3,
      checkValidity() {
        return this.valueAsNumber > 0;
      },
      removeAttribute(name) {
        delete this[name];
      },
      querySelector: select,
      showModal() {},
    });
  const ctx = {
    document: {
      body: { dataset: { route: "search" } },
      documentElement: { lang },
      querySelector: select,
    },
    localStorage: { getItem: () => null },
  };
  vm.runInNewContext(source + "\nrender();globalThis.catalog=items", ctx);
  assert.equal(ctx.catalog.length, 94);
  let total = 0;
  for (const [i, p] of ctx.catalog.entries()) {
    for (const [j, o] of p.options.entries()) {
      select("#choice").value = String(j);
      ctx.quick(i, j);
      assert.equal(select("#choice").selectedIndex, j);
      const draft = decodeURIComponent(select("#direct").href);
      assert(draft.includes(o.sku) && draft.includes("3 ×"));
      assert(
        select(".fullProduct").href.endsWith(
          "?sku=" + encodeURIComponent(o.sku),
        ),
      );
      if (o.priceFils)
        assert(
          draft.includes(
            ((3 * o.priceFils) / 100).toLocaleString("en-US", {
              minimumFractionDigits: 2,
            }),
          ),
        );
      select("#qty").valueAsNumber = 0;
      select("#qty").oninput();
      assert.equal(select("#direct").href, undefined);
      select("#qty").valueAsNumber = 3;
      if (o.priceFils) {
        select("#low").value = select("#high").value = String(
          o.priceFils / 100,
        );
        select(".filter input[type=search]").oninput();
        const result = select("#results").innerHTML;
        const first = p.options.findIndex((v) => v.priceFils === o.priceFils);
        assert(result.includes('onclick="quick(' + i + "," + first + ')"'));
        if (first > 0)
          assert(
            result.includes(
              p[lang] + "?sku=" + encodeURIComponent(p.options[first].sku),
            ),
          );
      }
      total++;
    }
  }
  assert.equal(total, 161);
  console.log(lang, total, "option checks passed");
}
