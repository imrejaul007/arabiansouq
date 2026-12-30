const families = {
  "Spicy gourmand amber": "عنبر حلو بالتوابل",
  "Dry woody amber": "عنبر خشبي جاف",
  "Resinous incense woods": "أخشاب وبخور راتنجي",
  "Fresh aromatic floral": "زهري عطري منعش",
  "Floral woody amber": "عنبر خشبي زهري",
  "Mineral marine musk": "مسك بحري معدني",
  "Warm gourmand": "حلو دافئ",
  "Fresh aromatic": "عطري منعش",
  "Dark woody": "خشبي داكن",
  "Fruity floral": "زهري فاكهي",
  "Aquatic citrus": "حمضيات مائية",
  "Creamy gourmand": "حلو كريمي",
  "Tropical fruity": "فاكهي استوائي",
  "Amber oud": "عود وعنبر",
  "Floral amber": "عنبر زهري",
  "Warm woods": "أخشاب دافئة",
  "Fragrance duo": "ثنائي عطور",
  "Warm amber": "عنبر دافئ",
  "Fresh woods": "أخشاب منعشة",
  "Citrus gourmand": "حمضيات حلوة",
  "Gift box concept": "تصوّر لعلبة هدايا",
};
export const familyLabel = (family, ar) =>
  ar ? (families[family] ?? family) : family;

function connectFilters() {
  const form = document.getElementById("scent-filter");
  const cards = [...document.querySelectorAll("#scents a")];
  const ar = document.documentElement.lang === "ar";
  const normalize = (value) =>
    value
      .normalize("NFKD")
      .toLowerCase()
      .replace(/\boudh?\b|العود|عود/gu, " oud ")
      .replace(/[\p{M}ـ]/gu, "")
      .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  function update() {
    const terms = normalize(form.elements.keyword.value).split(/\s+/);
    let count = 0;
    for (const card of cards) {
      const words = normalize(card.dataset.key);
      card.hidden = Boolean(
        (form.elements.house.value &&
          card.dataset.house !== form.elements.house.value) ||
        (form.elements.pack.value &&
          card.dataset.pack !== form.elements.pack.value) ||
        !terms.every((term) => words.includes(term)),
      );
      if (!card.hidden) count++;
    }
    document.getElementById("scent-count").textContent = count
      ? (ar ? "النتائج: " : "Results: ") + count + " / " + cards.length
      : ar
        ? "لا توجد نتائج. جرّب إزالة أحد الفلاتر."
        : "No matches. Try clearing a filter.";
  }
  form.addEventListener("input", update);
  form.addEventListener("reset", () => setTimeout(update, 0));
  form.addEventListener("submit", (event) => event.preventDefault());
  window.addEventListener("pageshow", update);
  update();
}
export function fragranceDiscovery({ items, ar, esc, t, url }) {
  const select = (field, index, label) =>
    "<label>" +
    label +
    ' <select name="' +
    field +
    '"><option value="">' +
    t("All", "الكل") +
    "</option>" +
    [...new Set(items.map((row) => row[index]))]
      .map((x) => "<option>" + esc(x) + "</option>")
      .join("") +
    "</select></label>";
  const cards = items
    .map(
      ([id, b, n, size, family, rowNotes]) =>
        '<a data-key="' +
        esc(
          [b, n, size, family, familyLabel(family, true), rowNotes].join(" "),
        ) +
        '" data-house="' +
        esc(b) +
        '" data-pack="' +
        esc(size) +
        '" href="' +
        url(id) +
        '"><small>' +
        esc(b) +
        "</small><bdi>" +
        esc(n) +
        "</bdi> · <bdi>" +
        esc(size) +
        "</bdi><small>" +
        esc(familyLabel(family, ar)) +
        "</small></a>",
    )
    .join("");
  return (
    '<form id="scent-filter" style="display:flex;flex-wrap:wrap;align-items:end;gap:12px"><label>' +
    t("Name or fragrance family", "الاسم أو العائلة العطرية") +
    ' <input type="search" name="keyword" maxlength="100"></label>' +
    select("house", 1, t("Brand", "العلامة")) +
    select("pack", 3, t("Size", "الحجم")) +
    '<button type="reset">' +
    t("Clear filters", "مسح الفلاتر") +
    '</button></form><p id="scent-count" role="status"></p><div class="tiles" id="scents">' +
    cards +
    "</div><script>(" +
    connectFilters.toString() +
    ")()</script>"
  );
}
