(function () {
  const grid = document.querySelector(".gal-grid");
  if (!grid) return;

  const items = [...grid.querySelectorAll(".gal-item")];
  const filters = [...document.querySelectorAll(".gal-filter")];

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const cat = btn.dataset.filter;
      items.forEach((item) => {
        const show = cat === "all" || item.dataset.cat === cat;
        item.classList.toggle("is-hidden", !show);
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ---------- Lightbox ---------- */
  const lb = document.querySelector(".lightbox");
  if (!lb) return;
  const lbImg = lb.querySelector(".lightbox__img");
  const lbCap = lb.querySelector(".lightbox__caption");
  let visible = [];
  let idx = 0;

  function open(item) {
    visible = items.filter((i) => !i.classList.contains("is-hidden"));
    idx = visible.indexOf(item);
    render();
    lb.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }
  function render() {
    const item = visible[idx];
    const img = item.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    const tag = item.querySelector(".gal-item__tag");
    const title = item.querySelector(".gal-item__title");
    lbCap.innerHTML =
      (tag ? `<span>${tag.textContent}</span> — ` : "") +
      (title ? title.textContent : "");
  }
  function close() {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }
  function step(d) {
    idx = (idx + d + visible.length) % visible.length;
    render();
  }

  items.forEach((item) => item.addEventListener("click", () => open(item)));
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  lb.querySelector(".lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
