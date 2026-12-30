(() => {
  const root = document.getElementById("tenstone");
  const kind = root.querySelector("#ts-kind");
  const scent = root.querySelector("#ts-scent");
  function update() {
    root.querySelectorAll("article[data-kind]").forEach((card) => {
      card.hidden = Boolean(kind.value && card.dataset.kind !== kind.value);
      const link = card.querySelector(".ts-order");
      const extra = scent.value ? "\n+ " + scent.value : "";
      link.href =
        "https://wa.me/971503764345?text=" +
        encodeURIComponent(link.dataset.stone + extra);
    });
  }
  kind.addEventListener("change", update);
  scent.addEventListener("change", update);
  update();
})();
