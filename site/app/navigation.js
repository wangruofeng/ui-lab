import { normalizeSearch, relevance, searchTerms, tagWords } from "./search-terms.js";
import { connectSlidingTabs } from "./sliding-tabs.js";
import { projects } from "./library-home.js";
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
const resultTabs = document.querySelector("#result-tabs");
const projectTab = resultTabs.querySelector("#projects-tab");
const caseTab = resultTabs.querySelector("#cases-tab");
let preferredTab;
const selectResultTab = connectSlidingTabs(resultTabs, tab => {
  for (const panel of searchResults.children) panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  searchResults.scrollTop = 0;
});
for (const event of ["click", "keydown"]) {
  resultTabs.addEventListener(event, e => {
    if (event === "click" || e.defaultPrevented) preferredTab = resultTabs.querySelector('[aria-selected="true"]');
  });
}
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
  [t("随机浏览案例", "Random case"), "R"],
  [t("搜索项目和案例", "Search projects and cases"), "⌘ K / Ctrl+K"],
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
      chapter: normalizeSearch(original.category + " " + translation.category),
      primaryTags: projects[index].primaryTags,
      names: [original.title, translation.title, item.id].map(normalizeSearch),
      title: normalizeSearch(original.title + " " + translation.title),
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
        item.principle,
        ...item.outline,
      ].join(" ").toLowerCase(),
    };
  });
});

const availableTags = [...new Set(caseIndex.flatMap(({ item }) => item.tags))];
const tagPicker = document.querySelector("#tag-picker");
const tagQuery = document.querySelector("#tag-query");
const tagOptions = document.querySelector("#tag-options");
const allTagsLabel = t("全部标签", "All tags");
const groups = [
  [t("视觉与排版", "Visual design"), "design layout content hierarchy type color depth image brand text texture responsive"],
  [t("组件与交互", "Components & interaction"), "component a11y feedback loading input nav pointer overlay scroll edit list gesture keyboard carousel drag button search"],
  [t("动效与图形", "Motion & graphics"), "motion path shape timing icon transition three particle canvas spring mask physics"],
  [t("数据与媒体", "Data & media"), "data chart map media audio story"],
];
const groupedTags = new Set(groups.flatMap(([, keys]) => keys.split(" ")));
groups.push([t("主题与场景", "Topics & contexts"), availableTags.filter(tag => !groupedTags.has(tag)).join(" ")]);
const usedTags = new Set(availableTags);
tagQuery.placeholder = t("查找标签", "Find a tag");
tagQuery.setAttribute("aria-label", tagQuery.placeholder);

