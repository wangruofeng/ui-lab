import "./range-inputs.js";
import { syncRangeControls } from "./range-control.js";
import { interactiveDemos } from "./case-demos.js";
import { connectCaseShare, breadcrumbs, caseDetail } from "./case-components.js";
import { connectPlayer } from "./comparison-player.js";
import { caseCount, english, t } from "./locale.js";
import { localizeShell, updateLocaleLinks } from "./locale-shell.js";
import { connectProjectFilters, renderArtwork, renderLibraryHome } from "./library-home.js";
import { showGitHubStars } from "./github-stars.js";
import { renderCaseUsage, renderPricingDetails } from "./project-pricing.js";
import { connectSlidingTabs } from "./sliding-tabs.js";
import { prepareMotionExamples } from "../cases/motion-primitives/motion-primitives-examples.js";
import { installMotionPrimitives } from "../cases/motion-primitives/motion-primitives.js";
import { openSearch, updateNavigation } from "./navigation.js";
import { buildPrompt, renderPromptSource } from "./prompts.js";
import {
  canonicalCasePath,
  collectionCases,
  libraryHref,
  libraryUrl,
  resolveRoute,
  collections,
} from "./library.js";



localizeShell();

const catalog = document.querySelector("#catalog");
const main = document.querySelector("#case");
const artworkDialog = document.querySelector("#artwork-dialog");
const artworkPreview = artworkDialog.querySelector("img");
installMotionPrimitives(main);
const shell = document.querySelector(".shell");
let route = {};
let stopPlayer;

let catalogCollection;
function renderCatalog() {
  const { collection, item } = route;
  if (!collection) return;
  if (item && catalogCollection === collection) {
    const previous = catalog.querySelector('[aria-current="page"]');
    const current = catalog.querySelector(`a[href="${CSS.escape(libraryHref(collection, item))}"]`);
    previous?.removeAttribute("aria-current");
    current.setAttribute("aria-current", "page");
    const group = current.closest("details");
    if (!group.open) {
      // Measure the final row position before scrolling across chapters.
      group.classList.add("catalog-auto-open");
      group.open = true;
      current.getBoundingClientRect();
      group.classList.remove("catalog-auto-open");
    }
    return;
  }
  catalogCollection = collection;
  catalog.innerHTML =
    collection.categories
      .map(
        (group) => `
    <details ${group.title === item?.category ? "open" : ""}>
      <summary><strong>${group.title}</strong><span>${group.items.length}</span></summary>
      <ul>${group.items.map((entry) => `<li><a href="${libraryHref(collection, entry)}" ${item?.id === entry.id ? 'aria-current="page"' : ""}>${entry.principle ? entry.title.split("：", 1)[0] : entry.title}${entry.principle ? ` <small class="catalog-principle">${entry.principle}</small>` : ""}</a></li>`).join("")}</ul>
    </details>`,
      )
      .join("");
}

function renderCollectionMeta(collection, count) {
  return `<p class="collection-meta">
    <span>${collection.type} · ${collection.author} · ${renderCaseUsage(collection, count)}</span>
    ${collection.edition ? `<span>${collection.edition}</span>` : ""}
  </p>`;
}

const favoritesKey = "ui-lab.favorites.v1";

function browserFavorites() {
  const entries = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey));
    if (!Array.isArray(saved)) return entries;
    for (const entry of saved) {
      // Earlier versions stored only the case path.
      const storedPath = typeof entry === "string" ? entry : entry?.path;
      if (typeof storedPath !== "string") continue;
      const path = canonicalCasePath(storedPath);
      if (entries.has(path)) continue;
      const date = entry.savedAt;
      const savedAt = Number.isFinite(date) && Number.isFinite(new Date(date).getTime()) ? date : null;
      entries.set(path, { path, savedAt });
    }
  } catch {
    // Storage can be unavailable in restricted browsing contexts.
  }
  return entries;
}

let localRows;
const localPreview = ["127.0.0.1", "localhost"].includes(location.hostname);
const migrationKey = favoritesKey + ".imported";
let pendingSync = Promise.resolve();

function syncFavorites(change) {
  const result = pendingSync.then(() => requestFavorites(change));
  pendingSync = result.catch(() => {});
  return result;
}

