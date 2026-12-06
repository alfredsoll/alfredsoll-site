
(function () {
  var storageKey = "alfredsoll-theme";
  var root = document.documentElement;

  // Hent gemt tema
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem(storageKey) === "dark"
      ? "dark"
      : "light";
  } catch (e) {}

  // Anvend tema på alle sider
  root.setAttribute("data-theme", savedTheme);

  function setupTheme() {
    // Find navbaren
    var nav = document.querySelector(".nav");

    // Ingen navbar = intet tema-toggle
    if (!nav) return;

    var menu = nav.querySelector(".center");
    var button = nav.querySelector(".theme-toggle");

    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "theme-toggle";
    }

    function updateButton() {
      var dark = root.getAttribute("data-theme") === "dark";

      button.textContent = dark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

      button.setAttribute(
        "aria-label",
        dark ? "Skift til Light Mode" : "Skift til Dark Mode"
      );

      button.setAttribute("aria-pressed", dark ? "true" : "false");
    }

    button.onclick = function () {
      var current = root.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", next);

      try {
        localStorage.setItem(storageKey, next);
      } catch (e) {}

      updateButton();
    };

    // Placér knappen i navbaren
    if (menu) {
      menu.appendChild(button);
    } else {
      nav.appendChild(button);
    }

    updateButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTheme);
  } else {
    setupTheme();
  }
})();



root.setAttribute("data-theme", savedTheme);

// PAGE LOADER
function hidePageLoader() {
  var loader = document.getElementById("page-loader");

  if (loader) {
    loader.classList.add("loaded");
  }
}

window.addEventListener("load", function () {
  setTimeout(hidePageLoader, 250);
});

// Fallback hvis indlæsningen tager for lang tid
setTimeout(hidePageLoader, 5000);
