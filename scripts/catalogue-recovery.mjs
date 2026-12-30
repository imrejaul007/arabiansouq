import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { familyLabel } from "../trade-storefront/discovery.mjs";

const root = new URL("../public/souq-recovery/", import.meta.url);
const out = new URL("../trade-storefront/dist/", import.meta.url);
const base = "https://www.arabiansouq.online";
const env = process.env;
const demo = process.argv.includes("--test-catalogue");
async function unavailable() {
  if (demo && !env.VERCEL) return true;
  if (env.VERCEL_ENV !== "production") return false;
  if (env.SOUQ_CATALOGUE_ONLY === "true") return true;
  if (!env.DATABASE_URL || env.SOUQ_CATALOGUE_ONLY === "false") return false;
  const { Client } = await import("pg");
  const client = new Client({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 5000,
    query_timeout: 5000,
  });
  try {
    await client.connect();
    await client.query("SELECT 1");
    return false;
  } catch (error) {
    if (/exceeded (the )?quota/i.test(error.message)) return true;
    throw new Error(
      "Cannot verify production database. Check connectivity before releasing.",
    );
  } finally {
    await client.end();
  }
}
rmSync(root, { recursive: true, force: true });
if (await unavailable()) build();

function build() {
  execFileSync(
    process.execPath,
    [new URL("../trade-storefront/build.mjs", import.meta.url).pathname],
    {
      env: {
        ...env,
        TRADE_PUBLIC_ORIGIN: base,
        TRADE_APPROVED_DESK: "arabiansouq",
        PUBLIC_WHATSAPP_NUMBER: "+971503764345",
      },
    },
  );
  mkdirSync(root, { recursive: true });
  const read = (name) => readFileSync(new URL(name, out), "utf8");
  const put = (name, data) => writeFileSync(new URL(name, root), data);
  const catalog = JSON.parse(read("catalogue.json"));
  const routes = new Map();
  const topics = JSON.parse(
    readFileSync(
      new URL("../src/lib/gift-decisions.json", import.meta.url),
      "utf8",
    ),
  );
  const slugs = [
    "oud",
    "fragrance",
    "jewellery",
    "fashion",
    "wedding-gifts",
    "eid-gifts",
  ];
  for (const page of catalog.pages) {
    const l = "/" + page.lang;
    routes.set(page.home, l);
    page.services.forEach((s, i) =>
      routes.set(s.path, l + "/collections/" + slugs[i]),
    );
    for (const p of catalog.products)
      routes.set(p[page.lang], l + "/fragrances/" + p.id);
  }
  const link = (path, label) => '<a href="' + path + '">' + label + "</a>";
  const paths = [...routes.values()];
  const manifest = {};
  for (const page of catalog.pages) {
    const { lang, services } = page;
    const ar = lang === "ar";
    const t = (a, b) => (ar ? b : a);
    const home = "/" + lang;
    const answers = home + "/buying-answers";
    paths.push(answers);
    const nav =
      '<nav class="sq-links">' +
      [
        link(home, "Arabian SouQ"),
        link(
          "https://arabiansouq-sourcing.work848984.chatgpt.site/" +
            t("shop", "shop-ar"),
          t("All WhatsApp orders", "كل طلبات واتساب"),
        ),
        link(answers, t("Buying questions", "أسئلة الشراء")),
        ...services.map((s) => link(routes.get(s.path), s.name)),
      ].join(" ") +
      "</nav>";
    const qa = (i) =>
      "<section><h2>" +
      t(...topics[i]) +
      "</h2><p>" +
      t(...topics[i].slice(2)) +
      "</p></section>";
    const cards = (ids) =>
      ids
        .map((id) => catalog.products.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => link(routes.get(p[lang]), p.name + " · " + p.size))
        .join(" / ");
    const alt = ar ? "en" : "ar";
    const title = t(
      "Arabian gifts and oud buying questions",
      "أسئلة شراء العود والهدايا العربية",
    );
    const delivery = t(
      "Can my gift reach Abu Dhabi by Friday?",
      "هل تصل هديتي إلى أبوظبي قبل الجمعة؟",
    );
    const detail = t(
      "Include the city, postcode if available, quantity and required arrival date. Request written confirmation of stock, dispatch and delivery separately. Country selection alone does not guarantee shipping.",
      "أرسل المدينة والرمز البريدي إن وجد والكمية وموعد الوصول المطلوب. اطلب تأكيد المخزون وموعد الشحن وموعد التسليم كتابةً. اختيار البلد لا يضمن التوصيل.",
    );
    page.answers = answers;
    page.questions = [
      ...page.questions,
      ...topics.map(([en, arabic, a, b], index) => ({
        question: t(en, arabic),
        answer: t(a, b),
        url: base + routes.get(services[index].path),
      })),
      { question: delivery, answer: detail, url: base + answers },
    ];
    const hub =
      '<!doctype html><html lang="' +
      lang +
      '" dir="' +
      t("ltr", "rtl") +
      '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      title +
      ' | Arabian SouQ</title><meta name="description" content="' +
      detail +
      '"><link rel="canonical" href="' +
      base +
      answers +
      '">' +
      ["en", "ar"]
        .map(
          (l) =>
            '<link rel="alternate" hreflang="' +
            l +
            '" href="' +
            base +
            "/" +
            l +
            '/buying-answers">',
        )
        .join("") +
      '</head><body><main class="desk">' +
      link("/" + alt + "/buying-answers", t("العربية", "English")) +
      "<h1>" +
      title +
      "</h1>" +
      services
        .map((s, i) => qa(i) + link(routes.get(s.path), s.name))
        .join("") +
      "<h2>" +
      delivery +
      "</h2><p>" +
      detail +
      "</p>" +
      link(
        home + "#quote-list",
        t("Prepare a quote request", "حضّر طلب عرض سعر"),
      ) +
      "</main></body></html>";
    for (const [file, path] of [...routes, ["hub", answers]]) {
      if (path !== home && !path.startsWith(home + "/")) continue;
      let html = file === "hub" ? hub : read(file);
      for (const [name, url] of routes) {
        html = html
          .replaceAll(base + "/" + name, base + url)
          .replaceAll('"' + name + '"', '"' + url + '"')
          .replaceAll('"' + name + "#", '"' + url + "#");
      }
      html = html
        .replaceAll('"' + base + '/"', '"' + base + '/en"')
        .replaceAll('"catalogue.json"', '"/souq-recovery/catalogue.json"')
        .replaceAll("hero.webp", "/souq-recovery/hero.webp");
      html = html.replace(
        "alt.href=alt.getAttribute('data-file')+'?'+qs",
        "alt.href=alt.getAttribute('data-file')+(qs.get('dest')?'?'+qs:'')",
      );
      const i = services.findIndex((s) => s.path === file);
      const product = catalog.products.find((p) => p[lang] === file);
      let extra = "";
      if (i >= 0) {
        extra = qa(i);
        if ([1, 4, 5].includes(i))
          extra += cards(
            i === 1
              ? ["whiff-theory-whiff-her", "nayelor-petal-rush"]
              : ["just-us-couples-gift-box", "whiff-theory-whiff-couple"],
          );
      }
      if (product) {
        const family = familyLabel(product.family, ar);
        const answer =
          product.house +
          " · " +
          product.name +
          " — " +
          family +
          " · " +
          product.size;
        extra =
          "<h2>" +
          t(
            "What size and scent family are listed?",
            "ما الحجم والعائلة العطرية المذكوران؟",
          ) +
          "</h2><p>" +
          answer +
          "</p>" +
          link(home + "/collections/fragrance", services[1].name);
        html = html.replace(
          /<title>.*?<\/title>/,
          "<title>" + answer + " | Arabian SouQ</title>",
        );
      }
      const parent = home + "/collections/fragrance";
      const crumbs = [
        home,
        ...(product ? [parent] : []),
        ...(path === home ? [] : [path]),
      ].map((item, j) => ({
        "@type": "ListItem",
        position: j + 1,
        item: base + item,
        name:
          j === 0
            ? "Arabian SouQ"
            : product && item === parent
              ? services[1].name
              : product?.name || services[i]?.name || title,
      }));
      const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs,
      };
      if (i === 1) {
        extra +=
          "<h2>" +
          t("Compare fragrances by house", "قارن العطور حسب العلامة") +
          "</h2>";
        for (const house of new Set(catalog.products.map((p) => p.house))) {
          extra +=
            "<h3>" +
            house +
            "</h3><p>" +
            cards(
              catalog.products
                .filter((p) => p.house === house)
                .map((p) => p.id),
            ) +
            "</p>";
        }
      }
      if (i === 0)
        extra +=
          "<p>" +
          link(
            home + "/collections/fragrance",
            t(
              "Compare perfume sprays and fragrance families",
              "قارن العطور والعائلات العطرية",
            ),
          ) +
          "</p>";
      const defaultURL = base + "/ar" + path.slice(3);
      html = html.replace(
        "</head>",
        '<link rel="alternate" hreflang="x-default" href="' +
          defaultURL +
          '"></head>',
      );
      const tracking = `<script>if(location.pathname.includes("/fragrances/"))(window.dataLayer=window.dataLayer||[]).push({event:"view_item",locale:document.documentElement.lang,path:location.pathname});document.addEventListener("click",function(e){const a=e.target.closest("a");if(!a)return;const u=new URL(a.href,location.href);const event=u.hostname==="wa.me"?"whatsapp_click":u.origin===location.origin&&u.pathname.includes("/fragrances/")?"select_item":null;if(event)(window.dataLayer=window.dataLayer||[]).push({event,locale:document.documentElement.lang,path:location.pathname,item:u.hostname==="wa.me"?null:u.pathname})});document.addEventListener("submit",function(e){if(e.target.closest("#quote-list"))(window.dataLayer=window.dataLayer||[]).push({event:"quote_start",path:location.pathname})})</script>`;
      html = html
        .replace(
          "</head>",
          '<style>*{box-sizing:border-box}.sq-links{display:flex;flex-wrap:wrap;gap:8px 18px;padding:16px 0;border-block:1px solid #956d5055;margin:20px auto}.sq-links a{color:inherit;padding:9px 0}body{overflow-wrap:anywhere}.desk{max-width:1100px;margin:auto;padding:20px;font:16px/1.6 system-ui;color:#4a1d25}.desk a{color:inherit}#quote-list select{min-width:0;max-width:100%}:focus-visible{outline:3px solid #a65616;outline-offset:3px}</style><script type="application/ld+json">' +
            JSON.stringify(schema) +
            "</script></head>",
        )
        .replace(
          "</main>",
          '<div class="desk">' + extra + nav + "</div></main>",
        )
        .replace("</body>", tracking + "</body>");
      const dest = path.slice(1).replaceAll("/", "_") + ".html";
      manifest[path] = dest;
      put(dest, html);
    }
    page.home = home;
    page.services.forEach((s) => (s.path = routes.get(s.path)));
  }
  for (const p of catalog.products)
    for (const l of ["ar", "en"]) p[l] = routes.get(p[l]);
  for (const p of catalog.products) {
    p.links = { en: base + p.en, ar: base + p.ar };
    p.familyAr = familyLabel(p.family, true);
    p.orderMode = "enquiry_only";
  }
  put("catalogue.json", JSON.stringify(catalog));
  put("hero.webp", readFileSync(new URL("hero.webp", out)));
  put("routes.json", JSON.stringify(manifest));
  put(
    "sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => "<url><loc>" + base + p + "</loc></url>").join("") +
      "</urlset>",
  );
  put(
    "robots.txt",
    "User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /souq-recovery/*.html\nSitemap: " +
      base +
      "/sitemap.xml\n",
  );
}
