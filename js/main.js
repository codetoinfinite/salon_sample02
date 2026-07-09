(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lenis smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(t) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
  }

  /* ---------- Scroll progress bar ---------- */
  let prog = document.querySelector(".scroll-prog");
  if (!prog) {
    prog = document.createElement("div");
    prog.className = "scroll-prog";
    document.body.appendChild(prog);
  }
  function updateProg() {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    prog.style.transform = "scaleX(" + p + ")";
  }
  window.addEventListener("scroll", updateProg, { passive: true });
  window.addEventListener("resize", updateProg);
  updateProg();

  /* ---------- Header sticky / hide-on-scroll ---------- */
  const head = document.getElementById("siteHead");
  if (head) {
    let last = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      head.classList.toggle("is-stuck", y > 40);
      if (y > last && y > 240 && !document.body.classList.contains("menu-open")) {
        head.classList.add("is-hidden");
      } else {
        head.classList.remove("is-hidden");
      }
      last = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  if (burger && menu) {
    function toggleMenu(force) {
      const open = force !== undefined ? force : !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (lenis) open ? lenis.stop() : lenis.start();
    }
    burger.addEventListener("click", () => toggleMenu());
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => toggleMenu(false))
    );
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleMenu(false);
    });
  }

  /* ---------- Hero slideshow ---------- */
  const slides = document.querySelectorAll(".hero__slide");
  if (slides.length > 1 && !reduce) {
    let i = 0;
    setInterval(() => {
      slides[i].classList.remove("is-active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-active");
    }, 5200);
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".accordion").forEach((acc) => {
    const items = [...acc.querySelectorAll(".acc-item")];
    items.forEach((item) => {
      const trigger = item.querySelector(".acc-trigger");
      const panel = item.querySelector(".acc-panel");
      const inner = item.querySelector(".acc-panel__inner");
      if (!trigger || !panel || !inner) return;

      function setOpen(open) {
        item.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
        panel.style.height = open ? inner.offsetHeight + "px" : "0px";
      }
      if (item.classList.contains("is-open")) {
        requestAnimationFrame(() => (panel.style.height = inner.offsetHeight + "px"));
      }
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            const ot = other.querySelector(".acc-trigger");
            const op = other.querySelector(".acc-panel");
            if (ot) ot.setAttribute("aria-expanded", "false");
            if (op) op.style.height = "0px";
          }
        });
        setOpen(willOpen);
      });
    });
    window.addEventListener("resize", () => {
      const open = acc.querySelector(".acc-item.is-open");
      if (open) {
        const p = open.querySelector(".acc-panel");
        const i = open.querySelector(".acc-panel__inner");
        if (p && i) p.style.height = i.offsetHeight + "px";
      }
    });
  });

  /* ---------- Page transition curtain ---------- */
  const curtain = document.querySelector(".curtain");
  const mark = document.querySelector(".curtain__mark");
  if (curtain && window.gsap && !reduce) {
    gsap.set(curtain, { scaleY: 0, transformOrigin: "bottom" });

    gsap.timeline()
      .set(curtain, { scaleY: 1, transformOrigin: "top" })
      .set(mark, { opacity: 1 })
      .to(mark, { opacity: 0, duration: 0.3, delay: 0.15 })
      .to(curtain, { scaleY: 0, duration: 0.6, ease: "power3.inOut", transformOrigin: "top" });

    document.querySelectorAll("a[data-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (
          !href ||
          href.startsWith("#") ||
          link.target === "_blank" ||
          e.metaKey ||
          e.ctrlKey
        )
          return;
        if (link.href === window.location.href) return;
        e.preventDefault();
        let navigated = false;
        const go = () => { if (!navigated) { navigated = true; window.location.href = href; } };
        setTimeout(go, 1000);
        gsap.timeline({ onComplete: go })
          .set(curtain, { transformOrigin: "bottom" })
          .to(curtain, { scaleY: 1, duration: 0.55, ease: "power3.inOut" })
          .to(mark, { opacity: 1, duration: 0.25 }, "-=0.25");
      });
    });
  }

  /* ---------- Anchor smooth scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: -90 });
      else el.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------- Testimonials carousel ---------- */
  document.querySelectorAll(".testi").forEach((root) => {
    const track = root.querySelector(".testi__track");
    const cards = root.querySelectorAll(".testi__card");
    const prev = root.querySelector(".testi__prev");
    const next = root.querySelector(".testi__next");
    const dotsWrap = root.querySelector(".testi__dots");
    if (!track || cards.length === 0) return;

    function perView() {
      const w = window.innerWidth;
      if (w <= 640) return 1;
      if (w <= 980) return 2;
      return 3;
    }
    let idx = 0;
    let timer = null;

    function pages() { return Math.max(1, cards.length - perView() + 1); }
    function render() {
      const card = cards[0];
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0);
      const step = card.offsetWidth + gap;
      track.style.transform = "translate3d(" + (-idx * step) + "px,0,0)";
      if (dotsWrap) {
        [...dotsWrap.children].forEach((d, i) => d.classList.toggle("is-active", i === idx));
      }
    }
    function go(n) { idx = (n + pages()) % pages(); render(); }

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      for (let p = 0; p < pages(); p++) {
        const d = document.createElement("button");
        d.className = "testi__dot";
        d.setAttribute("aria-label", "Slide " + (p + 1));
        d.addEventListener("click", () => go(p));
        dotsWrap.appendChild(d);
      }
    }
    if (prev) prev.addEventListener("click", () => go(idx - 1));
    if (next) next.addEventListener("click", () => go(idx + 1));

    function start() { if (reduce) return; stop(); timer = setInterval(() => go(idx + 1), 5000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);

    window.addEventListener("resize", () => { idx = 0; if (dotsWrap) { dotsWrap.innerHTML = ""; for (let p = 0; p < pages(); p++) { const d = document.createElement("button"); d.className = "testi__dot"; d.addEventListener("click", () => go(p)); dotsWrap.appendChild(d); } } render(); });
    render();
    start();
  });

  /* ---------- Bridal process — sticky horizontal scroll ---------- */
  const bp = document.querySelector(".bp");
  if (bp && window.gsap && window.ScrollTrigger && !reduce && window.innerWidth > 760) {
    const track = bp.querySelector(".bp__track");
    if (track) {
      gsap.registerPlugin(ScrollTrigger);
      const scrollDist = () => track.scrollWidth - window.innerWidth + 60;
      gsap.to(track, {
        x: () => -scrollDist(),
        ease: "none",
        scrollTrigger: {
          trigger: bp.querySelector(".bp__pin"),
          start: "top top",
          end: () => "+=" + scrollDist(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }
  }

  /* ---------- Hero title reveal (split-lines already in markup) ---------- */
  const heroTitle = document.querySelector(".hero__title");
  if (heroTitle && !reduce && window.gsap) {
    const targets = heroTitle.querySelectorAll(".split-line > span");
    if (targets.length) {
      gsap.from(targets, {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.25,
      });
    }
  }
})();
