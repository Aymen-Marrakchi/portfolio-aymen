document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector("#primary-navigation");
  const menuButton = document.querySelector(".bouton-navigation");
  const closeMenu = () => {
    if (!menu || !menuButton) return;
    menu.classList.remove("ouvert");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    menuButton.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
  };

  if (menu && menuButton) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle("ouvert");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      menuButton.innerHTML = open
        ? '<i class="bi bi-x-lg" aria-hidden="true"></i>'
        : '<i class="bi bi-list" aria-hidden="true"></i>';
    });
    const page = window.location.pathname.split("/").pop() || "index.html";
    menu.querySelectorAll("a").forEach((link) => {
      if (link.getAttribute("href") === page) {
        link.classList.add("actif");
        link.setAttribute("aria-current", "page");
      }
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", (event) => {
      const path = event.composedPath();
      if (!path.includes(menu) && !path.includes(menuButton)) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  const backToTop = document.querySelector("#back-to-top");
  if (backToTop) {
    const update = () => backToTop.classList.toggle("visible", window.scrollY > 400);
    window.addEventListener("scroll", update, { passive: true });
    update();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, current) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("apparait");
        current.unobserve(entry.target);
      }
    }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".apparition").forEach((element) => {
    if (observer) observer.observe(element);
    else element.classList.add("apparait");
  });

  document.querySelectorAll("img").forEach((image) => {
    const fallback = () => {
      const placeholder = document.createElement("div");
      placeholder.className = "image-remplacement";
      placeholder.setAttribute("role", "img");
      placeholder.setAttribute("aria-label", image.alt || "Image indisponible");
      placeholder.innerHTML = '<i class="bi bi-image" aria-hidden="true"></i>';
      image.replaceWith(placeholder);
    };
    image.addEventListener("error", fallback, { once: true });
    if (image.complete && image.naturalWidth === 0) fallback();
  });

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const message = link.closest(".carte-projet")?.querySelector(".message-lien-projet");
      if (message) {
        message.textContent = "Lien à ajouter prochainement.";
        message.setAttribute("role", "status");
      }
    });
  });

  const addFilters = (buttonSelector, itemSelector, dataKey) => {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);
    buttons.forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) => {
        item.classList.toggle("actif", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      items.forEach((item) => {
        const categories = (item.dataset[dataKey] || "").split(/\s+/);
        item.hidden = filter !== "tous" && !categories.includes(filter);
      });
    }));
  };
  addFilters("[data-project-filter]", "[data-project-category]", "projectCategory");
  addFilters("[data-event-filter]", "[data-event-category]", "eventCategory");
});
