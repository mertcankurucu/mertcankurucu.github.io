---
permalink: /assets/js/google-analytics-setup.js
---
(() => {
  const panel = document.getElementById("analytics-consent");
  const settings = document.getElementById("analytics-settings");
  if (!panel || !settings || location.origin !== {{ site.url | jsonify }}) return;

  const measurementId = {{ site.google_analytics | jsonify }};
  const tagId = {{ site.google_tag_manager | jsonify }};
  const key = "analytics-consent";
  let loaded = false;

  function preference() {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function start() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("set", { allow_google_signals: false, allow_ad_personalization_signals: false });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    // The published container configures GA4 and sends its own page view.
    window.gtag("js", new Date());
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(tagId);
    document.head.appendChild(tag);
  }

  function stop() {
    window["ga-disable-" + measurementId] = true;
    window.gtag("consent", "update", { analytics_storage: "denied" });
    for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
      document.cookie = name + "=; Max-Age=0; Path=/";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
    }
    // Unload the container and its event listeners, including in other open tabs.
    location.reload();
  }

  function show(open) {
    panel.hidden = !open;
    settings.setAttribute("aria-expanded", String(open));
  }

  function apply(choice) {
    for (const button of panel.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.value === choice));
    }
    show(choice !== "granted" && choice !== "denied");
    if (choice === "granted") start();
    else if (loaded) stop();
  }

  settings.hidden = false;
  settings.addEventListener("click", () => {
    show(panel.hidden);
    if (!panel.hidden) panel.querySelector("button").focus();
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      show(false);
      settings.focus();
    }
  });
  for (const button of panel.querySelectorAll("button")) {
    button.addEventListener("click", (event) => {
      try {
        localStorage.setItem(key, button.value);
      } catch {
        // Storage may be blocked. Respect the choice for this page only.
      }
      apply(button.value);
      if (event.detail === 0) settings.focus();
    });
  }
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) apply(preference());
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) apply(preference());
  });
  apply(preference());
})();
