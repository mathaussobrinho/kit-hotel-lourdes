(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const year = document.querySelector("[data-year]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopMotion = window.matchMedia("(min-width: 901px)").matches;

  document.documentElement.classList.add("js");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const heroTitle = document.querySelector(".hero h1");
  if (heroTitle && !heroTitle.querySelector("span")) {
    const words = heroTitle.textContent.trim().split(/\s+/);
    heroTitle.innerHTML = words
      .map((word, index) => `<span style="--i:${index}">${word}</span>`)
      .join(" ");
  }

  const revealTargets = document.querySelectorAll(
    ".section-kicker, .section h2, .section-lead, .split, .cards, .amenities, .location-grid, .contact-wrap"
  );

  revealTargets.forEach((el, index) => {
    el.setAttribute("data-reveal", "");
    el.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 70}ms`);
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  const heroImg = document.querySelector(".hero-media img");
  if (heroImg && !reduceMotion && desktopMotion) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 420);
        heroImg.style.transform = `scale(1.08) translate3d(0, ${offset * 0.14}px, 0)`;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();
