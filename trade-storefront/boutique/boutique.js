const $ = (s) => document.querySelector(s),
  dlg = $("dialog"),
  get = (k) => JSON.parse(localStorage.getItem("asq-" + k) || "[]"),
  set = (k, v) => localStorage.setItem("asq-" + k, JSON.stringify(v));
let ar = document.documentElement.lang === "ar",
  favorites = get("favorites"),
  bag = get("bag"),
  slide = 0,
  lang,
  cats;
const t = (x, y) => (ar ? y : x),
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
const icons = {
  eye: "M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12Z",
  logo: "M1 22h34M5 19Q2 9 18 1Q34 9 31 19M9 19Q6 12 18 5Q30 12 27 19M13 19Q11 14 18 9Q25 14 23 19M18 13v6",
  heart: "M12 21 3 12C-3 3 8 0 12 7C16 0 27 3 21 12Z",
  search: "M17 17l5 5M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0",
  bag: "M4 7h16l1 15H3zM8 10V6a4 4 0 0 1 8 0v4",
  menu: "M2 5h20M2 12h20M2 19h20",
  chat: "M3 21l1-5a10 10 0 1 1 4 4zM8 8q0 6 8 8l1-2-3-1-1 1-3-3 1-1-1-3Z",
  close: "M4 4l16 16M4 20 20 4",
};
function icon(k) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 ' +
    (k === "logo" ? 36 : 24) +
    ' 24"><path d="' +
    icons[k] +
    '"/></svg>'
  );
}
const route = document.body.dataset.route;
function path(key, arabic = ar) {
  const suffix = arabic ? "-ar" : "";
  if (key === "home") return arabic ? "ar.html" : "index.html";
  if (key.startsWith("p/")) return key.slice(2) + suffix + ".html";
  return (key === "all" ? "shop" : key) + suffix + ".html";
}
const logo =
    '<a class="logo" dir="ltr" href="' +
    path("home") +
    '">' +
    icon("logo") +
    "Arabian SouQ<small>DUBAI · FRAGRANCE &amp; GIFTS</small></a>",
  wa = "https://wa.me/971503764345",
  aed = (n) =>
    "AED " +
    (n / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
function head() {
  lang = ar ? "ar" : "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  cats = {
    all: t("Shop all", "تسوق الكل"),
    perfume: t("Perfumes", "العطور"),
    oud: t("Oud & Incense", "العود والبخور"),
    fragrance: t("Attars", "الدهون العطرية"),
    gifts: t("Gifting", "الهدايا"),
    fashion: t("Fashion", "الأزياء"),
    jewellery: t("Jewellery", "المجوهرات"),
  };
  const nav = Object.keys(cats)
    .map((k) => '<a href="' + path(k) + '">' + cats[k] + "</a>")
    .join("");
  const count = bag.reduce((n, v) => n + v.q, 0);
  const otherLocale =
    path(route, !ar) +
    (typeof window !== "undefined" &&
    (route.startsWith("p/") || route === "search")
      ? location.search
      : "");
  const language = `<a class="language" hreflang="${ar ? "en" : "ar"}" data-file="${esc(path(route, !ar))}" href="${esc(otherLocale)}">${t("العربية", "English")}</a>`;
  const search = `<a aria-label="${t("Search", "بحث")}" href="${path("search")}">${icon("search")}</a>`;
  const cart = `<button aria-label="${t("Bag", "السلة")}" onclick="drawer('bag')">${icon("bag")}<span class="desktop">${t("Shopping Cart", "سلة التسوق")}</span><sup>${count}</sup></button>`;
  const saved = `<a aria-label="${t("Favourites", "المفضلة")}" href="${path("saved")}">${icon("heart")}<span class="desktop">${t("Favourites", "المفضلة")}</span></a>`;
  $("header").innerHTML =
    `<div class="bar">${t("Order via WhatsApp · Dubai", "اطلب عبر واتساب · دبي")}</div>
  <div class="mast"><div class="mobile"><button aria-label="${t("Menu", "القائمة")}" onclick="drawer('menu')">${icon("menu")}</button>${search}</div>
  ${logo}
  <div class="utility"><div class="toptools"><a href="${wa}">${t("Reach us on WhatsApp", "تواصل عبر واتساب")}</a>${language}<span>AED</span><form action="${path("search")}"><input name="q" aria-label="${t("Search", "بحث")}" placeholder="${t("Search", "بحث")}"><button aria-label="Submit search">${icon("search")}</button></form></div>
  <div class="actions">${cart}${saved}</div></div></div><nav>${nav}</nav>`;
  $("footer").innerHTML = footerHTML(nav);
  if (typeof window !== "undefined") updateFooter();
}
function updateFooter() {
  const wide = window.matchMedia("(min-width: 851px)").matches;
  document.querySelectorAll(".footgrid h3 button").forEach((b) => {
    b.disabled = wide;
    b.setAttribute("aria-expanded", String(wide));
  });
}
function footerHTML(nav) {
  return `<div class="footgrid"><div><h3><button type="button" aria-expanded="true" onclick="toggleFooter(this)">${t("Shop", "تسوق")}</button></h3>${nav}</div><div><h3><button type="button" aria-expanded="true" onclick="toggleFooter(this)">${t("Customer service", "خدمة العملاء")}</button></h3>${["delivery", "returns", "privacy", "terms", "contact"].map((k) => '<a href="' + path(k) + '">' + support[k][lang][0] + "</a>").join("")}<a href="https://trade-enquiries.work848984.chatgpt.site/${lang}/arabiansouq#tracking">${t("Track a trade enquiry", "تتبع طلب التجارة")}</a></div><div><h3><button type="button" aria-expanded="true" onclick="toggleFooter(this)">${t("Trade & gifting", "الهدايا والتجارة")}</button></h3>${[
    ["range", "Wholesale enquiries", "طلبات الجملة"],
    ["plan", "Gift calculator", "حاسبة الهدايا"],
    ["perfumes", "Compare fragrances", "مقارنة العطور"],
    ["quote-list", "Request a quote", "اطلب عرض سعر"],
    ["help", "Buyer questions", "أسئلة المشترين"],
  ]
    .map(
      ([id, en, arab]) =>
        '<a href="' + path("buyers") + "#" + id + '">' + t(en, arab) + "</a>",
    )
    .join(
      "",
    )}<a href="${wa}" dir="ltr">WhatsApp +971 50 376 4345</a></div></div><section class="concierge"><div><h3>${t("Gift advice", "استشارة لاختيار الهدية")}</h3><p>${t("Tell us the occasion and your budget. Ask for a current photo, price and delivery estimate before you order.", "أخبرنا بالمناسبة وميزانيتك واطلب صورة حديثة والسعر وموعد التوصيل قبل الطلب.")}</p><form action="${wa}" method="get"><input name="text" required maxlength="600" aria-label="${t("Gift enquiry", "استفسار عن هدية")}" placeholder="${t("Your question", "اكتب سؤالك")}"><button type="submit">${t("WhatsApp", "واتساب")}</button></form></div><div class="help-links"><strong>Arabian SouQ</strong><span>${t("Dubai, United Arab Emirates", "دبي، الإمارات العربية المتحدة")}</span><a href="${wa}" dir="ltr">+971 50 376 4345</a><a href="${path("delivery")}">${t("Shipping & delivery", "الشحن والتوصيل")}</a><a href="${path("returns")}">${t("Orders & returns", "الطلبات والإرجاع")}</a></div></section><div class="copyline"><a href="${path(route, !ar)}">${t("العربية", "English")}</a> · © Arabian SouQ · Dubai · AED</div>`;
}
function badge(p, o) {
  return o.art || p.photoRole === "AI concept" || p.house
    ? t("Illustration", "صورة توضيحية")
    : p.photoRole === "Supplier product photo"
      ? ""
      : t("Reference", "صورة مرجعية");
}
function price(o) {
  return o.priceFils
    ? t("Est. ", "تقديري ") + aed(o.priceFils)
    : t("Price on request", "السعر عند الطلب");
}
function photo(p, o, large = false) {
  const id = large ? 'id="product"' : 'loading="lazy"';
  if (p.tile)
    return `<span ${id} class="scent" style="${p.tile}" role="img" aria-label="${esc(p.name[lang])}"></span>`;
  return `<img ${id} src="${o.art || o.image}" alt="${esc(p.name[lang])}">`;
}
function grid(list, matching = () => true) {
  return (
    '<div class="grid">' +
    list
      .map((p) => {
        const i = items.indexOf(p),
          o = p.options.find(matching) || p.options[0],
          b = badge(p, o);
        return `<div class="card"><a href="${p[lang]}${o === p.options[0] ? "" : "?sku=" + encodeURIComponent(o.sku)}"><div class="pic">${photo(p, o)}${b ? "<small>" + b + "</small>" : ""}</div><span class="kicker">${p.house || cats[p.category]}</span><h3>${esc(p.name[lang])}</h3><p>${p.options.length > 1 ? t("From ", "ابتداءً من ") : ""}${price(o)}</p></a><button class="quick" onclick="${p.options.length > 1 ? "quick" : "single"}(${i},${p.options.indexOf(o)})">${p.options.length > 1 ? t("Choose options", "اختر الخيارات") : t("Add to cart", "أضف للسلة")}</button><button class="preview" aria-haspopup="dialog" aria-label="${t("Quick view", "عرض سريع")} · ${esc(p.name[lang])}" onclick="quick(${i},${p.options.indexOf(o)})">${icon("eye")}</button><button aria-label="${t("Save", "حفظ")} · ${esc(p.name[lang])}" aria-pressed="${favorites.includes(i)}" class="${favorites.includes(i) ? "liked" : ""}" onclick="love(${i},this)">${icon("heart")}</button></div>`;
      })
      .join("") +
    "</div>"
  );
}
function love(i, b) {
  favorites = favorites.includes(i)
    ? favorites.filter((n) => n !== i)
    : [...favorites, i];
  set("favorites", favorites);
  b.classList.toggle("liked");
  b.setAttribute("aria-pressed", String(favorites.includes(i)));
  if (route === "saved") render();
  head();
}
function campaign(n) {
  slide = n;
  let [image, k, title, cat] = [
    [
      "hero",
      t("Arabian SouQ • Gift collection", "مجموعة الهدايا"),
      t("The Art <br><em>of Gifting</em>", "فنّ الإهداء"),
      "gifts",
    ],
    [
      "perfume",
      t("The fragrance collection", "مجموعة العطور"),
      t("A Signature <br><em>Scent</em>", "عطرك المميز"),
      "perfume",
    ],
    [
      "architecture",
      t("Oud & incense", "العود والبخور"),
      t("A Warm <br><em>Welcome</em>", "أصالة الضيافة"),
      "oud",
    ],
  ][n];
  $(".hero").innerHTML =
    `<img src="${image}.webp" alt="" fetchpriority="high"><div class="copy"><span class="kicker">${k}</span><h1>${title}</h1><a class="btn" href="${path(cat)}">${t("Shop the collection", "تسوق المجموعة")}</a></div><div class="dots">${[0, 1, 2].map((i) => '<button class="' + (i === n ? "on" : "") + '" aria-label="Campaign ' + (i + 1) + '" onclick="campaign(' + i + ')"><i></i></button>').join("")}</div>`;
}
function section(title, k, ids) {
  return `<section class="wrap carousel"><div class="line"><h2>${title}</h2><div class="controls"><button aria-label="Previous" onclick="moveRow(this,-1)">‹</button><button aria-label="Next" onclick="moveRow(this,1)">›</button><a class="under" href="${path(k)}">${t("View all", "عرض الكل")}</a></div></div>${grid(ids.map((i) => items[i]))}</section>`;
}
function render() {
  head();
  const main = $("main");
  if (route.startsWith("p/"))
    detail(items.findIndex((p) => p.id === route.slice(2)));
  else if (route === "cart" || route === "saved") {
    const title =
      route === "cart"
        ? t("Your cart", "سلة التسوق")
        : t("Favourites", "المفضلة");
    main.innerHTML = `<section class="wrap shopping">${crumb(title)}<h1>${title}</h1><div id="basket"></div></section>`;
    if (typeof window !== "undefined") {
      if (route === "cart") drawer("bag", true);
      else
        $("#basket").innerHTML = favorites.length
          ? grid(favorites.map((i) => items[i]))
          : `<p>${t("Save a product using its heart icon.", "احفظ المنتج باستخدام رمز القلب.")}</p><a class="btn" href="${path("all")}">${cats.all}</a>`;
    }
  } else if (Object.hasOwn(cats, route) || route === "search") {
    main.innerHTML = `<section class="wrap listing">${crumb(cats[route] || t("Search", "بحث"))}<h1>${cats[route] || t("Search", "بحث")}</h1><div class="filter">${route === "search" ? `<h2>${t("Refine results", "تصفية النتائج")}</h2><div class="range"><label>${t("Min AED", "أدنى سعر")}<input id="low" min="0" type="number"></label><label>${t("Max AED", "أعلى سعر")}<input id="high" min="0" type="number"></label></div><button id="reset">${t("Clear all", "مسح الكل")}</button>` : ""}<input type="search" placeholder="${t("Search products or SKU", "ابحث بالاسم أو الرمز")}" aria-label="Search products"><select aria-label="Category">${Object.keys(
      cats,
    )
      .map(
        (k) =>
          '<option value="' +
          k +
          '" ' +
          (k === route ? "selected" : "") +
          ">" +
          cats[k] +
          "</option>",
      )
      .join(
        "",
      )}</select><select aria-label="Sort">${[t("Featured", "مختارات"), t("Price low to high", "الأقل سعراً"), t("Price high to low", "الأعلى سعراً"), t("Name", "الاسم")].map((x) => "<option>" + x + "</option>").join("")}</select></div><output aria-live="polite"></output><div id="results"></div></section>`;
    const field = $(".filter input[type=search]"),
      cat = $(".filter select"),
      sort = $(".filter select:last-child");
    function within(o) {
      if (route !== "search") return true;
      const min = $("#low").value,
        max = $("#high").value;
      if (!min && !max) return true;
      return (
        o.priceFils != null &&
        o.priceFils >= Math.round(Number(min) * 100) &&
        (!max || o.priceFils <= Math.round(Number(max) * 100))
      );
    }
    function filter() {
      const norm = (x) =>
        x
          .normalize("NFKD")
          .toLowerCase()
          .replace(/[\p{M}ـ]/gu, "")
          .replace(/oudh/g, "oud");
      const list = items.filter(
        (p) =>
          (cat.value === "all" || p.category === cat.value) &&
          (route !== "search" || p.options.some(within)) &&
          norm(
            [
              p.name.en,
              p.name.ar,
              p.house,
              ...p.options.map((o) => o.sku),
            ].join(" "),
          ).includes(norm(field.value.trim())),
      );
      if (sort.selectedIndex === 3)
        list.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
      else if (sort.selectedIndex)
        list.sort((a, b) => {
          let x = a.options.find(within).priceFils,
            y = b.options.find(within).priceFils;
          return !x || !y
            ? Number(!x) - Number(!y)
            : (x - y) * (sort.selectedIndex === 1 ? 1 : -1);
        });
      $("output").textContent = list.length + t(" products", " منتج");
      if (route === "search") {
        const q = field.value.trim();
        $(".listing h1").textContent =
          list.length +
          t(" results", " نتيجة") +
          (q ? t(" for “", " عن «") + q + t("”", "»") : "");
      }
      $("#results").innerHTML = list.length
        ? grid(list, within)
        : `<p>${t("No matches. Try another product name or category.", "لا توجد نتائج. جرّب اسماً أو فئة أخرى.")}</p>`;
    }
    cat.value = route === "search" ? "all" : route;
    if (route === "search" && typeof window !== "undefined")
      field.value = new URLSearchParams(location.search).get("q") || "";
    field.oninput = sort.onchange = cat.onchange = filter;
    if (route === "search" && typeof window !== "undefined") {
      const low = $("#low"),
        high = $("#high");
      low.oninput = high.oninput = filter;
      $("#reset").onclick = () => {
        low.value = high.value = field.value = "";
        cat.value = "all";
        sort.selectedIndex = 0;
        filter();
      };
    }
    filter();
  } else if (route === "home") {
    main.innerHTML =
      '<section class="hero"></section>' +
      section(
        t("The SouQ Edit", "مختارات السوق"),
        "all",
        [20, 72, 61, 86, 78, 18, 88, 28, 47, 89],
      ) +
      `<div class="pair">${["fashion", "jewellery"].map((k) => '<a href="' + path(k) + '" style="background-image:linear-gradient(transparent,#0007),url(' + k + '.webp)"><h2>' + cats[k] + "</h2></a>").join("")}</div>` +
      section(
        t("Oud & Attars", "العود والدهون العطرية"),
        "fragrance",
        [42, 68, 44, 41, 55, 40, 52, 54],
      ) +
      section(
        t("Perfume gifts", "هدايا العطور"),
        "perfume",
        [93, 88, 73, 83, 92, 76, 85, 87],
      );
    campaign(slide);
  }
}
function detail(i) {
  const p = items[i],
    o = p.options[0];

  $("main").innerHTML =
    `<section class="wrap pdp">${crumb(esc(p.name[lang]), p.category)}<div class="detail"><div class="gallery"><button type="button" class="zoom" aria-label="${t("Enlarge image", "تكبير الصورة")}" onclick="zoomPhoto()">${photo(p, o, true)}</button><div class="views">${thumbs(p, o)}</div></div><article><h1>${esc(p.name[lang])}</h1><p><strong>${t("Product details", "تفاصيل المنتج")}</strong></p><p>${esc(p.info[lang])}</p><p>${p.house ? t("Brand", "العلامة") : t("Collection", "المجموعة")} · <a href="${path(p.category)}">${p.house || cats[p.category]}</a></p><label>${t("Option", "الخيار")}<select id="choice">${p.options.map((v, j) => '<option value="' + j + '">' + esc(v.label[lang]) + " · " + price(v) + "</option>").join("")}</select></label><label>${t("Quantity", "الكمية")}</label><div class="stepper"><button aria-label="Decrease" onclick="step(-1)">−</button><input aria-label="${t("Quantity", "الكمية")}" required id="qty" type="number" value="1" min="1" max="9999"><button aria-label="Increase" onclick="step(1)">+</button></div><p id="amount">${price(o)}</p><button class="btn" id="add">${t("Add to cart", "أضف للسلة")}</button><a class="btn ghost" id="direct" href="${order([{ i, j: 0, q: 1 }])}" target="_blank" rel="noopener">${t("Order via WhatsApp", "اطلب عبر واتساب")}</a><small>${terms()}</small><a id="proof" class="terms" rel="noopener" target="_blank" href="${proof(p, o)}">${t("Request a current photo and final price", "اطلب صورة حديثة والسعر النهائي")}</a><a class="terms" href="${path("terms")}">${t("Terms & conditions", "شروط الطلب")}</a></article></div><section class="description"><h2>${t("Description", "الوصف")}</h2><p>${esc(p.info[lang])}</p><p>${p.options.map((v) => esc(v.label[lang]) + " · " + price(v)).join(" &nbsp; / &nbsp; ")}</p><a href="${path("delivery")}">${t("Shipping & delivery", "الشحن والتوصيل")}</a></section></section>${section(
      t("You may also like", "قد يعجبك أيضاً"),
      p.category,
      items
        .map((v, n) => n)
        .filter((n) => n !== i && items[n].category === p.category)
        .slice(0, 4),
    )}`;
  if (typeof window !== "undefined") bindDetail(i);
}
function bindDetail(i, root = document) {
  const $ = (s) => root.querySelector(s);
  const p = items[i];
  const q = $("#qty"),
    sel = $("#choice"),
    line = () => ({ i, j: +sel.value, q: q.valueAsNumber });
  let displayed;
  function update() {
    const v = p.options[sel.value];
    if (displayed !== v && !p.tile && !p.gallery) {
      displayed = v;
      $("#product").src = v.art || v.image;
      $("#product").alt = p.name[lang] + " · " + v.label[lang];
      if ($(".views")) $(".views").innerHTML = thumbs(p, v);
    }
    if ($(".fullProduct"))
      $(".fullProduct").href = p[lang] + "?sku=" + encodeURIComponent(v.sku);
    if ($("#proof"))
      $("#proof").href = proof(p, v, q.checkValidity() ? line().q : 1);
    $("#amount").textContent = q.checkValidity()
      ? price({ ...v, units: line().q, priceFils: v.priceFils * line().q })
      : "";
    if (q.checkValidity()) $("#direct").href = order([line()]);
    else $("#direct").removeAttribute("href");
  }
  sel.onchange = q.oninput = update;
  update();
  $("#add").onclick = () => {
    if (!q.reportValidity()) return;
    let b = bag.find((v) => v.i === i && v.j === line().j);
    if (b) b.q = Math.min(9999, b.q + line().q);
    else bag.push(line());
    saveBag();
  };
}
function terms() {
  return t(
    "We confirm the exact item, stock, price and delivery on WhatsApp before accepting your order.",
    "نؤكد المنتج والتوفر والسعر والتوصيل عبر واتساب قبل قبول طلبك.",
  );
}
function order(lines, city = "") {
  return (
    wa +
    "?text=" +
    encodeURIComponent(
      [
        t(
          "Arabian SouQ — Please confirm my order",
          "السوق العربي — يرجى تأكيد طلبي",
        ),
        ...lines.map(({ i, j, q }) => {
          let p = items[i],
            o = p.options[j];
          return (
            q +
            " × " +
            p.name[lang] +
            " · " +
            o.label[lang] +
            " · " +
            o.sku +
            " · " +
            price({ ...o, units: q, priceFils: o.priceFils * q })
          );
        }),
        city,
      ].join("\n"),
    )
  );
}
function saveBag() {
  set("bag", bag);
  head();
  if (route === "cart") dlg.close();
  drawer("bag", route === "cart");
}
function drawer(k, inline = false) {
  const titles = {
    heart: t("Favourites", "المفضلة"),
    menu: t("Menu", "القائمة"),
    search: t("Search", "بحث"),
    bag: t("Shopping bag", "حقيبة التسوق"),
    help: t("Ordering & delivery", "الطلب والتوصيل"),
  };
  if (!inline)
    dlg.innerHTML = `<div class="line"><h2>${titles[k]}</h2><button aria-label="${t("Close", "إغلاق")}" onclick="dlg.close()">${icon("close")}</button></div><div id="content"></div>`;
  const c = inline ? $("#basket") : $("#content");
  function row(i, j = 0) {
    const p = items[i],
      o = p.options[j];
    return `<a class="row" href="${p[lang]}">${photo(p, o)}<span>${esc(p.name[lang])}<small>${o.label[lang]} · ${price(o)}</small></span></a>`;
  }
  if (k === "menu")
    c.innerHTML =
      $("nav").innerHTML +
      '<a href="' +
      path(route, !ar) +
      '">' +
      t("العربية", "English") +
      "</a>" +
      "<button onclick=\"drawer('heart')\">" +
      titles.heart +
      "</button>";
  if (k === "help")
    c.innerHTML = "<p>" + terms() + '</p><a href="' + wa + '">WhatsApp</a>';
  if (k === "heart")
    c.innerHTML =
      favorites.map((i) => row(i)).join("") ||
      "<p>" +
        t(
          "Use the heart to save your favourites.",
          "اضغط على القلب لحفظ المفضلة.",
        ) +
        "</p>";
  if (k === "search") {
    c.innerHTML =
      '<input autofocus type="search" placeholder="' +
      t("Product, brand or SKU", "المنتج أو العلامة أو الرمز") +
      '"><div></div>';
    const field = c.querySelector("input");
    field.oninput = () => {
      const query = field.value.trim().toLowerCase();
      c.querySelector("div").innerHTML =
        items
          .map((p, i) =>
            [
              p.name.en,
              p.name.ar,
              p.house,
              cats[p.category],
              ...p.options.map((o) => o.sku),
            ]
              .join(" ")
              .toLowerCase()
              .includes(query)
              ? row(i)
              : "",
          )
          .join("") || t("No results", "لا توجد نتائج");
    };
    field.oninput();
  }
  if (k === "bag") {
    let total = 0,
      unknown = false;
    c.innerHTML = bag
      .map(({ i, j, q }, n) => {
        let value = items[i].options[j].priceFils;
        if (value) total += value * q;
        else unknown = true;
        return (
          row(i, j) +
          `<div class="line"><button aria-label="Decrease" onclick="change(${n},-1)">−</button>${q}<button aria-label="Increase" onclick="change(${n},1)">+</button><button onclick="change(${n},-${q})">${t("Remove", "حذف")}</button></div>`
        );
      })
      .join("");
    if (!bag.length)
      c.innerHTML =
        "<p>" +
        t("Your cart is empty", "سلتك فارغة") +
        '</p><a href="' +
        path("all") +
        '">' +
        t("Continue shopping", "متابعة التسوق") +
        "</a>";
    else {
      c.innerHTML += `<p>${unknown ? t("Total on request", "المجموع عند الطلب") : t("Estimated subtotal ", "المجموع التقديري ") + aed(total)}</p><label>${t("Delivery city & country", "مدينة ودولة التوصيل")}<input maxlength="100"></label><a target="_blank" rel="noopener" class="btn" href="${order(bag)}">WhatsApp</a><small>${terms()}</small>`;
      c.querySelector("input").oninput = (e) =>
        (c.querySelector(".btn").href = order(bag, e.target.value));
    }
  }
  if (k === "bag" && !inline)
    c.insertAdjacentHTML(
      "beforeend",
      '<a class="cartlink" href="' +
        path("cart") +
        '">' +
        t("View cart", "عرض السلة") +
        "</a>",
    );
  if (!inline && !dlg.open) dlg.showModal();
  if (k === "search") c.querySelector("input").focus();
}
function change(n, d) {
  bag[n].q = Math.min(9999, bag[n].q + d);
  if (!bag[n].q) bag.splice(n, 1);
  saveBag();
}
dlg.onclick = (e) => {
  if (e.target.closest("a")) dlg.close();
};
function moveRow(button, direction) {
  const row = button.closest("section").querySelector(".grid");
  let delta = (ar ? -1 : 1) * direction;
  if (
    delta * row.scrollLeft >= 0 &&
    Math.abs(row.scrollLeft) + row.clientWidth >= row.scrollWidth - 2
  )
    row.scrollTo({ left: 0 });
  else if (!row.scrollLeft && direction < 0)
    row.scrollTo({ left: (ar ? -1 : 1) * row.scrollWidth });
  else
    row.scrollBy({
      left:
        delta *
        (row.firstElementChild.offsetWidth +
          parseFloat(getComputedStyle(row).columnGap)),
    });
}
function quick(i, selected = 0) {
  const p = items[i],
    o = p.options[selected];
  dlg.innerHTML = `<div class="line"><h2>${esc(p.name[lang])}</h2><button aria-label="${t("Close", "إغلاق")}" onclick="dlg.close()">${icon("close")}</button></div>${photo(p, o, true)}<small>${badge(p, o)}</small><label>${t("Option", "الخيار")}<select id="choice">${p.options.map((v, j) => '<option value="' + j + '">' + esc(v.label[lang]) + " · " + price(v) + "</option>").join("")}</select></label><label>${t("Quantity", "الكمية")}<input type="number" min="1" max="9999" value="1" id="qty" required></label><p id="amount"></p><button class="btn" id="add">${t("Add to cart", "أضف للسلة")}</button><a id="direct" target="_blank" rel="noopener">WhatsApp</a><a class="fullProduct" href="${p[lang]}">${t("View details", "التفاصيل")}</a><small>${terms()}</small>`;
  dlg.querySelector("#choice").selectedIndex = selected;
  bindDetail(i, dlg);
  dlg.showModal();
}

