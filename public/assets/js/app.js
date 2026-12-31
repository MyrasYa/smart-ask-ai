document.addEventListener("DOMContentLoaded", () => {
  const isFirstVisit = !sessionStorage.getItem("smart-ask-loaded");

  if (isFirstVisit) {
    sessionStorage.setItem("smart-ask-loaded", "true");
    const splash = document.createElement("div");
    splash.className = "page-splash";
    splash.setAttribute("role", "status");
    splash.setAttribute("aria-label", "Halaman Smart Ask sedang dimuat");
    splash.innerHTML = `
      <div class="page-splash-inner">
        <span class="page-splash-mark" aria-hidden="true">SA</span>
        <p class="page-splash-kicker">Welcome to</p>
        <h1 class="page-splash-title">Smart Ask</h1>
        <span class="page-splash-line" aria-hidden="true"></span>
      </div>
    `;
    document.body.prepend(splash);

    window.setTimeout(() => {
      splash.classList.add("is-leaving");
    }, 1550);

    window.setTimeout(() => {
      splash.remove();
    }, 3050);
  }

  const motion = window.Motion;

  const animateReveal = (el, delay, duration, y = 24) => {
    if (motion?.animate) {
      motion.animate(
        el,
        { opacity: [0, 1], transform: [`translateY(${y}px)`, "translateY(0px)"] },
        { duration, delay, easing: [0.22, 1, 0.36, 1] },
      );
    } else {
      el.style.transition = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  };

  const revealConfigs = [
    { selector: "#hero-bg", y: 28, duration: 0.7, delay: 0 },
    { selector: ".slide-in-bottom-content", y: 24, duration: 0.65, delay: 0.08 },
    { selector: "#about-and-advantages", y: 26, duration: 0.65, delay: 0 },
    { selector: "#about-and-advantages .glass-card", y: 20, duration: 0.6, delay: 0.08 },
    { selector: ".tech-carousel", y: 22, duration: 0.6, delay: 0.1 },
    { selector: "footer", y: 24, duration: 0.65, delay: 0 },
  ];

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const delay = Number(el.dataset.motionDelay || 0);
        const duration = Number(el.dataset.motionDuration || 0.6);
        const y = Number(el.dataset.motionY || 24);

        animateReveal(el, delay, duration, y);
        el.classList.add("is-revealed");
        obs.unobserve(el);
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 24px 0px" },
  );

  revealConfigs.forEach(({ selector, y = 24, duration = 0.6, delay = 0 }) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add("motion-ready");
      el.style.opacity = "0";
      el.style.transform = `translateY(${y}px)`;
      el.dataset.motionDuration = String(duration);
      el.dataset.motionDelay = String(delay);
      el.dataset.motionY = String(y);
      revealObserver.observe(el);
    });
  });

  // Advantage cards: muncul satu per satu dengan ritme seirama per baris
  const featureGrid = document.getElementById("feature-grid");
  const advantageCards = featureGrid
    ? [...featureGrid.querySelectorAll(".advantage-card")]
    : [];

  if (advantageCards.length) {
    const revealQueue = new Map();
    let rafId = null;

    const flushRevealQueue = () => {
      rafId = null;

      revealQueue.forEach((cardsInRow) => {
        cardsInRow.sort((a, b) => a.offsetLeft - b.offsetLeft);

        cardsInRow.forEach((card, colIndex) => {
          const delay = colIndex * 0.085;
          const duration = 0.52;

          card.dataset.cardRevealed = "true";
          card.style.transition = `opacity ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`;

          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });

          window.setTimeout(() => {
            card.classList.add("is-revealed");
            card.style.transition = "";
          }, (duration + delay) * 1000 + 50);
        });
      });

      revealQueue.clear();
    };

    const cardObserver = new IntersectionObserver(
      (entries, obs) => {
        let hasNew = false;

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const card = entry.target;
          if (card.dataset.cardRevealed === "true") {
            obs.unobserve(card);
            return;
          }

          const rowKey = Math.round(card.offsetTop / 24) * 24;
          if (!revealQueue.has(rowKey)) {
            revealQueue.set(rowKey, []);
          }
          revealQueue.get(rowKey).push(card);
          hasNew = true;

          obs.unobserve(card);
        });

        if (hasNew && !rafId) {
          rafId = requestAnimationFrame(flushRevealQueue);
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 24px 0px" },
    );

    advantageCards.forEach((card) => {
      card.classList.add("motion-ready");
      card.style.opacity = "0";
      card.style.transform = "translateY(22px)";
      cardObserver.observe(card);
    });
  }

  window.lucide?.createIcons({
    attrs: {
      "aria-hidden": "true",
      "stroke-width": "1.8",
    },
  });

  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const closeMobileMenuButton = document.getElementById(
    "close-mobile-menu-button",
  );

  if (mobileMenuButton && mobileMenuOverlay && closeMobileMenuButton) {
    mobileMenuButton.setAttribute("aria-controls", "mobile-menu-overlay");
    mobileMenuButton.setAttribute("aria-expanded", "false");

    const closeMenu = () => {
      mobileMenuOverlay.classList.remove("active");
      document.body.classList.remove("menu-open");
      mobileMenuButton.setAttribute("aria-expanded", "false");
    };

    mobileMenuButton.addEventListener("click", () => {
      mobileMenuOverlay.classList.add("active");
      document.body.classList.add("menu-open");
      mobileMenuButton.setAttribute("aria-expanded", "true");
    });
    closeMobileMenuButton.addEventListener("click", closeMenu);
    mobileMenuOverlay.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const navbar = document.querySelector("nav");
  let scrollTimer;
  if (navbar) {
    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 24) {
        navbar.classList.remove("nav-scrolling");
        navbar.classList.add("nav-floating");
        navbar.classList.remove("nav-top");
      } else {
        navbar.classList.remove("nav-scrolling", "nav-floating");
        navbar.classList.add("nav-top");
      }
    };

    window.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimer);
        navbar.classList.remove("nav-top");
        if (window.scrollY > 24) {
          navbar.classList.remove("nav-floating");
          navbar.classList.add("nav-scrolling");
        }
        scrollTimer = setTimeout(updateNavbar, 300);
      },
      { passive: true },
    );

    updateNavbar();
  }

  const hero = document.getElementById("hero-bg");
  if (hero) {
    hero.addEventListener(
      "pointermove",
      (event) => {
        const bounds = hero.getBoundingClientRect();
        hero.style.setProperty(
          "--hero-light-x",
          `${event.clientX - bounds.left}px`,
        );
        hero.style.setProperty(
          "--hero-light-y",
          `${event.clientY - bounds.top}px`,
        );
      },
      { passive: true },
    );
  }

  const scrollTopButton = document.createElement("button");
  scrollTopButton.type = "button";
  scrollTopButton.className = "scroll-top-button";
  scrollTopButton.setAttribute("aria-label", "Kembali ke atas");
  scrollTopButton.innerHTML =
    '<i data-lucide="arrow-up" aria-hidden="true"></i>';
  document.body.appendChild(scrollTopButton);
  window.lucide?.createIcons();

  const updateScrollTopButton = () => {
    scrollTopButton.classList.toggle("is-visible", window.scrollY > 420);
  };

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", updateScrollTopButton, { passive: true });
  updateScrollTopButton();

  document.querySelectorAll("footer").forEach((footer) => {
    footer.addEventListener(
      "pointermove",
      (event) => {
        const bounds = footer.getBoundingClientRect();
        footer.style.setProperty(
          "--footer-light-x",
          `${event.clientX - bounds.left}px`,
        );
        footer.style.setProperty(
          "--footer-light-y",
          `${event.clientY - bounds.top}px`,
        );
      },
      { passive: true },
    );
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("fade-in-staggered-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".fade-in-staggered").forEach((element) => {
    observer.observe(element);
  });

  if (featureGrid) {
    let draggedCard = null;

    featureGrid.querySelectorAll(".advantage-card").forEach((card) => {
      card.draggable = true;

      card.addEventListener("dragstart", (event) => {
        draggedCard = card;
        card.classList.add("dragging");
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", card.textContent.trim());
      });

      card.addEventListener("dragover", (event) => {
        event.preventDefault();
        if (card !== draggedCard) card.classList.add("drop-target");
      });

      card.addEventListener("dragleave", () => {
        card.classList.remove("drop-target");
      });

      card.addEventListener("drop", (event) => {
        event.preventDefault();
        card.classList.remove("drop-target");
        if (!draggedCard || draggedCard === card) return;

        const cards = [...featureGrid.children];
        const draggedIndex = cards.indexOf(draggedCard);
        const targetIndex = cards.indexOf(card);

        if (draggedIndex < targetIndex) {
          card.after(draggedCard);
        } else {
          card.before(draggedCard);
        }
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        featureGrid
          .querySelectorAll(".drop-target")
          .forEach((item) => item.classList.remove("drop-target"));
        draggedCard = null;
      });
    });
  }

  const slideInContent = document.querySelector(".slide-in-bottom");
  if (!slideInContent) return;

  const slideInObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        slideInObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1 },
  );
  slideInObserver.observe(slideInContent);
});