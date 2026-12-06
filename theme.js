
(() => {
  const storageKey = "alfredsoll-theme";
  const root = document.documentElement;

  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch (_) {}

  const initialTheme =
    savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  root.dataset.theme = initialTheme;

  function addToggle() {
    if (document.querySelector(".theme-toggle")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.setAttribute("aria-label", "Skift farvetema");

    function updateButton() {
      const dark = root.dataset.theme === "dark";

      button.innerHTML = dark
        ? "<span aria-hidden='true'>☀️</span> Light mode"
        : "<span aria-hidden='true'>🌙</span> Dark mode";

      button.setAttribute("aria-pressed", String(dark));
    }

    button.addEventListener("click", () => {
      const next =
        root.dataset.theme === "dark" ? "light" : "dark";

      root.dataset.theme = next;

      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {}

      updateButton();
    });

    const nav = document.querySelector(".nav");

    if (nav) {
      nav.appendChild(button);
    } else {
      button.style.position = "fixed";
      button.style.top = "24px";
      button.style.right = "5%";
      button.style.zIndex = "10000";
      document.body.appendChild(button);
    }

    updateButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addToggle, {
      once: true
    });
  } else {
    addToggle();
  }
})();