if (typeof window !== "undefined") {
  head();
  window
    .matchMedia("(min-width: 851px)")
    .addEventListener("change", updateFooter);
  if (Object.hasOwn(cats, route) || ["cart", "saved", "search"].includes(route))
    render();
  if (route.startsWith("p/")) {
    const index = items.findIndex((p) => p.id === route.slice(2));
    const sku = new URLSearchParams(location.search).get("sku");
    const j = items[index].options.findIndex((o) => o.sku === sku);
    if (j >= 0) $("#choice").selectedIndex = j;
    bindDetail(index, $("main"));
  }
  document.querySelectorAll("button[aria-pressed]").forEach((b) => {
    const index = items.findIndex(
      (p) => p[lang] === b.parentNode.querySelector("a").getAttribute("href"),
    );
    b.classList.toggle("liked", favorites.includes(index));
    b.setAttribute("aria-pressed", String(favorites.includes(index)));
  });
  if (
    route === "home" &&
    [
      "#perfumes",
      "#range",
      "#plan",
      "#help",
      "#buying",
      "#quote-list",
    ].includes(location.hash)
  )
    location.replace(path("buyers") + location.hash);
}

function step(n) {
  const q = $("#qty");
  n > 0 ? q.stepUp() : q.stepDown();
  q.dispatchEvent(new Event("input"));
}
function single(i) {
  const old = bag.find((v) => v.i === i && v.j === 0);
  if (old) old.q = Math.min(old.q + 1, 9999);
  else bag.push({ i, j: 0, q: 1 });
  saveBag();
}
function crumb(label, cat) {
  return `<div class="crumb"><a href="${path("home")}">${t("Home", "الرئيسية")}</a> ‹ ${cat ? '<a href="' + path(cat) + '">' + cats[cat] + "</a> ‹ " : ""}<span>${label}</span>${!cat && Object.hasOwn(cats, route) && route !== "all" ? '<button class="toggle" aria-expanded="false" onclick="filters(this)">' + t("Filter & sort", "تصفية وترتيب") + "</button>" : ""}</div>`;
}

