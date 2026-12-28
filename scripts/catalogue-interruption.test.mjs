import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
const local = createRequire(import.meta.url);
function load(path, stubs = {}) {
  const src = readFileSync(new URL("../src/" + path + ".tsx", import.meta.url), "utf8");
  const out = ts.transpileModule(src, {compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},reportDiagnostics:true});
  assert.equal(out.diagnostics.length,0);
  const exports = {};
  const resolve = id => id === "react/jsx-runtime" ? local(id) : stubs[id] ?? {};
  Function("exports","require",out.outputText)(exports,resolve);
  return exports;
}
const fallback=load("components/catalogue-interruption");
const fail=async()=>{throw Error("sensitive detail")};
const mocks={
  "@/components/catalogue-interruption":fallback,
  "@/lib/catalog":{isLocale:()=>true,categories:[]},
  "@/lib/catalogue-page":{getBrowsePage:fail},
  "@/lib/brands":{getStoreBrands:fail},
  "@/lib/store-catalog":{getCatalogPage:fail},
  "@/lib/content/gift-guidebooks":{bookForScope:()=>null},
  "@/lib/db":{isDatabaseConfigured:()=>false},
};
for(const locale of ["ar","en"]) {
  const props={params:Promise.resolve({locale}),searchParams:Promise.resolve({})};
  test(locale+" shop fails closed when catalogue reads fail",async()=>{
    const shop=load("app/[locale]/shop/page",mocks);
    assert.equal((await shop.generateMetadata(props)).robots.index,false);
    const html=renderToStaticMarkup(await shop.default(props));
    assert.ok(html.includes('/'+locale+'/shop'));
    assert.ok(html.includes(locale==="ar"?"مؤقتاً":"temporarily unavailable"));
    assert.doesNotMatch(html,/sensitive detail|<form|<button/);
  });
  test(locale+" brand failures do not render prices",async()=>{
    const shop=load("app/[locale]/shop/page",{...mocks,"@/lib/catalogue-page":{getBrowsePage:async()=>({options:{},result:{}})}});
    assert.equal((await shop.default(props)).type,fallback.CatalogueInterruption);
  });
}
test("preserves framework control signals",()=>{
 const signal={digest:"NEXT_REDIRECT"};
 assert.throws(()=>fallback.catalogueUnavailable(signal),e=>e===signal);
});
for (const locale of ["ar","en"]) test(locale+" homepage disables shopping on data failure",async()=>{
 const home=load("app/[locale]/page",mocks);
 const page=await home.default({params:Promise.resolve({locale})});
 assert.equal(page.type,fallback.CatalogueInterruption);
 assert.equal(page.props.locale,locale);
});