function renderTagOptions() {
  const query = normalizeSearch(tagQuery.value).replace(/^#/, "");
  const chip = (tag, label) => `<button type="button" data-filter-tag="${tag}" aria-pressed="${tagFilter.value === tag}">${label}</button>`;
  const sections = groups.map(([title, keys]) => {
    const tags = keys.split(" ").filter(tag => usedTags.has(tag) &&
      tagWords[tag].some(word => word.includes(query)));
    return tags.length ? `<section><h3>${title}</h3><div>${tags.map(tag => chip(tag, "#" + t(...tagLabels[tag]))).join("")}</div></section>` : "";
  }).join("");
  tagOptions.innerHTML = (query ? "" : chip("", allTagsLabel)) +
    (sections || `<p role="status">${t("没有匹配的标签", "No matching tags")}</p>`);
}

function selectTag(tag) {
  tagFilter.value = tag;
  tagFilter.textContent = tag ? "#" + t(...tagLabels[tag]) : allTagsLabel;
}

function toggleTagPicker(open) {
  tagPicker.hidden = !open;
  tagFilter.setAttribute("aria-expanded", String(open));
  if (open) {
    tagQuery.value = "";
    renderTagOptions();
    tagOptions.scrollTop = 0;
    tagQuery.focus();
  }
}

tagFilter.addEventListener("click", () => toggleTagPicker(tagPicker.hidden));
tagQuery.addEventListener("input", renderTagOptions);
tagQuery.addEventListener("keydown", event => {
  if (event.isComposing || !tagQuery.value.trim() || event.key !== "Enter") return;
  event.preventDefault();
  tagOptions.querySelector("button")?.click();
});
tagOptions.addEventListener("click", event => {
  const button = event.target.closest("[data-filter-tag]");
  if (!button) return;
  selectTag(button.dataset.filterTag);
  toggleTagPicker(false);
  renderSearchResults();
  tagFilter.focus();
});
queryInput.addEventListener("focus", () => toggleTagPicker(false));
searchDialog.addEventListener("cancel", event => {
  if (tagPicker.hidden) return;
  event.preventDefault();
  toggleTagPicker(false);
  tagFilter.focus();
});

sourceList.innerHTML = collections
  .map(
    (collection) =>
      `<li><a href="${libraryHref(collection)}" data-source-id="${collection.id}">${collection.title}</a></li>`,
  )
  .join("");

searchStart.querySelector(".search-scope").textContent = t(
  `搜索 ${collections.length} 个项目和 ${caseIndex.length} 个设计案例`,
  `Search ${caseIndex.length} design cases and ${collections.length} projects`,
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
  if (!sidebar) return;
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

// Rank the case itself first. Its source can break ties between tagged
// cases, but cannot turn a mention in the instructions into a core subject.
function caseFocus(row, terms) {
  let weakest = Infinity;
  let total = 0;
  for (const term of terms) {
    const tagged = term.tags.some(key => row.item.tags.includes(key));
    const title = term.matches(row.title);
    const chapter = term.matches(row.chapter);
    const mainTopic = term.tags.includes(row.item.tags[0]);
    const primarySource = term.tags.some(key => row.primaryTags.includes(key));
    const strength = (title || tagged ? 4 : chapter ? 2 : 0)
      + Number(title) + Number(tagged && mainTopic) + Number(tagged && chapter)
      + Number(tagged && primarySource);
    weakest = Math.min(weakest, strength);
    total += strength;
  }
  return { weakest: terms.length ? weakest : 0, total };
}

function renderSearchResults() {
  const query = queryInput.value.trim().toLowerCase();
  const tag = tagFilter.value;
  searchStart.hidden = Boolean(query || tag);
  if (!query && !tag) {
    searchResults.replaceChildren();
    resultTabs.hidden = true;
    return;
  }
  const terms = searchTerms(query);
  const focusTerms = [...terms];
  if (tag && !terms.some(term => term.tags.includes(tag))) focusTerms.push({ tags: [tag], matches: () => false });
  const normalizedQuery = normalizeSearch(query);
  const projectHits = new Map();
  const ranked = [];
  for (const row of caseIndex) {
    if (tag && !row.item.tags.includes(tag)) continue;
    const score = relevance(terms, row.title, row.item.tags, row.context);
    if (score < 0) continue;
    ranked.push({ row, score, exact: row.names.includes(normalizedQuery), ...caseFocus(row, focusTerms) });
    const hits = projectHits.get(row.collection.id) ?? { best: 0, count: 0, tagged: 0 };
    hits.best = Math.max(hits.best, score);
    hits.count++;
    if (terms.length && terms.every(term => term.tags.some(key => row.item.tags.includes(key)))) hits.tagged++;
    projectHits.set(row.collection.id, hits);
  }
  const matches = ranked.sort((a, b) => Number(b.exact) - Number(a.exact)
    || b.weakest - a.weakest || b.total - a.total || b.score - a.score).map(hit => hit.row);
  const shown = tag ? matches : matches.slice(0, 24);
  const subjects = terms.map(term => term.tags);
  if (tag) subjects.push([tag]);
  const projectMatches = projects.flatMap(project => {
    if (tag && !project.tags.has(tag)) return [];
    const direct = relevance(terms, project.searchTitle, [], project.keywords);
    const hits = projectHits.get(project.entry.id);
    if (direct < 0 && !hits) return [];
    const thematicCoverage = (hits?.tagged ?? 0) / project.items.length;
    const score = Math.max(direct, hits?.best ?? 0) + 6 * thematicCoverage + (hits?.count ?? 0) / project.items.length
      + (query && project.searchTitle.includes(query) ? 8 : 0);
    const primary = subjects.length > 0 && subjects.every(keys => keys.some(key => project.primaryTags.includes(key)));
    const exactName = query === project.entry.id || query === normalizeSearch(project.entry.title);
    // Smooth coverage so a single matching demo does not outrank a library
    // with dozens of matching examples on the strength of a 1/1 ratio.
    const coverage = (terms.length ? hits?.tagged ?? 0 : hits?.count ?? 0) / (project.items.length + 4);
    return [{ ...project, score, primary, exactName, coverage }];
  }).sort((a, b) => Number(b.exactName) - Number(a.exactName)
    || Number(b.primary) - Number(a.primary) || b.coverage - a.coverage || b.score - a.score);
  resultTabs.hidden = false;
  projectTab.textContent = t("项目", "Projects") + ` (${projectMatches.length})`;
  caseTab.textContent = t("案例", "Cases") + ` (${matches.length})`;
  const projectLinks = projectMatches.map(({ entry }) =>
    `<li><a href="${libraryHref(entry)}"><strong>${entry.title}</strong><small>${entry.author}</small></a></li>`
  ).join("");
  const caseLinks = shown
    .map(
      ({ collection, item }) => `
    <li><a href="${libraryHref(collection, item)}"><strong>${item.title}</strong><small>${collection.title} · ${item.category}</small><small>${item.tags.map(key => t(...tagLabels[key])).join(" · ")}</small></a></li>`,
    )
    .join("");
  function panel(id, links, message) {
    return `<section role="tabpanel" id="${id}-panel" aria-labelledby="${id}-tab">
      ${message ? `<p role="status">${message}</p>` : ""}${links ? `<ul>${links}</ul>` : ""}
    </section>`;
  }
  const caseMessage = matches.length > shown.length
    ? t(`显示前 ${shown.length} 个案例`, `Showing the first ${shown.length} cases`)
    : !matches.length ? t("未找到相关案例", "No matching cases") : "";
  searchResults.innerHTML = panel("projects", projectLinks, projectMatches.length ? "" : t("未找到相关项目", "No matching projects"))
    + panel("cases", caseLinks, caseMessage);
  selectResultTab(preferredTab ?? (!projectMatches.length && matches.length ? caseTab : projectTab));
}

export function openSearch(tag = "", query = "") {
  preferredTab = tag ? caseTab : undefined;
  selectTag(tag);
  toggleTagPicker(false);
  closeNavigation();
  queryInput.value = query;
  renderSearchResults();
  searchDialog.showModal();
  queryInput.focus();
}

searchButton.addEventListener("click", () => openSearch());
queryInput.addEventListener("input", renderSearchResults);
queryInput.addEventListener("keydown", (event) => {
  if (event.isComposing || !["ArrowDown", "Enter"].includes(event.key)) return;
  const result = searchResults.querySelector("section:not([hidden]) a");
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
caseMain?.addEventListener("load", ({ target }) => {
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