async function requestFavorites(change) {
  const response = await fetch("/_local/favorites.json", {
    method: change ? "POST" : "GET",
    headers: { "X-UI-Lab": "favorites", "Content-Type": "application/json" },
    body: change && JSON.stringify(change),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Favorites " + response.status);
  const rows = await response.json();
  localRows = rows;
}

function readFavorites() {
  return localPreview ? new Map(localRows.map(row => [row.path, row])) : browserFavorites();
}

function reportFailure(error) {
  console.error(error);
  window.alert(t("收藏同步失败，请检查本地服务及存储权限后刷新。", "Favorites sync failed. Check storage and reload."));
}

if (localPreview) {
  try {
    let legacy = [];
    try {
      if (!localStorage.getItem(migrationKey)) legacy = [...browserFavorites().values()];
    } catch { /* File storage works without browser storage. */ }
    await syncFavorites(legacy.length ? { action: "merge", entries: legacy } : undefined);
    if (legacy.length) localStorage.setItem(migrationKey, "1");
  } catch (error) {
    localRows ??= [...browserFavorites().values()];
    reportFailure(error);
  }
  const refresh = () => syncFavorites().then(updateFavorites).catch(reportFailure);
  window.addEventListener("focus", refresh);
  window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
  window.addEventListener("storage", event => { if (event.key === favoritesKey + ".changed") refresh(); });
}

async function persistFavorites(path, remove) {
  const entry = { path, savedAt: Date.now() };
  try {
    if (localPreview) {
      await syncFavorites({ action: remove ? "remove" : "add", entries: [entry] });
      try { localStorage.setItem(favoritesKey + ".changed", String(Date.now())); } catch {}
    } else {
      const saved = browserFavorites();
      saved.delete(path);
      localStorage.setItem(favoritesKey, JSON.stringify(remove ? [...saved.values()] : [entry, ...saved.values()]));
    }
  } catch (error) {
    reportFailure(error);
    return false;
  }
  updateFavorites();
  return true;
}

function updateFavorites() {
  const saved = readFavorites();
  const button = main.querySelector("#favorite-case");
  if (button) {
    const selected = saved.has(button.dataset.path);
    button.setAttribute("aria-pressed", String(selected));
    button.title = selected ? t("取消收藏", "Remove favorite") : t("收藏", "Save");
  }
  const list = main.querySelector("#favorite-list");
  if (!list) return;
  const formatter = new Intl.DateTimeFormat(english ? "en" : "zh-CN", {
    year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const grouped = main.querySelector("#favorite-projects").checked;
  const collapsed = new Set([...list.querySelectorAll("details:not([open])")].map(group => group.dataset.project));
  const groups = new Map();
  let index = 0;
  for (const { path, savedAt } of saved.values()) {
    const { collection, item } = resolveRoute(path);
    if (!item) continue;
    const time = savedAt === null ? t("未记录", "Unknown") :
      `<time datetime="${new Date(savedAt).toISOString()}">${formatter.format(savedAt)}</time>`;
    const removeLabel = t("取消收藏", "Remove favorite");
    const titleId = `favorite-title-${index++}`;
    const key = grouped ? collection : null;
    if (!groups.has(key)) groups.set(key, []);
    const rows = groups.get(key);
    rows.push(`<tr><td><a id="${titleId}" href="${libraryHref(collection, item)}">${item.title}</a>
      ${grouped ? "" : `<small>${collection.title}</small>`}</td><td>${time}</td><td>
        <button type="button" class="case-header-action remove-favorite" data-path="${libraryHref(collection, item, "zh-CN")}"
          title="${removeLabel}" aria-label="${removeLabel}" aria-describedby="${titleId}">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v12l-4-3-4 3z"/></svg>
        </button></td></tr>`);
  }
  const table = rows => `<table><thead><tr>
    <th scope="col">${t("案例", "Case")}</th><th scope="col">${t("收藏时间", "Date saved")}</th><th scope="col" aria-label="${t("操作", "Actions")}"></th>
    </tr></thead><tbody>${rows.join("")}</tbody></table>`;
  list.innerHTML = [...groups].map(([project, rows]) => {
    if (!project) return table(rows);
    return `<details data-project="${project.id}" ${collapsed.has(project.id) ? "" : "open"}>
      <summary>${project.title} <span>${caseCount(rows.length)}</span></summary>
      ${table(rows)}</details>`;
  }).join("") || `<p>${t("暂无收藏。", "No favorites yet.")}</p>`;
}

window.addEventListener("storage", event => {
  if (!localPreview && (event.key === favoritesKey || event.key === null)) updateFavorites();
});

function renderCase(collection, active) {
  const motionExample = active.kind === "motion-primitives";
  const interactiveDemo = interactiveDemos[active.demo];
  document.title = `${active.title} · ${collection.title} · ${t("设计案例库", "Design Case Library")}`;
  main.innerHTML = caseDetail(collection, active, interactiveDemo, breadcrumbs(collection, active));
  updateFavorites();
  main.querySelector("#favorite-case").addEventListener("click", ({ currentTarget }) => {
    const saved = readFavorites();
    const path = currentTarget.dataset.path;
    persistFavorites(path, saved.has(path));
  });
  for (const button of main.querySelectorAll("[data-case-tag]")) {
    button.addEventListener("click", () => openSearch(button.dataset.caseTag));
  }
  connectCaseShare(main, libraryUrl(collection, active), active.title);
  if (interactiveDemo) {
    const section = main.querySelector(".interactive-demo");
    interactiveDemo.connect?.(section, active.variant);
    const buttons = section.querySelectorAll("[data-demo-toolbar]");
    main.querySelector(".demo-actions").append(...buttons);
  } else if (!active.playbookDemo && !motionExample) {
    stopPlayer = connectPlayer(main);
  }
  syncRangeControls(main);
  positionDemoActions = connectDemoActions();
  connectCaseViews();
  const prompt = document.querySelector("#case-prompt");
  const copyStatus = document.querySelector("#copy-status");
  const markdown = buildPrompt(collection, active);
  renderPromptSource(prompt, markdown);
  function selectPrompt() {
    prompt.focus();
    window.getSelection().selectAllChildren(prompt);
  }
  prompt.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "a" || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
    event.preventDefault();
    selectPrompt();
  });
  const copyButton = document.querySelector("#copy-prompt");
  let copyFeedbackTimer;
  copyButton.addEventListener("click", async () => {
    clearTimeout(copyFeedbackTimer);
    delete copyButton.dataset.copied;
    copyStatus.textContent = "";
    try {
      await navigator.clipboard.writeText(markdown);
      if (!copyButton.isConnected) return;
      copyButton.dataset.copied = "true";
      copyStatus.textContent = t("已复制提示词", "Prompt copied");
      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        delete copyButton.dataset.copied;
        copyStatus.textContent = "";
      }, 2000);
    } catch {
      if (!copyButton.isConnected) return;
      selectPrompt();
      copyStatus.textContent = t("已选中提示词，请手动复制", "Prompt selected. Copy it manually.");
    }
  });
  renderCatalog();
}



