const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";

if (!english) {
  function translate(root) {
    for (const el of root.querySelectorAll("[data-zh]")) el.textContent = el.dataset.zh;
    for (const el of root.querySelectorAll("[data-zh-label]")) el.setAttribute("aria-label", el.dataset.zhLabel);
    for (const el of root.querySelectorAll("[data-zh-placeholder]")) el.placeholder = el.dataset.zhPlaceholder;
  }
  translate(document);
  for (const template of document.querySelectorAll("template")) translate(template.content);
}
