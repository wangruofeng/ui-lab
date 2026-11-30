const chinese = new URLSearchParams(location.search).get("lang") !== "en";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (chinese) {
  document.documentElement.lang = "zh-CN";
  for (const element of document.querySelectorAll("[data-zh]")) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll("[data-zh-aria]")) {
    element.setAttribute("aria-label", element.dataset.zhAria);
  }
}
