const english = new URLSearchParams(location.search).get("lang") === "en";
const menu = document.querySelector(".menu");
const toggle = menu.querySelector(".toggle");
const extra = menu.querySelectorAll(".extra");

if (english) {
  document.documentElement.lang = "en";
  document.title = "Expand the shortcuts menu in place";
  menu.setAttribute("aria-label","Shortcuts");
  for (const node of menu.querySelectorAll("[data-en]")) node.textContent = node.dataset.en;
}
function display(open) {
  menu.classList.toggle("expanded",open);
  toggle.setAttribute("aria-expanded",String(open));
  toggle.querySelector("span").textContent = open ? (english ? "See less" : "收起") : (english ? "See all" : "查看全部");
  for (const tile of extra) tile.setAttribute("aria-hidden",String(!open));
}
toggle.addEventListener("click", () => display(!menu.classList.contains("expanded")));
display(false);
