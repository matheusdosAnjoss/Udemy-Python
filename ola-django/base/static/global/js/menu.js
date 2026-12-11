document.querySelectorAll(".menu").forEach((menu) => {
  const toggle = menu.querySelector(".menu_toggle");
  const links = menu.querySelector(".menu_links");

  if (!toggle || !links) {
    return;
  }

  menu.classList.add("menu--collapsible");

  const closeMenu = () => {
    menu.classList.remove("menu--open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    menu.classList.toggle("menu--open", !isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  });

  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
});