// Move the existing toolbar so controls retain their values and event handlers.
function connectDemoActions() {
  const heading = main.querySelector(".case-demo-heading");
  if (!heading || main.querySelector('[data-case="react-bits-pro/signature"]')) return;

  const controls = main.querySelector(".case-view-actions .demo-actions");
  const fullscreenButton = main.querySelector(".case-fullscreen");
  const extras = Array.from(main.querySelectorAll("[data-demo-fullscreen-action]"), control => {
    const home = document.createComment("demo control");
    control.before(home);
    return { control, home };
  });
  return expanded => {
    if (expanded === (controls.parentElement === heading)) return;
    if (expanded) {
      heading.append(controls);
      controls.prepend(...extras.map(({ control }) => control));
    } else {
      fullscreenButton.before(controls);
      for (const { control, home } of extras) home.after(control);
    }
  };
}

function connectCaseViews() {
  const tablist = main.querySelector(".case-view-tabs");
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const [demoTab] = tabs;
  const toolbar = main.querySelector(".demo-actions");

  connectSlidingTabs(tablist, selected => {
    for (const tab of tabs) {
      document.getElementById(tab.getAttribute("aria-controls")).hidden = tab !== selected;
    }
    toolbar.hidden = selected !== demoTab;
  });
}

// Keep the same main element and iframe when entering or exiting fullscreen.
const canUsePopover = typeof main.showPopover === "function";
let pageFullscreen = false;
let fullscreenScrollTop;
let positionDemoActions;
const fullscreenHintKey = "ui-lab.fullscreen-arrows.v1";
const desktopShortcutHints = window.matchMedia("(hover: hover) and (pointer: fine)");
let fullscreenHintSeen = false;
try { fullscreenHintSeen = localStorage.getItem(fullscreenHintKey) === "1"; } catch {}


const desktopLayout = window.matchMedia("(min-width: 761px)");

function positionFavorite() {
  const favorite = main.querySelector("#favorite-case");
  if (!favorite) return;
  const anchor = main.hasAttribute("data-expanded") && desktopLayout.matches
    ? main.querySelector(".case-fullscreen")
    : main.querySelector("#share-case");
  if (anchor && anchor.previousElementSibling !== favorite) anchor.before(favorite);
}

desktopLayout.addEventListener("change", positionFavorite);

function syncCaseFullscreen() {
  const expanded = pageFullscreen || document.fullscreenElement === main;
  if (expanded) main.dataset.expanded = pageFullscreen ? "page" : "native";
  else main.removeAttribute("data-expanded");
  const status = main.querySelector(".case-nav-status");
  if (expanded && status && desktopShortcutHints.matches && !fullscreenHintSeen) {
    fullscreenHintSeen = true;
    try { localStorage.setItem(fullscreenHintKey, "1"); } catch {}
    status.textContent = t("← 或 ↑ 上一个案例，→ 或 ↓ 下一个案例", "← or ↑ for the previous case, → or ↓ for the next");
    clearTimeout(caseNavStatusTimer);
    caseNavStatusTimer = setTimeout(() => { status.textContent = ""; }, 4500);
  } else if (!expanded && status && fullscreenScrollTop !== undefined) {
    status.textContent = "";
  }
  positionDemoActions?.(expanded);
  positionFavorite();
  const button = main.querySelector(".case-fullscreen");
  if (button) {
    button.querySelector("span").textContent = expanded ? t("退出全屏", "Exit fullscreen") : t("全屏", "Fullscreen");
  }
  if (!expanded && fullscreenScrollTop !== undefined) {
    button?.focus({ preventScroll: true });
    window.scrollTo({ top: fullscreenScrollTop, behavior: "instant" });
    fullscreenScrollTop = undefined;
  }
}

main.addEventListener("fullscreenchange", syncCaseFullscreen);
main.addEventListener("click", async event => {
  const button = event.target.closest(".case-fullscreen");
  if (!button) return;
  if (pageFullscreen) {
    pageFullscreen = false;
  } else if (document.fullscreenElement === main) {
    await document.exitFullscreen();
  } else {
    fullscreenScrollTop = window.scrollY;
    if (document.fullscreenEnabled && main.requestFullscreen) {
      try {
        await main.requestFullscreen();
      } catch {
        if (!button.isConnected) return;
        pageFullscreen = true;
      }
    } else {
      pageFullscreen = true;
    }
    main.focus({ preventScroll: true });
  }
  syncCaseFullscreen();
});



