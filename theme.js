
(function () {
  var storageKey = "alfredsoll-theme";
  var root = document.documentElement;
  var loaderStart = Date.now();
  var minimumTime = 1500;
  var navigationStarted = false;

  // TEMA
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem(storageKey) === "dark"
      ? "dark"
      : "light";
  } catch (e) {}

  root.setAttribute("data-theme", savedTheme);

  // LOGO-ANIMATION
  function createLogos() {
    var loader = document.getElementById("page-loader");
    if (!loader) return;

    loader.innerHTML = "";

    var logoCount = 120;

    for (var i = 0; i < logoCount; i++) {
      var logo = document.createElement("div");
      logo.className = "logo-particle";

      var fromBottom = i % 3 === 0;

      if (fromBottom) {
        logo.style.left = Math.random() * 100 + "vw";
        logo.style.top = (85 + Math.random() * 20) + "vh";
        logo.style.setProperty(
          "--travel-x",
          (20 + Math.random() * 50) + "vw"
        );
        logo.style.setProperty(
          "--travel-y",
          -(120 + Math.random() * 30) + "vh"
        );
        logo.style.setProperty("--trail-angle", "135deg");
      } else {
        logo.style.left = Math.random() * 110 + "vw";
        logo.style.top = Math.random() * 100 + "vh";
        logo.style.setProperty(
          "--travel-x",
          -(110 + Math.random() * 30) + "vw"
        );
        logo.style.setProperty(
          "--travel-y",
          (110 + Math.random() * 30) + "vh"
        );
        logo.style.setProperty("--trail-angle", "45deg");
      }

      // Dybde og hastighed
      var layer = i % 3;

      if (layer === 0) {
        logo.style.setProperty("--size", "20px");
        logo.style.setProperty("--duration", "2.8s");
        logo.style.setProperty("--opacity", "0.4");
      } else if (layer === 1) {
        logo.style.setProperty("--size", "36px");
        logo.style.setProperty("--duration", "2s");
        logo.style.setProperty("--opacity", "0.75");
      } else {
        logo.style.setProperty("--size", "55px");
        logo.style.setProperty("--duration", "1.35s");
        logo.style.setProperty("--opacity", "1");
      }

      // Forskudt start, så logoerne kommer i bølger
      var wave = Math.floor(i / 20);
      logo.style.animationDelay =
        (wave * 0.035 - Math.random() * 1.5) + "s";

      loader.appendChild(logo);
    }
  }

  // VIS LOADER
  function showPageLoader() {
    var loader = document.getElementById("page-loader");
    if (!loader) return;

    createLogos();

    loader.classList.remove("loaded");
    loader.classList.add("active");
  }

  // SKJUL LOADER
  function hidePageLoader() {
    var loader = document.getElementById("page-loader");
    if (!loader) return;

    loader.classList.remove("active");
    loader.classList.add("loaded");
  }

  // VENT PÅ SIDENS INDLÆSNING
  function finishLoading() {
    var elapsed = Date.now() - loaderStart;
    var remaining = Math.max(0, minimumTime - elapsed);

    setTimeout(hidePageLoader, remaining);
  }

  // TEMA-KNAP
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
      if (!menu.contains(button)) menu.appendChild(button);
    } else if (!nav.contains(button)) {
      nav.appendChild(button);
    }

    updateButton();
  }

  // GLIDENDE OVERGANG MELLEM SIDER
  function setupPageTransitions() {
    var loader = document.getElementById("page-loader");
    if (!loader) return;

    document.addEventListener("click", function (event) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey) return;

      var target = event.target;
      var link = target && target.closest
        ? target.closest("a")
        : null;

      if (!link) return;
      if (link.target === "_blank") return;
      if (link.hasAttribute("download")) return;

      var href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      var url;

      try {
        url = new URL(href, window.location.href);
      } catch (e) {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname &&
          url.search === window.location.search) return;

      event.preventDefault();

      if (navigationStarted) return;
      navigationStarted = true;

      showPageLoader();

      setTimeout(function () {
        window.location.href = url.href;
      }, 450);
    });
  }

  // START
  function initialize() {
    createLogos();
    setupTheme();
    setupPageTransitions();

    // Vis loader ved første indlæsning
    var loader = document.getElementById("page-loader");
    if (loader) {
      loader.classList.add("active");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  // Sikkerhedsnet, hvis load-eventet ikke bliver registreret
  setTimeout(hidePageLoader, 10000);
})();
