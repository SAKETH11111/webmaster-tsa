const focusableSelector =
  "a[href], button:not([disabled]), textarea, input, select, details summary, [tabindex]:not([tabindex='-1'])";

function trapFocus(container, event) {
  const focusables = [...container.querySelectorAll(focusableSelector)].filter(
    (node) => !node.hasAttribute("hidden") && node.offsetParent !== null,
  );

  if (!focusables.length) {
    return;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function initActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav-item]").forEach((link) => {
    const isCurrent = link.dataset.navItem === page;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function initHeaderShadow() {
  const header = document.querySelector("[data-site-header]");

  if (!header) {
    return;
  }

  const syncShadow = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 6);
  };

  syncShadow();
  window.addEventListener("scroll", syncShadow, { passive: true });
}

function initMobileNav() {
  const toggle = document.querySelector("[data-mobile-nav-toggle]");
  const panel = document.querySelector("[data-mobile-nav-panel]");
  const backdrop = document.querySelector("[data-mobile-nav-backdrop]");
  const close = document.querySelector("[data-mobile-nav-close]");

  if (!toggle || !panel || !backdrop || !close) {
    return;
  }

  let lastFocused = null;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    panel.hidden = !open;
    backdrop.hidden = !open;
    document.body.classList.toggle("has-overlay-open", open);

    if (open) {
      lastFocused = document.activeElement;
      panel.focus();
    } else if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
  });

  close.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";

    if (!isOpen) {
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
    }

    if (event.key === "Tab") {
      trapFocus(panel, event);
    }
  });
}

function initCrisisPanel() {
  const panel = document.querySelector("[data-crisis-panel]");
  const openButtons = document.querySelectorAll("[data-crisis-toggle]");
  const closeButton = document.querySelector("[data-crisis-close]");

  if (!panel || !openButtons.length || !closeButton) {
    return;
  }

  let lastFocused = null;

  const setOpen = (open) => {
    panel.hidden = !open;
    document.body.classList.toggle("has-overlay-open", open);

    if (open) {
      lastFocused = document.activeElement;
      closeButton.focus();
    } else if (lastFocused instanceof HTMLElement) {
      lastFocused.focus();
    }
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      setOpen(true);
    });
  });

  closeButton.addEventListener("click", () => setOpen(false));

  panel.addEventListener("click", (event) => {
    if (event.target === panel) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (panel.hidden) {
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
    }

    if (event.key === "Tab") {
      trapFocus(panel.querySelector(".crisis-drawer__card"), event);
    }
  });
}

function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("[data-reveal]").forEach((node) => {
      node.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 },
  );

  document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
}

function initCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initActiveNav();
  initHeaderShadow();
  initMobileNav();
  initCrisisPanel();
  initReveal();
  initCurrentYear();
});