function connectChapterGrid(grid) {
  const cards = [...grid.children];
  if (!cards.length) return;

  const style = getComputedStyle(grid);
  const gap = parseFloat(style.columnGap);
  const minWidth = parseFloat(style.getPropertyValue("--chapter-min-width"));

  function layout() {
    const width = grid.getBoundingClientRect().width;
    const columns = Math.min(cards.length, Math.max(1, Math.floor((width + gap) / (minWidth + gap))));
    grid.style.setProperty("--chapter-columns", columns);
    grid.classList.toggle("chapter-grid-stacked", columns > 1);
    if (columns === 1) {
      grid.style.removeProperty("min-height");
      return;
    }

    // Assign valid columns before measuring wrapped content after a resize.
    cards.forEach((card, index) => card.style.setProperty("--chapter-column", index % columns + 1));
    const heights = cards.map(card => card.getBoundingClientRect().height);
    const offsets = Array(columns).fill(0);
    cards.forEach((card, index) => {
      const column = offsets.indexOf(Math.min(...offsets));
      card.style.setProperty("--chapter-column", column + 1);
      card.style.setProperty("--chapter-top", `${offsets[column]}px`);
      offsets[column] += heights[index] + gap;
    });
    grid.style.minHeight = `${Math.max(...offsets) - gap}px`;
  }

  layout();
  const observer = new ResizeObserver(() => {
    if (grid.isConnected) layout();
    else observer.disconnect();
  });
  observer.observe(grid);
  cards.forEach(card => observer.observe(card));
}

function renderOverview(collection) {
  if (collection) {
    const chapters = collection.categories.map((category, index) => ({
      ...category,
      headingId: `collection-chapter-${index + 1}`,
    }));
    const chapterCards = chapters.map(({ title, items, headingId }) => `
      <section class="chapter-card">
        <h2 id="${headingId}" tabindex="-1">${title} <small>${caseCount(items.length)}</small></h2>
        <ul>${items.map((item) => `<li><a href="${libraryHref(collection, item)}">${item.thumbnail ? `<img class="case-thumbnail" src="${item.thumbnail}" width="24" height="24" loading="lazy" alt="">` : ""}${item.title}</a></li>`).join("")}</ul>
      </section>`).join("");
    const chapterJumps = chapters.map(({ title, headingId }) =>
      `<button type="button" aria-controls="${headingId}">${title}</button>`,
    ).join("");
    main.innerHTML = `
      <header class="collection-header">
        <div class="page-context">
          ${breadcrumbs(collection)}
          ${collection.url ? `<a class="source-reference" href="${collection.url}">${t("来源", "Source")}</a>` : ""}
        </div>
        <div class="collection-heading">
          <h1 id="case-title" tabindex="-1">${collection.title}</h1>
          ${renderArtwork(collection.artwork, true)}
          <p class="intro">${collection.description}</p>
          ${renderCollectionMeta(collection, collectionCases(collection).length)}
          ${renderPricingDetails(collection)}
        </div>
      </header>
      <nav class="chapter-jumps" aria-label="${t("章节直达", "Jump to a chapter")}">${chapterJumps}</nav>
      <div class="chapter-grid collection-chapters">${chapterCards}</div>`;
    showGitHubStars(main.querySelector(".collection-meta"), collection);
    connectChapterGrid(main.querySelector(".collection-chapters"));
    for (const button of main.querySelectorAll(".chapter-jumps button")) {
      button.addEventListener("click", () => {
        const heading = document.getElementById(button.getAttribute("aria-controls"));
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: "start" });
      });
    }
    return;
  }

  main.innerHTML = renderLibraryHome();
  connectProjectFilters(main);
  const query = new URLSearchParams(location.search).get("q");
  if (query !== null) openSearch("", query);
}

const favoriteViewKey = "ui-lab.favorites.view";
let projectView = false;
try { projectView = localStorage.getItem(favoriteViewKey) === "project"; } catch {}

async function importFavorites(input) {
  const file = input.files[0];
  input.value = "";
  if (!file) return;
  try {
    if (file.size > 1024 * 1024) throw new Error("File too large");
    const rows = JSON.parse(await file.text());
    if (!Array.isArray(rows)) throw new Error("Expected favorites");
    const raw = localStorage.getItem(favoritesKey);
    if (raw !== null && !Array.isArray(JSON.parse(raw))) throw new Error("Invalid storage");
    const saved = browserFavorites();
    const before = saved.size;
    for (const row of rows) {
      const path = typeof row === "string" ? row : row?.path;
      const savedAt = row?.savedAt ?? null;
      if (typeof path !== "string" || !path.startsWith("/") ||
          (savedAt !== null && (!Number.isSafeInteger(savedAt) || Math.abs(savedAt) > 8.64e15))) {
        throw new Error("Invalid favorite");
      }
      const { collection, item } = resolveRoute(path);
      if (!item) throw new Error("Unknown case");
      const key = libraryHref(collection, item, "zh-CN");
      if (!saved.has(key)) saved.set(key, { path: key, savedAt });
    }
    const count = saved.size - before;
    if (!count) return window.alert(t("没有新收藏。", "No new favorites."));
    if (!window.confirm(t(
      `新增 ${count} 条收藏，合并后共 ${saved.size} 条。保留已有收藏，仅保存在当前浏览器。确认导入？`,
      `Add ${count} favorites for a total of ${saved.size}? Existing favorites are kept. Saved only in this browser.`
    ))) return;
    if (localStorage.getItem(favoritesKey) !== raw) throw new Error("Favorites changed");
    const merged = [...saved.values()].sort((a, b) => b.savedAt - a.savedAt);
    localStorage.setItem(favoritesKey, JSON.stringify(merged));
    updateFavorites();
  } catch (error) {
    console.error(error);
    window.alert(t("导入失败，请检查收藏文件和浏览器存储后重试。", "Import failed. Check your file and browser storage."));
  }
}

