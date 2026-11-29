(() => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const year = document.getElementById("currentYear");

  // Automatically update copyright year
  if (year) year.textContent = new Date().getFullYear();

  // Header shadow when scrolling
  const updateHeader = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Close mobile navigation
  const closeMenu = () => {
    if (!menuToggle || !primaryNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  // Mobile menu toggle
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open menu" : "Close menu"
      );

      primaryNav.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    // Close menu after clicking a navigation link
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    // Close menu when returning to desktop width
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // Show text logo if image is unavailable
  document.querySelectorAll(".brand").forEach((brand) => {
    const logo = brand.querySelector(".brand-logo");
    const fallback = brand.querySelector(".brand-fallback");

    if (!logo || !fallback) return;

    const showFallback = () => {
      logo.style.display = "none";
      fallback.style.display = "flex";
    };

    logo.addEventListener("error", showFallback);

    if (logo.complete && logo.naturalWidth === 0) {
      showFallback();
    }
  });
})();
