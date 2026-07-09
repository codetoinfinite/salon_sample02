(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = window.gsap && window.ScrollTrigger;

  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Split-line hero reveal ---------- */
  function revealHero() {
    const lines = document.querySelectorAll(".hero .split-line > span");
    if (!lines.length) return;
    if (reduce || !hasGSAP) {
      lines.forEach((l) => (l.style.transform = "none"));
      return;
    }
    gsap.set(lines, { yPercent: 110 });
    gsap.to(lines, {
      yPercent: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.25,
    });
  }

  /* ---------- [data-reveal] scroll reveals ---------- */
  function revealOnScroll() {
    const els = document.querySelectorAll("[data-reveal]");
    if (reduce || !hasGSAP) {
      els.forEach((el) => (el.style.opacity = 1));
      return;
    }
    els.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 38 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        }
      );
    });
  }

  /* ---------- Staggered card grids ---------- */
  function revealGrids() {
    if (reduce || !hasGSAP) return;
    document.querySelectorAll(".card-grid, .gal-grid, .pkg-grid").forEach((grid) => {
      const kids = grid.children;
      gsap.fromTo(
        kids,
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: grid, start: "top 82%" },
        }
      );
    });
  }

  /* ---------- Animated counters ---------- */
  function counters() {
    const nums = document.querySelectorAll("[data-count]");
    nums.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const fmt = (v) => Math.round(v).toLocaleString("en-IN") + suffix;
      if (reduce || !hasGSAP) {
        el.textContent = fmt(target);
        return;
      }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
        onUpdate: () => (el.textContent = fmt(obj.v)),
      });
    });
  }

  /* ---------- Marquee scrub ---------- */
  function marqueeScrub() {
    if (reduce || !hasGSAP) return;
    document.querySelectorAll(".marquee").forEach((m) => {
      const track = m.querySelector(".marquee__track");
      if (!track) return;
      gsap.to(track, {
        x: () => -track.scrollWidth / 4,
        ease: "none",
        scrollTrigger: {
          trigger: m,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
  }

  function init() {
    revealHero();
    revealOnScroll();
    revealGrids();
    counters();
    marqueeScrub();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