function renderFavorites() {
  const title = t("收藏", "Favorites");
  document.title = `${title} · UI Lab`;
  main.innerHTML = `${breadcrumbs(null, null, title)}
    <div class="favorite-heading">
      <h1 id="case-title" tabindex="-1">${title}</h1>
      <div class="loading-segments" role="radiogroup" aria-label="${t("收藏视图", "Favorites view")}">
        <label><input type="radio" name="favorite-view" value="time" ${projectView ? "" : "checked"}><span>${t("按时间", "By date")}</span></label>
        <label><input type="radio" name="favorite-view" value="project" id="favorite-projects" ${projectView ? "checked" : ""}><span>${t("按项目", "By project")}</span></label>
      </div>
    </div>
    ${localPreview ? "" : `<button type="button" id="import-favorites">${t("导入收藏 JSON", "Import favorites JSON")}</button>
      <input hidden type="file" id="favorites-file" accept=".json,application/json">`}
    <div id="favorite-list"></div>`;
  const input = main.querySelector("#favorites-file");
  if (input) {
    main.querySelector("#import-favorites").addEventListener("click", () => input.click());
    input.addEventListener("change", () => importFavorites(input));
  }
  main.querySelector(".favorite-heading").addEventListener("change", event => {
    projectView = event.target.value === "project";
    try { localStorage.setItem(favoriteViewKey, event.target.value); } catch {}
    updateFavorites();
  });
  const list = main.querySelector("#favorite-list");
  list.addEventListener("click", async event => {
    const button = event.target.closest(".remove-favorite");
    if (!button) return;
    const visibleButtons = () => [...list.querySelectorAll(".remove-favorite")]
      .filter(control => !control.closest("details:not([open])"));
    const index = visibleButtons().indexOf(button);
    if (!await persistFavorites(button.dataset.path, true)) return;
    const buttons = visibleButtons();
    (buttons[index] ?? buttons[index - 1] ?? main.querySelector("#case-title")).focus();
  });
  updateFavorites();
}

function renderSitemap() {
  const sources = collections.map((collection) => {
    const chapters = collection.categories.map((category) => `
      <section class="chapter-card">
        <h3>${category.title}</h3>
        <ul>${category.items.map((item) => `<li><a href="${libraryHref(collection, item)}">${item.title}</a></li>`).join("")}</ul>
      </section>`).join("");
    return `
      <details class="sitemap-source">
        <summary>${collection.title} <span>${caseCount(collectionCases(collection).length)}</span></summary>
        <p><a href="${libraryHref(collection)}">${t("查看案例目录", "Browse cases")}</a></p>
        <div class="chapter-grid sitemap-chapters">${chapters}</div>
      </details>`;
  }).join("");
  main.innerHTML = `
    ${breadcrumbs(null, null, t("站点地图", "Sitemap"))}
    <div class="sitemap-heading">
      <h1 id="case-title" tabindex="-1">${t("站点地图", "Sitemap")}</h1>
      <a href="/sitemap.xml" aria-label="${t("XML 版站点地图", "XML sitemap")}">${t("XML 版", "XML")}</a>
    </div>
    <div class="sitemap-sources">${sources}</div>`;
  main.querySelectorAll(".sitemap-chapters").forEach(connectChapterGrid);
}

function renderRoute() {
  positionDemoActions = undefined;
  if (artworkDialog.open) artworkDialog.close();
  stopPlayer?.();
  stopPlayer = undefined;
  route = resolveRoute(location.pathname);
  updateLocaleLinks();
  const { collection, item, missing, sitemap } = route;
  updateNavigation(route);
  shell.classList.toggle("library-shell", !collection);
  document.title = collection
    ? `${collection.title} · ${t("设计案例库", "Design Case Library")}`
    : t("设计案例库", "Design Case Library");
  if (route.favorites) {
    renderFavorites();
  } else if (sitemap) {
    document.title = `${t("站点地图", "Sitemap")} · ${t("设计案例库", "Design Case Library")}`;
    renderSitemap();
  } else if (missing) {
    main.innerHTML = `<h1 id="case-title" tabindex="-1">${t("找不到案例", "Case not found")}</h1><p><a href="${libraryHref()}">${t("返回案例库", "Back to the library")}</a></p>`;
  } else if (item) {
    renderCase(collection, item);
  } else {
    renderOverview(collection);
    renderCatalog();
  }
  syncCaseFullscreen();
  prepareMotionExamples(main);
}

