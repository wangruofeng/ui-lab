const english = new URLSearchParams(location.search).get("lang") === "en";

if (english) {
  document.documentElement.lang = "en";
  for (const label of document.querySelectorAll("[data-en]")) label.textContent = label.dataset.en;
  for (const control of document.querySelectorAll("[data-label-en]")) {
    control.setAttribute("aria-label", control.dataset.labelEn);
  }
}

export const t = (zh, en) => english ? en : zh;
