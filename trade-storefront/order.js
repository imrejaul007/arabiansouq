for (const box of document.querySelectorAll(".asq-order")) {
  const option = box.querySelector("select"),
    qty = box.querySelector("input[type=number]"),
    city = box.querySelector("input[type=text]"),
    link = box.querySelector("a"),
    status = box.querySelector("small[role]"),
    note = status.textContent;
  function refresh() {
    const photo = option.selectedOptions[0].dataset.photo;
    if (photo) document.querySelector(".asq-feature img").src = photo;
    const total = box.querySelector("[data-estimate]");
    if (total) total.textContent = "";
    if (!qty.validity.valid) {
      link.removeAttribute("href");
      status.textContent =
        document.documentElement.lang === "ar"
          ? "أدخل عدداً صحيحاً من ١ إلى ٩٩٩٩"
          : "Enter a whole quantity from 1 to 9999.";
      return;
    }
    status.textContent = note;
    if (total) {
      const amount =
        Number(option.selectedOptions[0].dataset.fils) * qty.valueAsNumber;
      total.textContent =
        total.dataset.estimate +
        " · AED " +
        (amount / 100).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
    }
    const message =
      box.dataset.msg +
      option.value +
      "\n" +
      box.dataset.qty +
      ": " +
      qty.value +
      "\n" +
      (total ? total.textContent + "\n" : "") +
      box.dataset.city +
      ": " +
      (city.value.trim() || "…");
    link.href =
      "https://wa.me/971503764345?text=" + encodeURIComponent(message);
  }
  box.addEventListener("input", refresh);
  box.addEventListener("change", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
}
const search = document.querySelector("#asq-find");
if (search) {
  const norm = (s) =>
    s
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[\p{M}ـ]/gu, "")
      .replace(/oudh/g, "oud");
  function filter() {
    let n = 0;
    for (const section of document.querySelectorAll("main section")) {
      let visible = 0;
      for (const a of section.querySelectorAll("a")) {
        a.hidden = !norm(
          (a.dataset.skus || "") +
            " " +
            a.innerText +
            " " +
            a.textContent +
            " " +
            section.querySelector("h2").textContent,
        ).includes(norm(search.value.trim()));
        if (!a.hidden) {
          visible++;
          n++;
        }
      }
      section.hidden = !visible;
    }
    document.querySelector("output").textContent = n + " / 94";
  }
  search.addEventListener("input", filter);
  window.addEventListener("pageshow", filter);
  filter();
}