document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
let caseNavStatusTimer;
let lastCaseArrowTime = -Infinity;
function handleCaseArrows(event) {
  if (!route.item || event.defaultPrevented || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const expanded = main.hasAttribute("data-expanded");
  let direction = event.key;
  if (expanded && direction === "ArrowUp") direction = "ArrowLeft";
  if (expanded && direction === "ArrowDown") direction = "ArrowRight";
  if (direction !== "ArrowLeft" && direction !== "ArrowRight") return;
  const target = event.composedPath()[0];
  if (target.isContentEditable || target.closest?.(
    'input, textarea, select, video, audio, [role="slider"], [role="spinbutton"], [role="listbox"], [role="menu"], [role="grid"], [role="tree"], [role="radiogroup"], .source-menu'
  )) return;
  if (!expanded && target.closest?.(".case-workspace")) return;
  if (document.fullscreenElement && document.fullscreenElement !== main) return;
  if (document.querySelector("dialog[open]") || (canUsePopover && main.querySelector(":popover-open"))) return;

  event.preventDefault();
  const now = performance.now();
  if (event.repeat && now - lastCaseArrowTime < 160) return;
  lastCaseArrowTime = now;

  // The URL can be one keypress ahead of the DOM during a fullscreen capture.
  const { collection, item } = resolveRoute(location.pathname);
  if (!item) return;
  const cases = collectionCases(collection);
  const index = cases.findIndex(candidate => candidate.id === item.id);
  const adjacentCase = cases[index + (direction === "ArrowLeft" ? -1 : 1)];
  if (adjacentCase) {
    history.pushState(null, "", libraryHref(collection, adjacentCase));
    navigateToRoute({ centerCase: !expanded });
    return;
  }
  const status = main.querySelector(".case-nav-status");
  status.textContent = direction === "ArrowLeft"
    ? t("已经是第一个案例了", "This is the first case.")
    : t("已经是最后一个案例了", "This is the last case.");
  clearTimeout(caseNavStatusTimer);
  caseNavStatusTimer = setTimeout(() => { status.textContent = ""; }, 2200);
}
function findPlaybackButton(root) {
  const labels = /^(播放|暂停|继续|继续播放|重播|重新播放|play|pause|resume|replay)$/i;
  for (const button of root.querySelectorAll("button:enabled")) {
    const label = button.getAttribute("aria-label") || button.textContent;
    const playbackControl = button.matches("button.playback, .playback button, .mini-player .play") ||
      /^(播放录音|暂停录音|play recording|pause recording)$/i.test(label.trim());
    if ((playbackControl || labels.test(label.trim())) && button.getClientRects().length) return button;
  }
  for (const frame of root.querySelectorAll("iframe")) {
    if (!frame.contentDocument || !frame.getClientRects().length) continue;
    const button = findPlaybackButton(frame.contentDocument);
    if (button) return button;
  }
}

function singleComparisonSwitch(doc) {
  const switches = doc?.querySelectorAll('#demo [role="switch"]');
  if (switches?.length !== 1) return null;
  const toggle = switches[0];
  return toggle.id === "playbook-tip-switch" && !toggle.disabled && toggle.getClientRects().length ? toggle : null;
}

const switchHintKey = "ui-lab.comparison-space.v1";
let switchHintSeen = false;
try { switchHintSeen = localStorage.getItem(switchHintKey) === "1"; } catch {}

function showComparisonShortcut(frame) {
  if (switchHintSeen || !desktopShortcutHints.matches) return;
  const doc = frame.contentDocument;
  const status = main.querySelector(".case-nav-status");
  if (!status || !doc) return;
  function check() {
    if (!singleComparisonSwitch(doc)) return;
    observer.disconnect();
    if (!desktopShortcutHints.matches) return;
    switchHintSeen = true;
    try { localStorage.setItem(switchHintKey, "1"); } catch {}
    status.textContent = t("按空格键切换前后对照", "Press Space to switch between before and after");
    clearTimeout(caseNavStatusTimer);
    caseNavStatusTimer = setTimeout(() => { status.textContent = ""; }, 4000);
  }
  const observer = new MutationObserver(check);
  observer.observe(doc.body, { childList: true, subtree: true });
  check();
}

function handlePlaybackSpace(event) {
  if (event.key !== " " || event.defaultPrevented || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const panel = main.querySelector(".case-demo-panel");
  if (!panel || panel.hidden) return;
  const target = event.composedPath()[0];
  if (target.isContentEditable || target.closest?.(
    'input, textarea, select, button, a[href], summary, video, audio, [role="button"], [role="slider"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"]'
  )) return;
  for (const doc of new Set([document, event.currentTarget])) {
    if (doc.querySelector("dialog[open]") || (canUsePopover && doc.querySelector(":popover-open"))) return;
  }
  const frame = panel.querySelector(".playbook-frame");
  const button = frame ? singleComparisonSwitch(frame.contentDocument) : findPlaybackButton(panel.closest(".case-workspace"));
  if (!button) return;
  event.preventDefault();
  if (!event.repeat) button.click();
}

document.addEventListener("keydown", event => {
  handlePlaybackSpace(event);
  if (!exitPageFullscreenOnEscape(event)) handleCaseArrows(event);
});

function exitPageFullscreenOnEscape(event) {
  if (!pageFullscreen || event.key !== "Escape" || event.defaultPrevented ||
      event.currentTarget.querySelector("dialog[open]") ||
      (canUsePopover && event.currentTarget.querySelector(":popover-open"))) return false;
  event.preventDefault();
  pageFullscreen = false;
  syncCaseFullscreen();
  return true;
}

// Key events stay inside their browsing context, including nested demo frames.
function connectDemoFrame(frame) {
  const doc = frame.contentDocument;
  if (!doc) return;
  if (frame.matches(".playbook-frame")) showComparisonShortcut(frame);
  doc.addEventListener("load", onDemoFrameLoad, true);
  doc.addEventListener("keydown", handleFrameKey);
  doc.querySelectorAll("iframe").forEach(connectDemoFrame);
}
function onDemoFrameLoad({ target }) {
  if (target.tagName === "IFRAME") connectDemoFrame(target);
}
function handleFrameKey(event) {
  handlePlaybackSpace(event);
  if (!main.hasAttribute("data-expanded") || event.defaultPrevented ||
      event.currentTarget.querySelector("dialog[open]") ||
      (canUsePopover && event.currentTarget.querySelector(":popover-open"))) return;
  if (!exitPageFullscreenOnEscape(event)) handleCaseArrows(event);
}
main.addEventListener("load", onDemoFrameLoad, true);

function centerCaseForReading(previousInset) {
  const panel = main.querySelector(".case-demo-panel") ?? main.querySelector(".case-header");
  if (!panel) return;
  const rect = panel.getBoundingClientRect();
  // Keep a visible reading position across adjacent cases of different heights.
  const maxInset = window.innerHeight / 3;
  const inset = previousInset >= 12 && previousInset <= maxInset
    ? previousInset
    : Math.min(maxInset, Math.max(12, (window.innerHeight - rect.height) / 2));
  const top = Math.max(0, window.scrollY + rect.top - inset);
  const previousSpace = parseFloat(document.body.style.getPropertyValue("--case-reading-space")) || 0;
  const pageHeight = document.documentElement.scrollHeight - previousSpace;
  const space = Math.max(0, Math.ceil(top + window.innerHeight - pageHeight));
  document.body.style.setProperty("--case-reading-space", space + "px");
  if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
}

function renderDestination(centerCase) {
  const wasExpanded = main.hasAttribute("data-expanded");
  const showPrompt = wasExpanded && main.querySelector("#case-prompt-tab")?.ariaSelected === "true";
  const previousInset = centerCase ? main.querySelector(".case-demo-panel")?.getBoundingClientRect().top : undefined;
  renderRoute();
  if (wasExpanded) {
    const button = main.querySelector(".case-fullscreen");
    if (button) {
      if (showPrompt) main.querySelector("#case-prompt-tab").click();
      main.scrollTop = 0;
      main.focus({ preventScroll: true });
      return;
    }
    if (document.fullscreenElement === main) document.exitFullscreen();
    pageFullscreen = false;
    fullscreenScrollTop = undefined;
    syncCaseFullscreen();
  }
  document.querySelector("#case-title").focus({ preventScroll: true });
  if (centerCase) {
    centerCaseForReading(previousInset);
    const sidebar = catalog.closest(".shell > .sidebar");
    const current = catalog.querySelector('[aria-current="page"]');
    if (sidebar?.clientHeight && current) {
      const bounds = sidebar.getBoundingClientRect();
      const row = current.getBoundingClientRect();
      const offset = row.top - bounds.top + (row.height - sidebar.clientHeight) / 2;
      sidebar.scrollTo({ top: sidebar.scrollTop + offset, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  } else window.scrollTo(0, 0);
}

// Keep the captured panel visible while the replacement iframe starts. Bound
// the wait so a slow third-party embed cannot hold the navigation indefinitely.
function waitForDemoFrames(signal) {
  const frames = main.querySelectorAll(".case-demo-panel:not([hidden]) iframe");
  if (!frames.length) return;
  return new Promise(resolve => {
    let remaining = frames.length;
    const listeners = new AbortController();
    const finish = () => {
      clearTimeout(timeout);
      listeners.abort();
      resolve();
    };
    const timeout = setTimeout(finish, 650);
    signal.addEventListener("abort", finish, { signal: listeners.signal });
    for (const frame of frames) {
      frame.addEventListener("load", () => {
        if (--remaining === 0) finish();
      }, { once: true, signal: listeners.signal });
    }
  });
}

let caseTransition;
function navigateToRoute({ centerCase = false } = {}) {
  if (!centerCase) document.body.style.removeProperty("--case-reading-space");
  caseTransition?.abort();
  const destination = resolveRoute(location.pathname);
  if (!main.hasAttribute("data-expanded") || !document.startViewTransition ||
      !destination.item) {
    renderDestination(centerCase);
    return;
  }

  const controller = new AbortController();
  caseTransition = controller;
  const transition = document.startViewTransition(() => {
    if (controller.signal.aborted) return;
    renderDestination(centerCase);
    return waitForDemoFrames(controller.signal);
  });
  controller.signal.addEventListener("abort", () => transition.skipTransition(), { once: true });
  transition.finished.finally(() => {
    if (caseTransition === controller) caseTransition = undefined;
  });
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest("a[href]");
  if (!link || link.target || link.hasAttribute("download") ||
      link.origin !== location.origin || link.classList.contains("locale-switch") || link.hash || link.search ||
      resolveRoute(link.pathname).missing) return;

  event.preventDefault();
  if (link.href === location.href) return;
  history.pushState(null, "", link.href);
  navigateToRoute({ centerCase: Boolean(link.closest(".case-nav")) && !main.hasAttribute("data-expanded") });
});
window.addEventListener("popstate", navigateToRoute);
document.addEventListener("load", ({ target }) => {
  if (target instanceof HTMLImageElement && target.hasAttribute("data-fade-on-load")) {
    target.classList.add("image-loaded");
  }
}, true);
renderRoute();
delete document.documentElement.dataset.localizing;

function selectDemoOption(button) {
  const group = button.parentElement;
  group
    .querySelector('[aria-pressed="true"]')
    ?.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-pressed", "true");
}

const synchronizedControls = [
  ".postcard-flip",
  ".print-guides-toggle",
  ".hacker-gray",
  ".hacker-grid-toggle",
  ".hacker-space-guides",
  ".hacker-weight-zoom",
  ".hacker-rule-guides",
  ".hacker-column-guides",
  ".hacker-narrow",
  ".hacker-reveal-ink",
  ".hacker-type-toggle",
];

main.addEventListener("input", (event) => {
  const matched = synchronizedControls.find((selector) =>
    event.target.matches(selector),
  );
  if (matched) {
    for (const toggle of main.querySelectorAll(matched)) {
      toggle.checked = event.target.checked;
    }
    return;
  }
  if (event.target.matches("[data-hacker-row]")) {
    for (const row of main.querySelectorAll("[data-hacker-row]")) {
      if (row.dataset.hackerRow === event.target.dataset.hackerRow) {
        row.checked = event.target.checked;
      }
    }
    return;
  }
  if (!event.target.matches(".print-headline")) return;
  const headline = event.target.textContent;
  for (const other of main.querySelectorAll(".print-headline")) {
    if (other !== event.target) other.textContent = headline;
  }
});

main.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-demo-form]");
  if (!form) return;
  event.preventDefault();
  form.querySelector(".demo-feedback").textContent =
    t(`${event.submitter.textContent}成功（本地演示）`, `${event.submitter.textContent}: success (local demo)`);
});

main.addEventListener("change", (event) => {
  if (!event.target.matches(".depth-layer input[type=file]")) return;
  const file = event.target.files[0];
  event.target.parentElement.querySelector(".demo-feedback").textContent = file
    ? t(`已选择：${file.name}`, `Selected: ${file.name}`)
    : "";
});

artworkDialog.addEventListener("click", (event) => {
  if (event.target === artworkDialog) artworkDialog.close();
});

main.addEventListener("click", (event) => {
  const artworkButton = event.target.closest('button[aria-controls="artwork-dialog"]');
  if (artworkButton) {
    const src = artworkButton.querySelector("img").src;
    if (artworkPreview.src !== src) {
      artworkPreview.classList.remove("image-loaded");
      artworkPreview.src = src;
    }
    artworkPreview.dataset.kind = route.collection.artwork.kind;
    artworkPreview.alt = route.collection.title;
    artworkDialog.showModal();
    return;
  }
  const button = event.target.closest("[data-demo-action]");
  if (!button) return;
  if (button.dataset.demoAction === "cleanup-motion") {
    const comparison = button.closest(".comparison");
    comparison.classList.remove("cleanup-motion-playing");
    comparison.getBoundingClientRect();
    comparison.classList.add("cleanup-motion-playing");
    return;
  }
  const widget = button.closest(".widget");
  const status = widget.querySelector(".demo-feedback");
  const confirmation = widget.querySelector(".demo-confirm");
  switch (button.dataset.demoAction) {
    case "tile":
      selectDemoOption(button);
      status.textContent = t(`已选中${button.dataset.label} · ${button.dataset.count} 个项目`, `Selected: ${button.dataset.label} · ${button.dataset.count} projects`);
      break;
    case "swatch":
      selectDemoOption(button);
      status.textContent = `${button.dataset.label} · ${button.dataset.color}`;
      break;
    case "export":
      status.textContent = t("在项目设置中选择「导出」，再选择所需文件格式。", "In project settings, select Export and choose a file format.");
      break;
    case "browse":
      status.textContent = t("素材预览：工作区模板、排版指南、组件清单。", "Preview: workspace templates, typography guide, and component list.");
      break;
    case "details":
      status.textContent = t("团队工作区 · 3 个项目 · 最近更新于 10 分钟前", "Team workspace · 3 projects · Updated 10 minutes ago");
      break;
    case "file":
      widget.querySelector("input[type=file]").click();
      break;
    case "ask-remove":
      confirmation.hidden = false;
      confirmation.querySelector("button").focus();
      break;
    case "cancel-remove":
      confirmation.hidden = true;
      widget.querySelector('[data-demo-action="ask-remove"]').focus();
      break;
    case "remove":
      widget.querySelectorAll("input, button").forEach((control) => {
        control.disabled = true;
      });
      if (confirmation) confirmation.hidden = true;
      status.textContent = t("已移除成员（本地演示）", "Member removed (local demo)");
      break;
  }
});
