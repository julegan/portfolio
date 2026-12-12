/* Shared GA4 page + product interaction analytics; no interactive consent interface.
 * Honor previous refusals and browser privacy signals. Custom events use bounded, non-PII parameters.
 */
(() => {
  "use strict";
  const MEASUREMENT_ID = "G-LMS6LWDK63";
  const CONSENT_KEY = "julieowens.analytics.choice.v1";
  const PRODUCTION_HOSTS = new Set(["julieowens.me", "www.julieowens.me"]);
  const optOutKey = "ga-disable-" + MEASUREMENT_ID;
  const browserOptOut = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1" || window.doNotTrack === "1";
  const isProduction = PRODUCTION_HOSTS.has(window.location.hostname);

  const cleanName = value => String(value || "").toLowerCase().replace(/[^a-z0-9_]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "").slice(0, 40);
  const cleanValue = value => {
    if (typeof value === "boolean" || typeof value === "number") return value;
    return String(value ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 80);
  };
  const SAFE_PARAMETERS = new Set([
    "project", "interaction", "component", "item_id", "item_type", "position",
    "value", "view", "filter_type", "filter_value", "active_filter_count",
    "results_count", "destination_type", "share_method", "artist_id", "provider", "featured"
  ]);
  window.portfolioAnalytics = {
    enabled: false,
    track(name, parameters = {}) {
      if (!this.enabled || typeof window.gtag !== "function") return false;
      const eventName = cleanName(name);
      if (!eventName) return false;
      const safe = {};
      for (const [key, value] of Object.entries(parameters || {})) {
        if (!SAFE_PARAMETERS.has(key) || value == null) continue;
        safe[key] = cleanValue(value);
      }
      window.gtag("event", eventName, safe);
      return true;
    }
  };

  window[optOutKey] = true;
  let previouslyDeclined = true;
  try {
    previouslyDeclined = localStorage.getItem(CONSENT_KEY) === "deny";
  } catch (_) {
    // Fail closed when a previous refusal cannot be checked.
  }

  // Noninteractive disclosure, not a consent prompt.
  const footer = document.querySelector("footer");
  if (footer) {
    const notice = document.createElement("small");
    notice.className = "portfolio-analytics-notice";
    notice.append("This site uses Google Analytics. ");
    const link = document.createElement("a");
    link.href = "https://tools.google.com/dlpage/gaoptout";
    link.textContent = "Google Analytics opt-out";
    notice.appendChild(link);
    footer.appendChild(notice);
  }

  if (!isProduction || browserOptOut || previouslyDeclined) return;
  window[optOutKey] = false;
  window.portfolioAnalytics.enabled = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  // Analytics is enabled by default; this is not a record of visitor consent.
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  window.gtag("js", new Date());
  // Strip query strings/fragments from referrers as well as page locations.
  let pageReferrer = "";
  try {
    const referrer = new URL(document.referrer);
    if (referrer.protocol === "https:" || referrer.protocol === "http:") pageReferrer = referrer.origin + referrer.pathname;
  } catch (_) {}
  window.gtag("config", MEASUREMENT_ID, {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_referrer: pageReferrer,
    page_location: window.location.origin + window.location.pathname
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  tag.id = "portfolio-google-tag";
  document.head.appendChild(tag);
})();