function filters(button) {
  const visible = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!visible));
  document.querySelector(".listing .filter").style.display = visible
    ? "none"
    : "grid";
}

function proof(p, o, q = 1) {
  const message = t(
    "Please send a current product and packaging photo, confirm stock, pack size and the final price.",
    "يرجى إرسال صورة حديثة للمنتج والتغليف وتأكيد التوفر وحجم العبوة والسعر النهائي.",
  );
  return (
    wa +
    "?text=" +
    encodeURIComponent(
      [message, p.name[lang], q + " × " + o.label[lang], o.sku].join("\n"),
    )
  );
}
function thumbs(p, o) {
  const files = o.views || p.gallery || [];
  const concept = t("AI illustration", "تصور بالذكاء الاصطناعي");
  const caption = (i) => (o.art && i === 0 ? concept : p.caption[lang]);
  const buttons = files
    .map(
      (file, i) =>
        `<button type="button" onclick="showPhoto(this)" data-caption="${esc(caption(i))}" aria-label="${esc(caption(i))} · ${i + 1}" aria-current="${i === 0}"><img src="${file}" alt=""></button>`,
    )
    .join("");
  return (
    (buttons ? '<div class="thumbs">' + buttons + "</div>" : "") +
    '<small aria-live="polite">' +
    esc(caption(0)) +
    "</small>"
  );
}
function showPhoto(btn) {
  const gallery = btn.closest(".gallery");
  gallery
    .querySelectorAll(".thumbs button")
    .forEach((b) => b.setAttribute("aria-current", String(b === btn)));
  const img = gallery.querySelector("#product");
  img.src = btn.querySelector("img").src;
  img.alt = btn.getAttribute("aria-label");
  gallery.querySelector(".views small").textContent = btn.dataset.caption;
}
function zoomPhoto() {
  const img = $("#product");
  dlg.innerHTML = `<div class="line"><h2>${esc(img.alt)}</h2><button aria-label="${t("Close", "إغلاق")}" onclick="dlg.close()">${icon("close")}</button></div><img class="largePhoto" src="${img.src}" alt="${esc(img.alt)}">`;
  dlg.showModal();
}

