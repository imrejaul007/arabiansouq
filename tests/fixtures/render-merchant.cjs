// Run outside the react-server condition to exercise the client component's
// initial HTML. Only the CSS module loader is replaced for Node.
require.extensions[".css"] = (module) => {
  module.exports = {};
};
const { createElement: h } = require("react");
const { renderToString } = require("react-dom/server");
const { CartProvider } = require("../../src/components/cart-provider");
const { ProductDetail } = require("../../src/components/product-detail");
const props = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
process.stdout.write(
  renderToString(h(CartProvider, null, h(ProductDetail, props))),
);
