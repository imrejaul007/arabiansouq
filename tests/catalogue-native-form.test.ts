import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// The main suite uses React Server Component conditions. Render the actual
// client component in its regular SSR runtime to check the links and form
// shipped to a browser where hydration never runs.
test("the initial catalogue HTML has a native, localized GET disclosure with the applied choices and no cursor", () => {
  const html = execFileSync(
    process.execPath,
    [
      "--import",
      "tsx",
      "-e",
      `
    const {createElement:e}=require("react"), {renderToStaticMarkup}=require("react-dom/server");
    const {AppRouterContext}=require("next/dist/shared/lib/app-router-context.shared-runtime");
    const {PathnameContext}=require("next/dist/shared/lib/hooks-client-context.shared-runtime");
    const {Catalogue}=require("./src/components/catalogue.tsx"), {browseOptions}=require("./src/lib/browse.ts");
    const options=browseOptions({type:"abaya",budget:"upto85",sort:"low",after:"old",for:"for-sister",occasion:"birthday",city:"dubai",interest:"abaya,jalabiya"});
    process.stdout.write(renderToStaticMarkup(e(AppRouterContext.Provider,{value:{}},e(PathnameContext.Provider,{value:"/ar/shop"},e(Catalogue,{locale:"ar",options,products:[],brands:[],pageInfo:{hasNextPage:false,endCursor:null}})))));
  `,
    ],
    { encoding: "utf-8" },
  );
  const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] ?? "";
  assert.match(fallback, /<details><summary[^>]*>/);
  assert.match(fallback, /التصفية والترتيب/);
  assert.match(fallback, /<form action="\/ar\/shop" method="get">/);
  for (const key of [
    "q",
    "category",
    "type",
    "brand",
    "budget",
    "sort",
    "initialType",
    "initialCategory",
    "for",
    "occasion",
    "city",
    "interest",
  ])
    assert.match(fallback, new RegExp('name="' + key + '"'));
  assert.match(fallback, /<option value="upto85" selected=""/);
  assert.match(fallback, /<option value="low" selected=""/);
  assert.match(fallback, /<option value="abaya" selected=""/);
  assert.doesNotMatch(fallback, /name="after"/);
  assert.match(fallback, /<a [^>]*href="\/ar\/shop"[^>]*>مسح التصفية<\/a>/);
});
