// Pre-render the same storefront templates used for interactive updates.
const fs = require("node:fs"),
  vm = require("node:vm");
const source =
  fs.readFileSync(process.argv[2] + "/items.js", "utf8") +
  "\n" +
  fs.readFileSync(__dirname + "/boutique.js", "utf8");
const script = new vm.Script(
  source + "\nrender();globalThis.category=cats[route];",
);
let result = {};
for (const [filename, route, lang] of JSON.parse(fs.readFileSync(0, "utf8"))) {
  const nodes = {};
  const select = (key) =>
    (nodes[key] ??= {
      innerHTML: "",
      value: "",
      selectedIndex: 0,
      checkValidity: () => true,
    });
  const ctx = {
    document: {
      body: { dataset: { route } },
      documentElement: { lang },
      querySelector: select,
    },
    localStorage: { getItem: () => null },
  };
  script.runInNewContext(ctx);
  let body = select("main")
    .innerHTML.replace(
      '<section class="hero"></section>',
      () => '<section class="hero">' + select(".hero").innerHTML + "</section>",
    )
    .replace(
      '<div id="results"></div>',
      () => '<div id="results">' + select("#results").innerHTML + "</div>",
    );
  result[filename] = [
    select("header").innerHTML,
    body,
    select("footer").innerHTML,
    ctx.category,
  ];
}
process.stdout.write(JSON.stringify(result));
