const response = await fetch("/");
if (!response.ok) throw new Error("无法加载公共导航");
const source = new DOMParser().parseFromString(await response.text(), "text/html");
const header = source.querySelector(".site-header");
header.querySelector(".brand-mark").src = "/assets/brand-mark.svg";
header.querySelector(".favorites-link").hidden = false;
document.body.prepend(header);
for (const selector of ["#search-dialog", "#catalog-dialog", "#shortcuts-dialog", ".home-tools"]) {
  document.body.append(source.querySelector(selector));
}
const { openSearch } = await import("../app/navigation.js");
export { openSearch };
