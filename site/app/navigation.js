import { tagLabels } from "./case-tags.js";
import { t } from "./locale.js";
import { collectionCases, collections, englishCollections, originalCollections, libraryHref } from "./library.js";

const header = document.querySelector(".site-header");
const homeLink = header.querySelector(".brand");
const sourceMenu = header.querySelector(".source-menu");
const sourceList = header.querySelector(".source-options");
const searchButton = header.querySelector(".open-search");
const searchDialog = document.querySelector("#search-dialog");
const queryInput = document.querySelector("#global-search");
const tagFilter = document.querySelector("#search-tag");
const searchResults = document.querySelector("#search-results");
const searchStatus = document.querySelector("#search-status");
const searchStart = searchDialog.querySelector(".search-start");
const catalogButton = header.querySelector(".catalog-jump");
const catalogDialog = document.querySelector("#catalog-dialog");
const sidebar = document.querySelector(".sidebar");
const shell = document.querySelector(".shell");
const caseMain = document.querySelector("#case");
const narrow = matchMedia("(max-width: 760px)");
const homeTools = document.querySelector(".home-tools");
const backToTop = document.querySelector("#back-to-top");
const shortcutsDialog = document.querySelector("#shortcuts-dialog");
let currentRoute = {};
let sidebarCollapsed = false;

const shortcuts = [
  [t("搜索案例", "Search cases"), "⌘ K / Ctrl+K"],
  [t("在搜索框中聚焦首个结果", "Focus the first result from the search field"), "↓"],
  [t("在搜索框中打开首个结果", "Open the first result from the search field"), "Enter"],
  [t("展开或折叠项目首页、案例详情页的目录", "Toggle the directory on source and case pages"), "⌘ B / Ctrl+B"],
  [t("上一个 / 下一个案例", "Previous / next case"), "← / →"],
  [t("全屏时切换到上一个 / 下一个案例", "Previous / next case in fullscreen"), "↑ / ↓"],
  [t("切换当前标签页", "Switch tabs in a tab list"), "← / →"],
  [t("跳到首个 / 末个标签页", "Select the first / last tab"), "Home / End"],
  [t("在提示词区域全选文本", "Select all text in the prompt"), "⌘ A / Ctrl+A"],
  [t("关闭弹窗、来源菜单或退出全屏", "Close a dialog or source menu, or exit fullscreen"), "Esc"],
];

shortcutsDialog.querySelector(".shortcut-list").innerHTML = shortcuts.map(([action, keys]) =>
  `<div><dt>${action}</dt><dd>${keys.split(" / ").map(key => `<kbd>${key}</kbd>`).join(" / ")}</dd></div>`
).join("");

document.querySelector("#show-shortcuts").addEventListener("click", () => {
  closeNavigation();
  shortcutsDialog.showModal();
});
function updateBackToTop() {
  if (!homeTools.hidden) backToTop.toggleAttribute("hidden", window.scrollY < window.innerHeight);
}

window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("resize", updateBackToTop);
backToTop.addEventListener("click", () => {
  document.querySelector("#case-title").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});

const caseIndex = collections.flatMap((collection, index) => {
  const originalCollection = originalCollections[index];
  const englishCollection = englishCollections[index];
  const translations = new Map(collectionCases(englishCollection).map((item) => [item.id, item]));
  const originals = new Map(collectionCases(originalCollection).map((item) => [item.id, item]));

  return collectionCases(collection).map((item) => {
    const original = originals.get(item.id);
    const translation = translations.get(item.id);
    return {
      collection,
      item,
      title: item.title.toLowerCase(),
      context: [
        collection.id,
        collection.title,
        originalCollection.title,
        original.title,
        englishCollection.title,
        translation.title,
        translation.category,
        item.id,
        item.category,
        original.category,
        item.scene,
        item.tip,
        original.tip,
        translation.tip,
        original.scene,
        item.referenceLabel,
        item.searchTerms,
        ...item.tags.flatMap(tag => tagLabels[tag]),
        item.principle,
        ...item.outline,
      ].join(" ").toLowerCase(),
    };
  });
});

const availableTags = [...new Set(caseIndex.flatMap(({ item }) => item.tags))];
tagFilter.add(new Option(t("全部标签", "All tags"), ""));
for (const tag of availableTags.sort((a, b) => t(...tagLabels[a]).localeCompare(t(...tagLabels[b]), document.documentElement.lang))) {
  tagFilter.add(new Option(t(...tagLabels[tag]), tag));
}
tagFilter.addEventListener("change", renderSearchResults);

sourceList.innerHTML = collections
  .map(
    (collection) =>
      `<li><a href="${libraryHref(collection)}" data-source-id="${collection.id}">${collection.title}</a></li>`,
  )
  .join("");

searchStart.querySelector(".search-scope").textContent = t(
  `搜索 ${collections.length} 个来源中的 ${caseIndex.length} 个设计案例`,
  `Search ${caseIndex.length} design cases across ${collections.length} sources`,
);
const suggestions = searchStart.querySelector(".search-suggestions");
for (const term of [t("排版", "Typography"), t("拖动", "Drag"), t("配色", "Color")]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = term;
  button.addEventListener("click", () => {
    queryInput.value = term;
    queryInput.focus();
    renderSearchResults();
  });
  suggestions.append(button);
}

function closeNavigation() {
  sourceMenu.open = false;
  if (searchDialog.open) searchDialog.close();
  if (catalogDialog.open) catalogDialog.close();
  if (shortcutsDialog.open) shortcutsDialog.close();
}

