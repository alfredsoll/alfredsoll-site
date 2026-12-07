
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

  for (var i = 0; i < logoCount; i++) {
    var logo = document.createElement("div");
    logo.className = "logo-particle";

    var fromBottom = i % 3 === 0;

    // Logoer, der kommer fra bunden
    if (fromBottom) {
      logo.style.left = Math.random() * 100 + "vw";
      logo.style.top = (85 + Math.random() * 20) + "vh";
      logo.style.setProperty("--travel-x", (20 + Math.random() * 50) + "vw");
      logo.style.setProperty("--travel-y", -(120 + Math.random() * 30) + "vh");
      logo.style.setProperty("--trail-angle", "135deg");
    } else {
      // Logoer, der flyver diagonalt over skærmen
      logo.style.left = Math.random() * 110 + "vw";
      logo.style.top = Math.random() * 100 + "vh";
      logo.style.setProperty("--travel-x", -(110 + Math.random() * 30) + "vw");
      logo.style.setProperty("--travel-y", (110 + Math.random() * 30) + "vh");
      logo.style.setProperty("--trail-angle", "45deg");
    }

    // Tre forskellige dybdelag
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

    // Små bølger
    var wave = Math.floor(i / 20);
    logo.style.animationDelay = -(Math.random() * 1.5) + "s";

    loader.appendChild(logo);
  }
}



  // LOADER
  function hidePageLoader() {
  var loader = document.getElementById("page-loader");

  if (loader) {
    loader.classList.remove("active");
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
  setupPageTransitions();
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



// FADE IND VED SIDESKIFT
function setupPageTransitions() {
  var loader = document.getElementById("page-loader");
  if (!loader) return;

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a");

    if (!link) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target === "_blank") return;
    if (link.hasAttribute("download")) return;

    var url = new URL(link.href, window.location.href);

    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname &&
        url.hash) return;

    event.preventDefault();

    loader.classList.remove("loaded");

    createLogos();
    
    loader.classList.add("active");

    setTimeout(function () {
      window.location.href = url.href;
    }, 450);
  });
}
