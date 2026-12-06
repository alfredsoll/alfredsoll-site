
(function () {
  var storageKey = "alfredsoll-theme";
  var root = document.documentElement;

  // Hent gemt tema – start med Light Mode første gang
  var savedTheme = "light";

  try {
    savedTheme = localStorage.getItem(storageKey) || "light";
  } catch (e) {
    savedTheme = "light";
  }

  if (savedTheme !== "dark") {
    savedTheme = "light";
  }

  root.setAttribute("data-theme", savedTheme);

  function setupTheme() {
    if (document.querySelector(".theme-toggle")) return;

    var button = document.createElement("button");
    button.className = "theme-toggle";
    button.type = "button";

    function updateButton() {
      var dark = root.getAttribute("data-theme") === "dark";

      button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
      button.setAttribute("aria-pressed", dark ? "true" : "false");
    }

    button.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", next);

      try {
        localStorage.setItem(storageKey, next);
      } catch (e) {}

      updateButton();
    });

    // Placer knappen inde i navigationens menu
    var menu = document.querySelector(".nav .center");

    if (menu) {
      menu.appendChild(button);
    }

    updateButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTheme);
  } else {
    setupTheme();
  }
})();
