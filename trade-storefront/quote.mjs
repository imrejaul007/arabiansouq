export function quoteText(lines, labels, country, ar) {
  const rows = Object.entries(lines).filter(
    ([id, n]) =>
      Object.hasOwn(labels, id) && Number.isInteger(n) && n >= 1 && n <= 9999,
  );
  if (!rows.length || !country) return "";
  return [
    ar
      ? "أرجو تأكيد التوفر والسعر ومدة التوصيل إلى " + country
      : "Please confirm availability, price and delivery time to " + country,
    ...rows.map(([id, n]) => n + " × " + labels[id]),
    (ar ? "إجمالي العبوات: " : "Total packs: ") +
      rows.reduce((sum, [, n]) => sum + n, 0),
  ].join("\n");
}
function startQuote(format) {
  const box = document.getElementById("quote-list");
  const find = (s) => box.querySelector(s);
  const form = find("form"),
    sku = find("[name=sku]"),
    qty = find("[name=units]"),
    country = find("[name=country]"),
    list = find("ul"),
    summary = find("output"),
    draft = find("textarea"),
    link = find("a");
  const source = document.querySelector("select[name=dest]");
  const ar = document.documentElement.lang === "ar",
    t = (en, arabic) => (ar ? arabic : en);
  const labels = Object.fromEntries(
    [...sku.options].map((o) => [o.value, o.textContent]),
  );
  const key = "arabiansouq.enquiry.v1";
  const lines = Object.create(null);
  country.replaceChildren(...[...source.options].map((o) => o.cloneNode(true)));
  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) || "{}");
      for (const id of Object.keys(lines)) delete lines[id];
      for (const [id, n] of Object.entries(saved.lines || {}))
        if (
          Object.hasOwn(labels, id) &&
          Number.isInteger(n) &&
          n > 0 &&
          n <= 9999
        )
          lines[id] = n;
      if ([...country.options].some((o) => o.value === saved.country))
        country.value = saved.country;
    } catch {}
  }
  restore();
  function render() {
    list.replaceChildren();
    let total = 0;
    for (const [id, n] of Object.entries(lines)) {
      total += n;
      const li = document.createElement("li"),
        remove = document.createElement("button");
      li.textContent = n + " × " + labels[id] + " ";
      remove.type = "button";
      remove.textContent = t("Remove", "حذف");
      remove.setAttribute("aria-label", remove.textContent + " " + labels[id]);
      remove.onclick = () => {
        delete lines[id];
        render();
        sku.focus();
      };
      li.append(remove);
      list.append(li);
    }
    summary.textContent = total
      ? t("Total packs: ", "إجمالي العبوات: ") +
        total +
        (country.value ? "" : t(" · Choose a destination", " · اختر الوجهة"))
      : t(
          "Add a fragrance to start a request.",
          "أضف عطراً لبدء طلب عرض السعر.",
        );
    const text = format(
      lines,
      labels,
      country.value ? country.selectedOptions[0].textContent : "",
      ar,
    );
    draft.value = text;
    draft.hidden = !text;
    link.hidden = !text;
    if (text) link.href = link.dataset.to + "?text=" + encodeURIComponent(text);
    else link.removeAttribute("href");
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({ lines, country: country.value }),
      );
    } catch {
      find("small").textContent = t(
        "Keep this page open. Your browser cannot save this list.",
        "أبقِ الصفحة مفتوحة. لا يستطيع المتصفح حفظ القائمة.",
      );
    }
  }
  const setQty = () => {
    qty.value = lines[sku.value] || 1;
  };
  sku.onchange = setQty;
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return;
    lines[sku.value] = qty.valueAsNumber;
    render();
  };
  country.onchange = render;
  find("[data-clear]").onclick = () => {
    for (const id of Object.keys(lines)) delete lines[id];
    country.value = "";
    setQty();
    render();
  };
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      restore();
      setQty();
      render();
    }
  });
  setQty();
  render();
  box.hidden = false;
}
export function quotePanel(items, phone, t, esc, current = "") {
  if (!/^\+[1-9]\d{7,14}$/.test(phone ?? "")) return "";
  const options = items
    .map(
      ([id, b, n, size]) =>
        '<option value="' +
        esc(id) +
        '" ' +
        (id === current ? "selected" : "") +
        ">" +
        esc([b, n, size].join(" · ")) +
        "</option>",
    )
    .join("");
  return `<section id="quote-list" hidden aria-labelledby="quote-heading"><style>
 #quote-list{margin-block:28px;padding:clamp(14px,3vw,30px);border:1px solid #956d5055;border-radius:12px;background:#f8efe5;color:#4a1d25}
 #quote-list form{display:flex;align-items:end;gap:12px;flex-wrap:wrap;margin-block:16px}
 #quote-list label{display:grid;gap:4px;max-width:100%}
 #quote-list select,#quote-list input{width:100%;background:white;color:#4a1d25}
 #quote-list button,#quote-list a{background:#4a1d25;color:white;padding:12px 16px;border-radius:6px;text-decoration:none}
 #quote-list li{margin-block:10px}#quote-list li button,#quote-list [data-clear]{background:transparent;color:inherit;border:0;text-decoration:underline}
 #quote-list textarea{width:100%;font:inherit;background:white;color:inherit;margin-block:12px;padding:12px}
 #quote-list output,#quote-list small{display:block;margin-block:10px}
 </style><h2 id="quote-heading">${t("Request a quote for several fragrances", "اطلب عرض سعر لعدة عطور")}</h2>
 <p>${t("Choose the number of packs for each fragrance. Selecting it again replaces its quantity.", "حدّد عدد العبوات لكل عطر. اختيار العطر مرة أخرى يستبدل الكمية السابقة.")}</p>
 <form><label>${t("Fragrance", "العطر")}<select name="sku">${options}</select></label><label>${t("Packs", "العبوات")}<input name="units" type="number" min="1" max="9999" step="1" required value="1"></label><button>${t("Add or update", "إضافة أو تعديل")}</button></form>
 <ul></ul><label>${t("Delivery country", "بلد التسليم")}<select name="country"></select></label>
 <output role="status"></output><textarea readonly rows="5" hidden aria-label="${t("Quotation request", "طلب عرض السعر")}"></textarea>
 <a rel="noreferrer" hidden data-to="https://wa.me/${phone.slice(1)}">${t("Review in WhatsApp", "مراجعة في واتساب")}</a>
 <button type="button" data-clear>${t("Clear list", "مسح القائمة")}</button>
 <small>${t("Saved in this tab. Send the message in WhatsApp to request a quote. No stock is reserved.", "تُحفظ القائمة في هذا التبويب. أرسل الرسالة في واتساب لطلب عرض السعر. لا يتم حجز المخزون.")}</small></section><script>(${startQuote.toString()})(${quoteText.toString()})</script>`;
}
