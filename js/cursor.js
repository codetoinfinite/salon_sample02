(function () {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  let mx = innerWidth / 2,
    my = innerHeight / 2,
    rx = mx,
    ry = my;

  window.addEventListener(
    "mousemove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      if (!document.body.classList.contains("cursor-ready")) {
        document.body.classList.add("cursor-ready");
      }
    },
    { passive: true }
  );

  function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  const hoverSel = 'a, button, .svc-card, .gal-item, input, select, textarea, [data-cursor="hover"]';
  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(hoverSel)) ring.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest(hoverSel)) ring.classList.remove("is-hover");
  });
  document.addEventListener("mousedown", () => ring.classList.add("is-down"));
  document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
  document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-ready"));
  document.addEventListener("mouseenter", () => document.body.classList.add("cursor-ready"));

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Magnetic buttons ---- */
  if (!reduce) {
    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = 0.32;
      const max = 10;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * strength;
        const dy = (e.clientY - (r.top + r.height / 2)) * strength;
        const cx = Math.max(-max, Math.min(max, dx));
        const cy = Math.max(-max, Math.min(max, dy));
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "translate3d(0,0,0)";
      });
    });
  }

  /* ---- Reveal-list cursor-following image ---- */
  if (!reduce) {
    document.querySelectorAll(".reveal-list").forEach((list) => {
      const img = list.querySelector(".reveal-list__img") || (() => {
        const i = document.createElement("img");
        i.className = "reveal-list__img";
        i.alt = "";
        i.setAttribute("aria-hidden", "true");
        document.body.appendChild(i);
        return i;
      })();
      let tx = 0, ty = 0, cx = 0, cy = 0, raf = null, active = false;
      function tick() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        img.style.transform = `translate3d(${cx - img.offsetWidth / 2}px, ${cy - img.offsetHeight / 2}px, 0) scale(${active ? 1 : 0.95})`;
        raf = requestAnimationFrame(tick);
      }
      list.querySelectorAll(".reveal-list__item").forEach((item) => {
        const src = item.getAttribute("data-img");
        if (!src) return;
        item.addEventListener("mouseenter", () => {
          img.src = src;
          active = true;
          img.classList.add("is-visible");
          if (!raf) tick();
        });
        item.addEventListener("mouseleave", () => {
          active = false;
          img.classList.remove("is-visible");
        });
      });
      list.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
      });
    });
  }
})();