function toggleFooter(button) {
  button.setAttribute(
    "aria-expanded",
    String(button.getAttribute("aria-expanded") !== "true"),
  );
}

// Keep search and refinement controls available without pushing mobile results down.
if (typeof window !== "undefined" && route === "search") {
  const panel = $(".listing .filter");
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "refine-toggle";
  trigger.setAttribute("aria-expanded", "false");
  panel.id = "refine-panel";
  trigger.setAttribute("aria-controls", panel.id);
  trigger.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M4 6h18l-7 8v6l-4 2v-8Z" fill="none" stroke="currentColor"/></svg>';
  trigger.append(t("Search & filter", "البحث والتصفية"));
  panel.before(trigger);
  function expand(open) {
    trigger.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector("input[type=search]").focus({ preventScroll: true });
    else trigger.focus();
  }
  trigger.onclick = () => expand(trigger.getAttribute("aria-expanded") !== "true");
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && trigger.offsetWidth) expand(false);
  });
  $(".listing h1").setAttribute("aria-live", "polite");
}

if (typeof window !== "undefined" && ["returns", "delivery", "terms", "privacy"].includes(route)) {
  const article = $(".support article");
  const headings = {
    returns: t("Changes and delivery issues", "تعديل الطلب ومشكلات التوصيل"),
    delivery: t("Before you confirm delivery", "قبل تأكيد التوصيل"),
    terms: t("Product details and quotations", "تفاصيل المنتج وعروض الأسعار"),
    privacy: t("Browser storage and WhatsApp", "بيانات المتصفح وواتساب"),
  };
  const title = document.createElement("h2");
  title.textContent = headings[route];
  const list = document.createElement("ul");
  article.querySelectorAll("p").forEach((p) => {
    const item = document.createElement("li");
    item.append(p);
    list.append(item);
  });
  article.querySelector("h1").after(title, list);
  const nav = document.createElement("nav");
  nav.className = "care-links";
  nav.setAttribute("aria-label", t("Related policies", "سياسات ذات صلة"));
  for (const key of Object.keys(headings)) {
    if (key === route) continue;
    const link = document.createElement("a");
    link.href = path(key);
    link.textContent = support[key][lang][0];
    nav.append(link);
  }
  article.append(nav);
}

