(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "portfolio-theme";
  var systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  function storedTheme() {
    try {
      var value = window.localStorage.getItem(storageKey);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch (error) {}
  }

  function updateControls(theme) {
    var isDark = theme === "dark";
    var controls = document.querySelectorAll("[data-theme-toggle]");
    var themeColor = document.querySelector("[data-theme-color]");

    controls.forEach(function (control) {
      var label = isDark ? control.dataset.labelLight : control.dataset.labelDark;
      control.setAttribute("aria-pressed", String(isDark));
      control.setAttribute("aria-label", label);
      control.setAttribute("title", label);
      var visibleLabel = control.querySelector(".theme-toggle__label");
      if (visibleLabel) visibleLabel.textContent = label;
    });

    if (themeColor) themeColor.setAttribute("content", isDark ? "#0b1218" : "#f7fafc");
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    updateControls(theme);
    if (persist) saveTheme(theme);
  }

  function initialize() {
    var initialTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    updateControls(initialTheme);

    document.querySelectorAll("[data-theme-toggle]").forEach(function (control) {
      control.addEventListener("click", function () {
        var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
      });
    });

    var followSystemTheme = function (event) {
      if (!storedTheme()) applyTheme(event.matches ? "dark" : "light", false);
    };

    if (systemTheme.addEventListener) {
      systemTheme.addEventListener("change", followSystemTheme);
    } else if (systemTheme.addListener) {
      systemTheme.addListener(followSystemTheme);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
}());
