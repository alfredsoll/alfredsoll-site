
(function () {
  var STORAGE_KEY = "alfredsoll-theme";
  var root = document.documentElement;

  // Hent gemt tema
  var theme = "light";

  try {
    var saved = localStorage.getItem(STORAGE_KEY);

    if (saved === "dark" || saved === "light") {
      theme = saved;
    }
  } catch (e) {}

  root.setAttribute("data-theme", theme);

  function setupTheme() {
    // Find den eksisterende knap eller opret en ny
    var button = document.querySelector(".theme-toggle");

    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "theme-toggle";
    }

    // Find mobilmenuen
    var menu = document.querySelector(".nav .center");

    // Flyt altid knappen IND i menuen
    if (menu && button.parentElement !== menu) {
      menu.appendChild(button);
    }

    function updateButton() {
      var dark = root.getAttribute("data-theme") === "dark";

      button.textContent = dark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

      button.setAttribute(
        "aria-pressed",
        dark ? "true" : "false"
      );
    }

    // Undgå flere click events
    if (button.dataset.themeReady !== "true") {
      button.addEventListener("click", function () {
        var current = root.getAttribute("data-theme");

        var next = current === "dark"
          ? "light"
          : "dark";

        root.setAttribute("data-theme", next);

        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {}

        updateButton();
      });

      button.dataset.themeReady = "true";
    }

    updateButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTheme);
  } else {
    setupTheme();
  }
})();