if (typeof window !== "undefined" && route.startsWith("p/")) {
  const gallery = $(".gallery");
  const views = gallery.querySelector(".views");
  const controls = document.createElement("div");
  controls.className = "photo-controls";
  controls.innerHTML = '<span dir="ltr" aria-live="polite"></span><button type="button">‹</button><button type="button">›</button>';
  const [prev, next] = controls.querySelectorAll("button");
  prev.setAttribute("aria-label", t("Previous photo", "الصورة السابقة"));
  next.setAttribute("aria-label", t("Next photo", "الصورة التالية"));
  gallery.querySelector(".zoom").after(controls);
  function refreshPhotos(delta = 0) {
    const photos = [...views.querySelectorAll(".thumbs button")];
    controls.hidden = photos.length < 2;
    if (controls.hidden) return;
    const current = photos.findIndex(btn => btn.getAttribute("aria-current") === "true");
    const index = (Math.max(0, current) + delta + photos.length) % photos.length;
    const button = photos[index];
    if (delta) showPhoto(button);
    controls.querySelector("span").textContent = (index + 1) + " / " + photos.length;
    const strip = button.parentElement;
    const offset = button.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    if (offset < 0 || offset + button.offsetWidth > strip.clientWidth)
      strip.scrollBy({left: offset - (strip.clientWidth - button.offsetWidth) / 2});
  }
  prev.onclick = () => refreshPhotos(-1);
  next.onclick = () => refreshPhotos(1);
  gallery.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      refreshPhotos((e.key === "ArrowRight") !== ar ? 1 : -1);
    }
  });
  new MutationObserver(() => refreshPhotos()).observe(views, {
    childList: true, attributes: true, subtree: true, attributeFilter: ["aria-current"]
  });
  refreshPhotos();
}

