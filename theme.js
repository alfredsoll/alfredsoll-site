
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

  // PAGE LOADER
  function hidePageLoader() {
    var loader = document.getElementById("page-loader");

    if (loader) {
      loader.classList.add("loaded");
    }
  }

  // PAGE LOADER – minimum visningstid
  var loaderStart = Date.now();
  var minimumTime = 1500;
  
  window.addEventListener("load", function () {
    var elapsed = Date.now() - loaderStart;
    var remaining = Math.max(0, minimumTime - elapsed);
  
    setTimeout(hidePageLoader, remaining);
  });
  
  // Fallback hvis siden tager for lang tid
  setTimeout(hidePageLoader, 10000);

  // THEME BUTTON
  function setupTheme() {
    var nav = document.querySelector(".nav");

    // Ingen navbar = ingen knap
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
