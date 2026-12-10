import { english, locale, localePath } from "./locale.js";

const text = {
  ".skip-link": "Skip to content",
  ".source-menu summary": "Sources",
  ".catalog-jump": "Contents",
  ".catalog-heading": "Case directory",
  ".sitemap-link": "Sitemap",
  ".third-party-link": "Licenses",
  "#search-dialog-title": "Search projects and cases",
  "#catalog-dialog-title": "Case directory",
  "#shortcuts-title": "Keyboard shortcuts",
};

const labels = {
  ".favorites-link": "Favorites",
  ".site-navigation": "Main navigation",
  ".source-menu summary": "Switch source",
  ".source-options": "Switch source",
  ".open-search": "Search projects and cases",
  ".github-link": "GitHub repository",
  ".sidebar": "Current source directory",
  ".third-party-link": "Third-party licenses",
  "#catalog": "Browse by chapter",
  ".site-footer a[href$=\"/LICENSE\"]": "MIT license for original UI Lab code",
  "#search-dialog .dialog-close": "Close search",
  "#global-search": "Search projects and cases",
  "#result-tabs": "Result type",
  "#search-results": "Search results",
  ".search-suggestions": "Suggested searches",
  "#catalog-dialog .dialog-close": "Close contents",
  "#artwork-dialog": "Image preview",
  ".artwork-close": "Close preview",
  "#show-shortcuts": "Keyboard shortcuts",
  "#back-to-top": "Back to top",
  "#shortcuts-dialog .dialog-close": "Close keyboard shortcuts",
};

export function localizeShell() {
  document.documentElement.lang = locale;
  if (!english) return;

  for (const [selector, value] of Object.entries(text)) {
    document.querySelector(selector).textContent = value;
  }
  for (const [selector, label] of Object.entries(labels)) {
    const element = document.querySelector(selector);
    element.setAttribute("aria-label", label);
    if (element.hasAttribute("title")) element.title = label;
  }
  document.querySelector("#global-search").placeholder = "Project, case, tag, or keyword";
  document.querySelector('meta[name="description"]').content =
    "UI cases from design books and reference projects, with comparisons and interactive demos.";

  const switcher = document.querySelector(".locale-switch");
  switcher.textContent = "ZH";
  switcher.lang = "en";
  switcher.hreflang = "zh-CN";
  switcher.setAttribute("aria-label", "Switch to Simplified Chinese");
}

export function updateLocaleLinks() {
  document.querySelector(".favorites-link").href = localePath("/favorites");
  document.querySelector(".brand").href = localePath("/");
  document.querySelector(".sitemap-link").href = localePath("/sitemap");
  const { pathname, search, hash } = location;
  document.querySelector(".locale-switch").href =
    localePath(pathname, english ? "zh-CN" : "en") + search + hash;
}