if (typeof window !== "undefined" && $(".care-links")) {
  const steps = {
    returns: [
      ["Changing a request", "تعديل الطلب"],
      ["Send the original order reference, the option you selected and the change you need. For a gift, include any correction to the delivery date or personal message.", "أرسل رقم الطلب الأصلي والخيار الذي اخترته والتعديل المطلوب. إذا كان الطلب هدية، اذكر أي تعديل على موعد التوصيل أو نص الإهداء."],
      ["If an item arrived damaged or incomplete, photograph the outer parcel, the inside packaging and the affected item. Cover personal details on any label.", "إذا وصل المنتج تالفاً أو ناقصاً، صوّر الطرد من الخارج والتغليف الداخلي والمنتج المتضرر. أخفِ بياناتك الشخصية على الملصق."],
      ["Before sending anything back, ask which items to include, how to pack them and whether collection is available in your city.", "قبل إعادة أي قطعة، اسأل عن القطع المطلوب إعادتها وطريقة تغليفها وإمكانية استلامها من مدينتك."]
    ],
    delivery: [
      ["Planning a gift delivery", "ترتيب توصيل هدية"],
      ["Tell us the city, the date of the occasion and the latest acceptable arrival date. Mention any engraving, gift wrapping or individual recipient names.", "أخبرنا بالمدينة وتاريخ المناسبة وآخر موعد مناسب للاستلام. اذكر أي نقش أو تغليف خاص أو أسماء للمستلمين."],
      ["For multiple destinations, list the number of parcels per city. Ask for separate estimates for preparation, transit and delivery charges.", "عند الشحن لعدة وجهات، اذكر عدد الطرود لكل مدينة واطلب تقديراً منفصلاً لمدة التجهيز والنقل ورسوم التوصيل."],
      ["For international requests, confirm that the exact perfume or oud can travel on the proposed route before finalising your selection.", "للطلبات الدولية، تحقق من إمكانية شحن العطر أو العود المحدد عبر المسار المقترح قبل اعتماد اختيارك."]
    ],
    terms: [
      ["Checking a quotation", "مراجعة عرض السعر"],
      ["Compare the product name, quantity and size with your bag. For a set, request a list of every included piece and the volume of each bottle.", "طابق اسم المنتج والكمية والمقاس مع محتويات السلة. للمجموعات، اطلب قائمة بكل قطعة وسعة كل زجاجة."],
      ["For jewellery paired with perfume, the Indian catalogue price and the AED fragrance estimate are separate. Request a combined AED quotation with delivery.", "عند الجمع بين المجوهرات والعطر، سعر الكتالوج الهندي منفصل عن تقدير العطر بالدرهم. اطلب عرضاً شاملاً بالدرهم مع التوصيل."],
      ["Check the quote date and ask how long the price and availability remain valid. Confirm any substitution in writing.", "تحقق من تاريخ العرض واسأل عن مدة صلاحية السعر والتوفر، وأكّد أي استبدال كتابياً."]
    ],
    privacy: [
      ["Managing saved information", "إدارة البيانات المحفوظة"],
      ["On a shared device, remove unwanted items from your bag and favourites before leaving. Check both lists separately.", "إذا كنت تستخدم جهازاً مشتركاً، احذف المنتجات من السلة والمفضلة قبل المغادرة وراجع كل قائمة على حدة."],
      ["To clear both lists together, open the browser’s site settings for this storefront, clear its stored data and reload. This may remove other preferences for this site.", "لمسح القائمتين معاً، افتح إعدادات الموقع في المتصفح وامسح بياناته ثم أعد تحميل الصفحة. قد تُحذف تفضيلات أخرى للموقع."],
      ["Clearing browser data does not delete messages already sent in WhatsApp. Review the recipient, item details and destination before sending a message.", "مسح بيانات المتصفح لا يحذف الرسائل التي أُرسلت عبر واتساب. راجع المستلم وتفاصيل المنتج والوجهة قبل الإرسال."]
    ]
  };
  const [heading, ...points] = steps[route];
  const h = document.createElement("h2");
  h.textContent = t(...heading);
  const list = document.createElement("ul");
  points.forEach(pair => {
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.textContent = t(...pair);
    li.append(p);
    list.append(li);
  });
  $(".support article > ul").after(h, list);
}
