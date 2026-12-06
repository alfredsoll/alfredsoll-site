
(function () {
  var storageKey = "alfredsoll-theme";
  var root = document.documentElement;

  // TEMA
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem(storageKey) === "dark"
      ? "dark"
      : "light";
  } catch (e) {}

  root.setAttribute("data-theme", savedTheme);

  // OPRET LOGOER MED DET SAMME DOM ER KLAR
  function createLogos() {
    var loader = document.getElementById("page-loader");
    if (!loader) return;

    loader.innerHTML = "";

    var logoCount = 120;
    var columns = 12;
    var rows = 10;

    for (var i = 0; i < logoCount; i++) {
      var logo = document.createElement("img");

      logo.src = "/tools/navico.png";
      logo.alt = "";
      logo.className = "logo-particle";

      var col = i % columns;
      var row = Math.floor(i / columns);

      logo.style.left =
        (col * (100 / columns) + Math.random() * 4) + "vw";

      logo.style.top =
        (row * (100 / rows) + Math.random() * 4) + "vh";

      logo.style.setProperty("--size", (25 + Math.random() * 30) + "px");
      logo.style.setProperty("--duration", (2.5 + Math.random() * 1.5) + "s");
      logo.style.animationDelay = -(Math.random() * 3) + "s";

      loader.appendChild(logo);
    }
  }

  // LOADER
  function hidePageLoader() {
    var loader = document.getElementById("page-loader");

    if (loader) {
      loader.classList.add("loaded");
    }
  }

  var loaderStart = Date.now();
  var minimumTime = 1500;

  function finishLoading() {
    var elapsed = Date.now() - loaderStart;
    var remaining = Math.max(0, minimumTime - elapsed);

    setTimeout(hidePageLoader, remaining);
  }

  // THEME BUTTON
  function setupTheme() {
    var nav = document.querySelector(".nav");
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

      button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
      button.setAttribute(
        "aria-label",
        dark ? "Skift til Light Mode" : "Skift til Dark Mode"
      );
      button.setAttribute("aria-pressed", dark ? "true" : "false");
    }

    button.onclick = function () {
      var next = root.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";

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

  function initialize() {
    createLogos();
    setupTheme();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  setTimeout(hidePageLoader, 10000);
})();