function syncCatalog() {
  const { collection } = currentRoute;
  const collapsed = Boolean(collection && !narrow.matches && sidebarCollapsed);
  sidebar.hidden = !collection || collapsed;
  shell.classList.toggle("catalog-collapsed", collapsed);
  catalogButton.hidden = !collection;
  catalogButton.setAttribute("aria-controls", narrow.matches ? "catalog-dialog" : "catalog");
  catalogButton.setAttribute("aria-expanded", String(narrow.matches ? catalogDialog.open : !sidebar.hidden));
  if (narrow.matches) catalogButton.setAttribute("aria-haspopup", "dialog");
  else catalogButton.removeAttribute("aria-haspopup");
  if (collection) catalogButton.setAttribute("aria-keyshortcuts", "Meta+B Control+B");
  else catalogButton.removeAttribute("aria-keyshortcuts");
}

function placeCatalog() {
  if (narrow.matches) {
    catalogDialog.querySelector(".catalog-content").append(sidebar);
  } else {
    if (catalogDialog.open) catalogDialog.close();
    shell.insertBefore(sidebar, caseMain);
  }
  syncCatalog();
}

export function updateNavigation(route) {
  closeNavigation();
  currentRoute = route;
  const { collection, item, missing, sitemap } = route;
  sourceMenu.hidden = !item;
  syncCatalog();
  homeTools.hidden = Boolean(collection || missing || sitemap || route.favorites);
  document.querySelector(".favorites-link").hidden = homeTools.hidden;
  updateBackToTop();
  if (!homeTools.hidden) homeLink.setAttribute("aria-current", "page");
  else homeLink.removeAttribute("aria-current");
  for (const link of sourceList.querySelectorAll("a")) {
    if (link.dataset.sourceId === collection?.id) {
      link.setAttribute("aria-current", item ? "location" : "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function renderSearchResults() {
  const query = queryInput.value.trim().toLowerCase();
  const tag = tagFilter.value;
  searchStart.hidden = Boolean(query || tag);
  if (!query && !tag) {
    searchResults.replaceChildren();
    searchStatus.textContent = "";
    return;
  }
  const terms = query.split(/\s+/);
  const matches = caseIndex
    .filter(({ title, context, item }) =>
      (!tag || item.tags.includes(tag)) && terms.every((term) => title.includes(term) || context.includes(term)),
    )
    .sort(
      (a, b) =>
        Number(b.title.includes(query)) - Number(a.title.includes(query)),
    );
  const shown = tag ? matches : matches.slice(0, 24);
  searchStatus.textContent =
    matches.length > shown.length
      ? t(`${matches.length} 个结果，显示前 ${shown.length} 个`, `${matches.length} results, showing the first ${shown.length}`)
      : matches.length
        ? t(`${matches.length} 个结果`, `${matches.length} ${matches.length === 1 ? "result" : "results"}`)
        : t("未找到相关案例", "No matching cases");
  searchResults.innerHTML = shown
    .map(
      ({ collection, item }) => `
    <li><a href="${libraryHref(collection, item)}"><strong>${item.title}</strong><small>${collection.title} · ${item.category}</small><small>${item.tags.map(key => t(...tagLabels[key])).join(" · ")}</small></a></li>`,
    )
    .join("");
}

export function openSearch(tag = "") {
  tagFilter.value = tag;
  closeNavigation();
  queryInput.value = "";
  renderSearchResults();
  searchDialog.showModal();
  queryInput.focus();
}

searchButton.addEventListener("click", () => openSearch());
queryInput.addEventListener("input", renderSearchResults);
queryInput.addEventListener("keydown", (event) => {
  if (event.isComposing || !["ArrowDown", "Enter"].includes(event.key)) return;
  const result = searchResults.querySelector("a");
  if (!result) return;
  event.preventDefault();
  if (event.key === "Enter") result.click();
  else result.focus();
});
function toggleCatalog() {
  if (narrow.matches) {
    if (catalogDialog.open) catalogDialog.close();
    else {
      closeNavigation();
      catalogDialog.showModal();
    }
  } else {
    if (sidebar.contains(document.activeElement)) catalogButton.focus();
    sidebarCollapsed = !sidebarCollapsed;
  }
  syncCatalog();
}

catalogButton.addEventListener("click", toggleCatalog);
catalogDialog.addEventListener("close", syncCatalog);
narrow.addEventListener("change", placeCatalog);
placeCatalog();

for (const dialog of [searchDialog, catalogDialog, shortcutsDialog]) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("a[href]"))
      dialog.close();
  });
}

sourceList.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;
  sourceMenu.open = false;
  if (link.href === location.href) sourceMenu.querySelector("summary").focus();
});
document.addEventListener("click", (event) => {
  if (sourceMenu.open && !sourceMenu.contains(event.target))
    sourceMenu.open = false;
});
function handleCatalogShortcut(event) {
  if (currentRoute.collection && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b" &&
      !event.altKey && !event.shiftKey && !event.isComposing && !event.defaultPrevented &&
      !document.querySelector("dialog[open]:not(#catalog-dialog), #case[data-expanded]")) {
    event.preventDefault();
    if (!event.repeat) toggleCatalog();
  }
}

document.addEventListener("keydown", handleCatalogShortcut);
caseMain.addEventListener("load", ({ target }) => {
  if (target instanceof HTMLIFrameElement) {
    target.contentDocument?.addEventListener("keydown", handleCatalogShortcut);
  }
}, true);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sourceMenu.open) {
    sourceMenu.open = false;
    sourceMenu.querySelector("summary").focus();
  }
  if (
    (event.metaKey || event.ctrlKey) &&
    !event.altKey &&
    event.key.toLowerCase() === "k"
  ) {
    event.preventDefault();
    if (!searchDialog.open) openSearch();
  }
});
