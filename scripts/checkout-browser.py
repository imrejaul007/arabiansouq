"""From repo root run python scripts/checkout-browser.py with npm ci, Chromium and Python Playwright installed.
Uses native cart, checkout, quote signing and validation. No live orders, Stripe calls or database access.
"""
import os, shutil, socket, subprocess, tempfile, time
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import unquote

root = Path.cwd()
env = {k: os.environ[k] for k in ("PATH","HOME","TMPDIR") if k in os.environ}
env["NEXT_TELEMETRY_DISABLED"]="1"
with tempfile.TemporaryDirectory(dir=root,prefix=".checkout-test-") as folder:
 app=Path(folder)
 for name in ["package.json","tsconfig.json","next.config.ts","src/app/globals.css","src/components/checkout.tsx","src/components/checkout.module.css","src/components/cart-provider.tsx","src/components/order-access.tsx","src/components/measurement.tsx"]:
  (app/name).parent.mkdir(exist_ok=True,parents=True)
  shutil.copyfile(root/name,app/name)
 import json
 config=json.loads((app/"tsconfig.json").read_text())
 config["include"]=["next-env.d.ts","src/app/**/*.ts","src/app/**/*.tsx",".next/types/**/*.ts"]
 (app/"tsconfig.json").write_text(json.dumps(config))
 shutil.copytree(root/"src/lib",app/"src/lib")
 fixtures={
'src/app/layout.tsx':'''export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
''',
'src/app/fixture.ts':'''import { products } from "@/lib/catalog";
export const id = "20000000-0000-4000-8000-000000000001";
export const item = {
  ...products[0],
  slug: "test-majlis",
  id: "10000000-0000-4000-8000-000000000001",
  sample: false,
  name: { en: "Majlis", ar: "مجلس" },
  variants: [
    {
      ...products[0].variants[0],
      id,
      commerceVariantId: id,
      label: { en: "50 ml", ar: "٥٠ مل" },
      price: 100,
      available: true,
    },
  ],
};
''',
'src/app/api/commerce/[action]/route.ts':'''import { item, id } from "../../../fixture";
import { calculateQuote, signQuote, verifyQuote } from "@/lib/commerce/quote";
import { parseQuoteInput, parseCheckoutInput } from "@/lib/commerce/validation";
export function GET() {
  return Response.json({ products: [item], missingHandles: [] });
}
export async function POST(req: Request) {
  if (req.headers.get("x-test-interrupt")) return Response.json({code:"PROVIDER_UNAVAILABLE"},{status:503});
  const body = await req.json();
  const data = req.url.endsWith("/quote")
    ? parseQuoteInput(body)
    : parseCheckoutInput(body);
  const country =
    "country" in data ? data.country : data.shippingAddress.country;
  if (country !== "AE")
    return Response.json({ code: "SHIPPING_UNAVAILABLE" }, { status: 409 });
  const q = calculateQuote(
    [
      {
        variantId: id,
        productId: item.id,
        sku: "TEST",
        productName: item.name,
        variantLabel: item.variants[0].label,
        unitPriceMinor: 10000,
        quantity: data.lines[0].quantity,
      },
    ],
    {
      enabled: true,
      policiesApproved: true,
      currency: "AED",
      shippingZones: [{ country: "AE", feeMinor: 1000 }],
      taxRateBps: 500,
      taxShipping: false,
    },
    country,
  );
  const key = "local-sandbox-only-1234567890123456789";
  if ("country" in data)
    return Response.json({ quote: q, quoteToken: signQuote(q, key) });
  verifyQuote(data.quoteToken, q, key);
  const token = "x".repeat(43);
  return Response.json({
    orderId: id,
    orderNumber: "ASQ-100",
    status: "pending_payment",
    accessToken: token,
    orderUrl:
      new URL(req.url).origin +
      "/" +
      data.locale +
      "/orders/" +
      id +
      "#token=" +
      token,
    checkoutUrl: "https://checkout.stripe.com/test-local-only",
  });
}
''',
'src/app/[locale]/checkout/page.tsx':'''"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { CartProvider, useCart } from "@/components/cart-provider";
import { Checkout } from "@/components/checkout";
import { item, id } from "../../fixture";
import "../../globals.css";
function View() {
  const locale = useParams().locale === "ar" ? "ar" : "en";
  const cart = useCart();
  const [enabled, setEnabled] = useState(false);
  return (
    <main className="container" dir={locale === "ar" ? "rtl" : "ltr"}>
      <button disabled={!cart.hydrated} onClick={() => cart.add(item, id, 2)}>
        Add
      </button>
      <button onClick={() => setEnabled(true)}>Enable</button>
      <Checkout
        locale={locale}
        orderOrigin="http://127.0.0.1:3281"
        enabled={enabled}
        countries={["AE", "SA"]}
      />
    </main>
  );
}
export default function Page() {
  return (
    <CartProvider>
      <View />
    </CartProvider>
  );
}
''',
 }
 for name,content in fixtures.items():
  (app/name).parent.mkdir(exist_ok=True,parents=True)
  (app/name).write_text(content)
 next_bin=root/"node_modules/.bin/next"
 subprocess.run([next_bin,"build","--webpack"],env=env,cwd=app,check=True)
 with socket.socket() as probe: probe.bind(("127.0.0.1",3281))
 server=subprocess.Popen([next_bin,"start","-H","127.0.0.1","-p","3281"],env=env,cwd=app)
 try:
  for _ in range(100):
   if server.poll() is not None: raise RuntimeError("test server exited")
   try:
    with socket.create_connection(("127.0.0.1",3281),timeout=.3): break
   except OSError: time.sleep(.1)
  else: raise TimeoutError("Next server failed to start")
  with sync_playwright() as pw:
   b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox'])
   for w in [390,1440]:
    for lang in ['en','ar']:
     p=b.new_page(viewport={'width':w,'height':900},is_mobile=w==390,has_touch=w==390)
     p.set_default_timeout(5500)
     errors=[]
     p.on('pageerror',lambda error:errors.append(str(error)))
     p.goto("http://localhost:3281/"+lang+"/checkout")
     p.get_by_text("Add",exact=True).click()
     p.locator('a[href^="https://wa.me/"]').wait_for()
     assert not p.locator('button[type=submit]').count()
     p.get_by_text("Enable",exact=True).click()
     for k,v in dict(name="Test Buyer",email="test@example.invalid",phone="+971500000000",city="Dubai",line1="Test street",giftNote="Private note").items():
      p.fill('[name='+k+']',v)
     submit=p.locator('button[type=submit]')
     p.select_option('[name=country]','SA')
     submit.click()
     p.locator('form [role=alert]').wait_for()
     p.select_option('[name=country]','AE')
     draft=unquote(p.locator('a[href^="https://wa.me/"]').get_attribute('href'))
     assert "971503764345" in draft and "2 × " in draft and "AE" in draft and all(s not in draft for s in ["test@","Private note","Dubai","Test street","+97150","Buyer"])
     with p.expect_response("**/api/commerce/quote") as quote:submit.click()
     assert quote.value.json()['quote']['totalMinor']==22000
     box=p.locator('[type=checkbox]')
     box.wait_for()
     assert not p.locator('form').evaluate('(f)=>f.checkValidity()')
     box.check()
     p.set_extra_http_headers({"x-test-interrupt":"yes"})
     with p.expect_response("**/api/commerce/checkout") as first:submit.click()
     assert first.value.status==503
     keys=[first.value.request.post_data_json["idempotencyKey"]]
     p.locator('form [role=alert]').wait_for()
     assert not p.locator('a[href^="https://wa.me/"]').count()
     p.set_extra_http_headers({})
     with p.expect_response("**/api/commerce/checkout") as checkout:submit.click()
     assert checkout.value.request.post_data_json['idempotencyKey']==keys[0]
     assert checkout.value.ok,checkout.value.text()
     p.locator('a[href^="https://checkout.stripe.com"]').wait_for()
     assert not p.locator('a[href^="https://wa.me/"]').count()
     assert not errors,errors
     assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
     print(lang,w,"OK")
     p.close()
   b.close()
 finally:
  server.terminate()
  server.wait(timeout=10)
