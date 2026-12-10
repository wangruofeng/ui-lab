import { tagLabels } from "./case-tags.js";
import {dndStoryDemo} from "../cases/dnd-kit/story-demo.js";
import { caseCount, english, t } from "./locale.js";
import { localizeShell, updateLocaleLinks } from "./locale-shell.js";
import { renderArtwork, renderLibraryHome } from "./library-home.js";
import { showGitHubStars } from "./github-stars.js";
import { renderCaseUsage, renderPricingDetails } from "./project-pricing.js";
import { connectSlidingTabs } from "./sliding-tabs.js";
import { prepareMotionExamples } from "../cases/motion-primitives/motion-primitives-examples.js";
import { installMotionPrimitives } from "../cases/motion-primitives/motion-primitives.js";
import { openSearch, updateNavigation } from "./navigation.js";
import { buildPrompt, renderPromptSource } from "./prompts.js";
import {
  collectionCases,
  libraryHref,
  libraryUrl,
  resolveRoute,
  collections,
} from "./library.js";
import { renderScene } from "./scenes.js";
import { connectLoadingDemo, renderLoadingDemo } from "../cases/loading-dev/loading-demo.js";
import { connectTransitionsDemo, renderTransitionsDemo } from "../cases/transitions-dev/transitions-demo.js";
import { connectShadcnDemo, renderShadcnDemo } from "../cases/shadcn-ui/shadcn-demo.js";
import { connectBreakUiDemo, renderBreakUiDemo } from "../cases/break-ui/break-ui-demo.js";
import { connectInterfaceDetails, renderInterfaceDetails } from "../cases/interface-details/interface-details-demo.js";
import { connectStageshowDemo, renderStageshowDemo } from "../cases/stageshow/stageshow-demo.js";

import { phosphorDemo } from "../cases/phosphor-icons/demo.js";
import { lucideDemo } from "../cases/lucide/demo.js";

import { animeDemo } from "../cases/animejs/demo.js";
import { aceternityDemo } from "../cases/aceternity-ui/official-preview.js";
import { memberPopoverDemo } from "../cases/ui-skills/member-popover.js";
import { gsapDemo } from "../cases/gsap/demo.js";

const interactiveDemos = {
  motion: {
    render(variant, item) {
      return `<iframe class="sc-official-frame" height="440" title="Motion · ${item.title}" src="./demos/motion/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  "anchor-popovers-to-triggers": memberPopoverDemo,
  "aceternity-ui": aceternityDemo,
  animejs: animeDemo,
  gsap: gsapDemo,
  lucide: lucideDemo,
  "phosphor-icons": phosphorDemo,
  "kubai-icons": {
    render(name, item) {
      return `<iframe class="embedded-case-frame kubai-preview-frame" title="${item.title} · Kubai Icons" src="./cases/kubai-icons/preview.html?icon=${name}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  recharts: {
    render(variant) {
      const height = { SynchronizedLineChart: 540, SunburstChartThemeColors: 480, XAxisAutoHeightExample: 600 }[variant] ?? 440;
      return `<iframe class="sc-official-frame" height="${height}" title="Recharts · ${variant}" src="./demos/recharts/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  "embedded-case": {
    render(source) {
      let sandbox = "allow-scripts allow-same-origin";
      if (["three-js/surface-sculpt", "bencho/audio-trim"].includes(source)) sandbox += " allow-downloads";
      if (["liquid-glass/input", "liquid-glass/dialog"].includes(source)) sandbox += " allow-forms";
      if (source.startsWith("3dicons/") || source === "liquid-glass/button") sandbox += " allow-popups allow-popups-to-escape-sandbox";
      return `<iframe class="embedded-case-frame" aria-busy="true" data-case="${source}" title="${t("交互演示", "Interactive demo")}" data-src="./cases/${source}/demo.html${english ? "?lang=en" : ""}" sandbox="${sandbox}"${source === "mapcn/store-locator" ? " allowfullscreen" : ""}${source === "beautiful-ui/code-block" ? ' allow="clipboard-write"' : ""}></iframe>`;
    },
    connect(section) {
      const frame = section.querySelector("iframe");
      frame.addEventListener("load", () => {
        frame.removeAttribute("aria-busy");
        const body = frame.contentDocument?.body;
        if (!body) return;
        body.classList.add("embedded-case-body");
        const observer = new ResizeObserver(() => {
          const height = Math.ceil(body.getBoundingClientRect().height);
          if (height > 0) frame.height = String(height);
        });
        observer.observe(body);
        frame.contentWindow.addEventListener("pagehide", () => observer.disconnect(), { once: true });
      }, { once: true });
      frame.src = frame.dataset.src;
    },
  },
  "dnd-kit-story": dndStoryDemo,
  "dnd-kit": {
    render(variant) {
      return `<iframe class="sc-official-frame" height="420" title="dnd kit · ${variant}" src="./demos/dnd-kit/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  radix: {
    render(variant) {
      return `<iframe class="sc-official-frame" height="420" title="Radix Primitives · ${variant}" src="./demos/radix-primitives/${variant}.html" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>`;
    },
  },
  stageshow: { render: renderStageshowDemo, connect: connectStageshowDemo },
  "interface-details": { render: renderInterfaceDetails, connect: connectInterfaceDetails },
  "break-ui": { render: renderBreakUiDemo, connect: connectBreakUiDemo },
  loading: { render: renderLoadingDemo, connect: connectLoadingDemo },
  transitions: { render: renderTransitionsDemo, connect: connectTransitionsDemo },
  shadcn: { render: renderShadcnDemo, connect: connectShadcnDemo },
};

localizeShell();

const catalog = document.querySelector("#catalog");
const main = document.querySelector("#case");
const artworkDialog = document.querySelector("#artwork-dialog");
const artworkPreview = artworkDialog.querySelector("img");
installMotionPrimitives(main);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const shell = document.querySelector(".shell");
let route = {};
let frame = 0;

function renderCatalog() {
  const { collection, item } = route;
  if (!collection) return;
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

function readFavorites() {
  const entries = new Map();
  try {
    const saved = JSON.parse(localStorage.getItem(favoritesKey));
    if (!Array.isArray(saved)) return entries;
    for (const entry of saved) {
      // Earlier versions stored only the case path.
      const path = typeof entry === "string" ? entry : entry?.path;
      if (typeof path !== "string" || entries.has(path)) continue;
      const date = entry.savedAt;
      const savedAt = Number.isFinite(date) && Number.isFinite(new Date(date).getTime()) ? date : null;
      entries.set(path, { path, savedAt });
    }
  } catch {
    // Storage can be unavailable in restricted browsing contexts.
  }
  return entries;
}

function persistFavorites(entries) {
  try {
    localStorage.setItem(favoritesKey, JSON.stringify(entries));
  } catch {
    window.alert(t("浏览器未能保存收藏，请检查本地存储设置。", "Could not save favorites. Check your browser storage settings."));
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
    button.querySelector("span").textContent = selected ? t("已收藏", "Saved") : t("收藏", "Save");
  }
  const list = main.querySelector("#favorite-list");
  if (!list) return;
  const formatter = new Intl.DateTimeFormat(english ? "en" : "zh-CN", {
    year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
  const rows = [];
  for (const { path, savedAt } of saved.values()) {
    const { collection, item } = resolveRoute(path);
    if (!item) continue;
    const time = savedAt === null ? t("未记录", "Unknown") :
      `<time datetime="${new Date(savedAt).toISOString()}">${formatter.format(savedAt)}</time>`;
    const removeLabel = t("取消收藏", "Remove favorite");
    const titleId = `favorite-title-${rows.length}`;
    rows.push(`<tr><td><a id="${titleId}" href="${libraryHref(collection, item)}">${item.title}</a>
      <small>${collection.title}</small></td><td>${time}</td><td>
        <button type="button" class="case-header-action remove-favorite" data-path="${libraryHref(collection, item, "zh-CN")}"
          title="${removeLabel}" aria-label="${removeLabel}" aria-describedby="${titleId}">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v12l-4-3-4 3z"/></svg>
        </button></td></tr>`);
  }
  list.innerHTML = rows.length ? `<table><thead><tr>
    <th scope="col">${t("案例", "Case")}</th><th scope="col">${t("收藏时间", "Date saved")}</th><th scope="col" aria-label="${t("操作", "Actions")}"></th>
    </tr></thead><tbody>${rows.join("")}</tbody></table>` : `<p>${t("暂无收藏。", "No favorites yet.")}</p>`;
}

window.addEventListener("storage", event => {
  if (event.key === favoritesKey || event.key === null) updateFavorites();
});

function renderCase(collection, active) {
  const referenceOnly = active.kind === "official-reference";
  const motionExample = active.kind === "motion-primitives";
  const interactiveDemo = interactiveDemos[active.demo];
  const fullscreenIntro = `<div class="case-fullscreen-intro">
    <h2>${active.title}</h2><p>${active.tip}</p>
  </div>`;
  const cases = collectionCases(collection);
  const index = cases.findIndex((item) => item.id === active.id);
  const previous = cases[index - 1];
  const next = cases[index + 1];
  document.title = `${active.title} · ${collection.title} · ${t("设计案例库", "Design Case Library")}`;
  const link = (item, label, shortcut) =>
    item
      ? `<a href="${libraryHref(collection, item)}" aria-keyshortcuts="${shortcut}" aria-labelledby="case-nav-${shortcut}-label case-nav-${shortcut}-title">
          <span id="case-nav-${shortcut}-label" hidden>${label}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13 8H3m4-4L3 8l4 4" />
          </svg>
          <span class="case-nav-title" id="case-nav-${shortcut}-title">${item.title}</span>
        </a>`
      : "";
  main.innerHTML = `
    <header class="case-header">
      <div class="page-context">
        ${breadcrumbs(collection, active)}
        <div class="case-header-actions">
          <button type="button" id="favorite-case" class="case-header-action" data-path="${libraryHref(collection, active, "zh-CN")}" aria-label="${t("收藏案例", "Save case")}">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v12l-4-3-4 3z"/></svg>
            <span></span>
          </button>
          <button type="button" id="share-case" class="case-header-action" aria-labelledby="case-share-label">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 10V2m-3 3 3-3 3 3M4 7H3v7h10V7h-1"/>
            </svg>
            <span id="case-share-label" aria-live="polite">${t("分享", "Share")}</span>
          </button>
          ${active.reference ? `<a class="case-header-action" href="${active.reference}">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M9 2h5v5m0-5L7 9m-1-6H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3"/>
            </svg>
            ${t("来源", "Source")}
          </a>` : ""}
        </div>
      </div>
      <label class="case-share-manual" hidden>${t("手动复制链接", "Copy link manually")}
        <input type="url" readonly>
      </label>
      <h1 id="case-title" tabindex="-1">${active.title}</h1>
      <p class="intro">${active.tip}</p>
      <dl class="case-tags">
        <dt>${t("标签", "Tags")}</dt>
        ${active.tags.map(tag => `<dd><button type="button" data-case-tag="${tag}" aria-haspopup="dialog" aria-controls="search-dialog">${t(...tagLabels[tag])}</button></dd>`).join("")}
      </dl>
    </header>
    ${referenceOnly ? "" : `
    <section class="case-workspace" aria-label="${t("案例内容", "Case content")}">
      <div class="case-view-bar">
        <div class="case-view-tabs sliding-tabs" role="tablist" aria-label="${t("案例视图", "Case views")}">
          <span class="sliding-tabs-indicator" aria-hidden="true"></span>
          <button type="button" id="case-demo-tab" role="tab" aria-selected="true" aria-controls="case-demo-panel">${t("演示", "Demo")}</button>
          <button type="button" id="case-prompt-tab" role="tab" aria-selected="false" aria-controls="case-prompt-panel" tabindex="-1">${t("提示词", "Prompt")}</button>
        </div>
        <div class="case-view-actions">
          <div class="demo-actions" hidden></div>
          <button type="button" class="case-fullscreen demo-trigger">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path class="expand-icon" d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4"/>
              <path class="collapse-icon" d="M6 2v4H2m12 0h-4V2m0 12v-4h4M2 10h4v4"/>
            </svg>
            <span>${t("全屏", "Fullscreen")}</span>
          </button>
        </div>
      </div>
      <div class="case-demo-panel" id="case-demo-panel" role="tabpanel" aria-labelledby="case-demo-tab" tabindex="0">
    ${
      interactiveDemo
        ? `<div class="case-demo-heading">${fullscreenIntro}</div>
      <div class="interactive-demo">${interactiveDemo.render(active.variant, active)}</div>`
        : active.playbookDemo
        ? `<section class="comparison playbook-comparison" aria-labelledby="playbook-demo-title">
      <div class="comparison-bar">${fullscreenIntro}<div class="case-comparison-intro"><h2 id="playbook-demo-title">${t("前后对照", "Before and after")}</h2><p>${t("用右上角的控件切换前后状态。", "Use the controls in the top right to switch states.")}</p></div></div>
      <iframe class="playbook-frame" src="./demos/playbook-demo/?case=${active.id}${english ? "&amp;lang=en" : ""}" title="${active.title} · ${t("交互演示", "Interactive demo")}" sandbox="allow-scripts allow-same-origin"></iframe>
      </section>`
        : `<section class="comparison" aria-label="${t("界面前后对比", "Interface comparison")}">
      <div class="comparison-bar">${fullscreenIntro}<div class="case-comparison-intro"><h2>${active.scene}</h2><p>${motionExample ? t("在两侧做同一操作，比较反馈。", "Try the same action on both sides to compare feedback.") : active.kind === "print" ? t("编辑标题、切换辅助线或播放版式变化。", "Edit the headline, toggle guides, or play the layout transition.") : t("在左侧播放改动过程。", "Play the transition in the left panel.")}</p></div>
      ${
        motionExample
          ? ""
          : `<div class="comparison-actions">
        ${active.hasMotionReplay ? `<button type="button" data-demo-action="cleanup-motion">${t("同时重播动效", "Replay both animations")}</button>` : ""}
        <button type="button" id="play">${t("播放", "Play")}</button>
      </div>`
      }</div>
      <div class="pair">
        <section class="panel"><h3 id="before-label">${t("调整前", "Before")}</h3><div class="stage" id="stage">
          <div id="before-view">${renderScene(active, false)}</div>
          ${motionExample ? "" : `<div id="transition-view" inert>${renderScene(active, true)}</div>`}
        </div></section>
        ${motionExample ? "" : `<div class="timeline">
          <label for="progress">${t("播放进度", "Playback progress")}</label>
          <input id="progress" type="range" min="0" max="100" value="0" aria-valuetext="0%" aria-controls="stage">
          <output id="percent" for="progress" aria-hidden="true">0%</output>
        </div>`}
        <section class="panel"><h3>${t("调整后", "After")}</h3><div class="stage">${renderScene(active, true)}</div></section>
      </div>
    </section>`
    }
      </div>
      <div class="case-prompt-panel" id="case-prompt-panel" role="tabpanel" aria-labelledby="case-prompt-tab" tabindex="0" hidden>
        ${fullscreenIntro}
        <div class="case-prompt-field">
          <div class="case-prompt-actions">
            <button type="button" id="copy-prompt" class="case-prompt-copy" aria-label="${t("复制提示词", "Copy prompt")}">
              <svg class="copy-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <svg class="copied-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="m4 12 5 5L20 6" />
              </svg>
            </button>
          </div>
          <pre id="case-prompt" aria-labelledby="case-prompt-tab" tabindex="0"></pre>
        </div>
        <p id="copy-status" role="status"></p>
      </div>
    </section>`}
    ${active.outline.length ? `<section class="notes"><h2>${t("设计要点", "Design notes")}</h2><ul>${active.outline.map((note) => `<li>${note}</li>`).join("")}</ul></section>` : ""}
    ${active.referenceLabel ? `<p class="case-reference">${t("书中出处", "Book reference")} · ${active.referenceLabel}</p>` : ""}
    <nav class="case-nav" aria-label="${t("相邻案例", "Adjacent cases")}">${link(previous, t("上一案例", "Previous case"), "ArrowLeft")}${link(next, t("下一案例", "Next case"), "ArrowRight")}</nav>
    <div class="case-nav-status" role="status"></div>`;
  updateFavorites();
  main.querySelector("#favorite-case").addEventListener("click", ({ currentTarget }) => {
    const saved = readFavorites();
    const path = currentTarget.dataset.path;
    const next = saved.delete(path) ? [...saved.values()] : [{ path, savedAt: Date.now() }, ...saved.values()];
    persistFavorites(next);
  });
  for (const button of main.querySelectorAll("[data-case-tag]")) {
    button.addEventListener("click", () => openSearch(button.dataset.caseTag));
  }
  connectCaseShare(libraryUrl(collection, active), active.title);
  if (referenceOnly) {
    renderCatalog();
    return;
  }
  if (interactiveDemo) {
    const section = main.querySelector(".interactive-demo");
    interactiveDemo.connect?.(section, active.variant);
    const buttons = section.querySelectorAll("[data-demo-toolbar]");
    main.querySelector(".demo-actions").append(...buttons);
  } else if (!active.playbookDemo && !motionExample) {
    connectPlayer();
  }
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

function connectCaseShare(url, title) {
  const button = main.querySelector("#share-case");
  const label = button.querySelector("#case-share-label");
  const shareLabel = label.textContent;
  const manual = main.querySelector(".case-share-manual");
  let feedbackTimer;
  button.addEventListener("click", async () => {
    clearTimeout(feedbackTimer);
    label.textContent = shareLabel;
    manual.hidden = true;
    if (navigator.share && matchMedia("(pointer: coarse) and (hover: none)").matches) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error.name === "AbortError" || !button.isConnected) return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      if (!button.isConnected) return;
      label.textContent = t("已复制", "Copied");
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => { label.textContent = shareLabel; }, 2000);
    } catch {
      if (!button.isConnected) return;
      const input = manual.querySelector("input");
      input.value = url;
      manual.hidden = false;
      input.focus();
      input.select();
    }
  });
}

// Move the existing toolbar so controls retain their values and event handlers.
function connectDemoActions() {
  const heading = main.querySelector(".case-demo-heading");
  if (!heading) return;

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

// The route renderer replaces the workspace on each case change. Keep its parent
// in the top layer so browsing cases does not require another fullscreen request.
const canUsePopover = typeof main.showPopover === "function";
let fullscreenScrollTop;
let positionDemoActions;

function syncCaseFullscreen() {
  const popoverOpen = canUsePopover && main.matches(":popover-open");
  const expanded = main.matches(":fullscreen") || popoverOpen;
  if (!popoverOpen) main.removeAttribute("popover");
  main.toggleAttribute("data-expanded", expanded);
  positionDemoActions?.(expanded);
  const button = main.querySelector(".case-fullscreen");
  if (button) {
    button.hidden = !document.fullscreenEnabled && !canUsePopover;
    button.querySelector("span").textContent = expanded ? t("退出全屏", "Exit fullscreen") : t("全屏", "Fullscreen");
  }
  if (!expanded && fullscreenScrollTop !== undefined) {
    button?.focus({ preventScroll: true });
    window.scrollTo({ top: fullscreenScrollTop, behavior: "instant" });
    fullscreenScrollTop = undefined;
  }
}

main.addEventListener("fullscreenchange", syncCaseFullscreen);
main.addEventListener("toggle", event => {
  if (event.target === main) syncCaseFullscreen();
});
main.addEventListener("click", async event => {
  const button = event.target.closest(".case-fullscreen");
  if (!button) return;
  if (main.hasAttribute("popover")) {
    main.hidePopover();
  } else if (document.fullscreenElement === main) {
    await document.exitFullscreen();
  } else {
    fullscreenScrollTop = window.scrollY;
    try {
      await main.requestFullscreen();
    } catch {
      if (!button.isConnected || !canUsePopover) return;
      main.setAttribute("popover", "auto");
      main.showPopover();
    }
    button.focus({ preventScroll: true });
  }
  syncCaseFullscreen();
});

function connectPlayer() {
  const play = document.querySelector("#play");
  const progress = document.querySelector("#progress");
  const percent = document.querySelector("#percent");
  const transition = document.querySelector("#transition-view");
  const label = document.querySelector("#before-label");
  const before = document.querySelector("#before-view");
  const cropPreview = before.querySelector(".route-crop");
  const animatedSelectors =
    ".widget, .mock-title, .field, .mock-actions, .metric-meta, .metric-value, .metric-hint, .article-widget h2, .article-widget h3, .article-widget p, .mock-tile, .swatches span, .status-row, .depth-layer, .picture-frame img, .picture-text, .ledger-row, .print-headline, .card-contact, .flyer-event, .flyer-registration, .postcard-caption, .resume-entry, .study-unit, .study-rows li, .hacker-shapes i";
  const targets = [...transition.querySelectorAll(animatedSelectors)];
  function measureChanges() {
    return animatedSelectors
      .split(", ")
      .flatMap((selector) => {
        const first = [...before.querySelectorAll(selector)];
        const last = [...transition.querySelectorAll(selector)];
        if (first.length !== last.length) return [];
        return last
          .map((element, index) => {
            if (first[index].textContent !== element.textContent) return null;
            const from = first[index].getBoundingClientRect();
            const to = element.getBoundingClientRect();
            return { element, x: from.left - to.left, y: from.top - to.top };
          })
          .filter(Boolean);
      })
      .filter(
        ({ element, x, y }) =>
          Math.abs(x) + Math.abs(y) > 2 && !element.matches(".widget"),
      );
  }
  let moves = measureChanges();
  let measuredWidth = transition.clientWidth;
  let layoutChanged = false;
  transition.closest(".comparison").addEventListener("input", (event) => {
    if (event.target.closest(".print-demo, .hacker-demo")) layoutChanged = true;
  });
  const duration = 1350;
  let position = 0;
  let playing = false;
  let startTime;
  function seek(value) {
    position = value;
    const rounded = Math.round(value * 100);
    progress.value = rounded;
    percent.value = rounded + "%";
    progress.setAttribute("aria-valuetext", percent.value);
    // The crop can be scrubbed directly without crossfading two copies of the photo.
    if (cropPreview) cropPreview.style.setProperty("--crop-progress", value);
    const blend = cropPreview ? Number(value === 1) : value;
    transition.style.opacity = blend;
    if (layoutChanged || measuredWidth !== transition.clientWidth) {
      for (const element of targets) element.style.translate = "";
      moves = measureChanges();
      measuredWidth = transition.clientWidth;
      layoutChanged = false;
    }
    const remaining = reducedMotion.matches ? 0 : (1 - value) ** 2;
    for (const { element, x, y } of moves) {
      element.style.translate = remaining
        ? `${x * remaining}px ${y * remaining}px`
        : "";
    }
    transition.inert = value < 1;
    before.style.opacity = 1 - blend;
    before.inert = value > 0;
    label.lastChild.textContent =
      value === 0 ? t("调整前", "Before") : value === 1 ? t("已显示调整后", "After") : t("变化预览", "Preview");
  }
  function update() {
    play.textContent = playing
      ? t("暂停", "Pause")
      : position === 1
        ? t("重播", "Replay")
        : position > 0
          ? t("继续", "Resume")
          : t("播放", "Play");
  }
  function advance(now) {
    startTime ??= now - position * duration;
    seek(Math.min((now - startTime) / duration, 1));
    if (position < 1) frame = requestAnimationFrame(advance);
    else {
      playing = false;
      update();
    }
  }
  play.addEventListener("click", () => {
    if (playing) {
      cancelAnimationFrame(frame);
      playing = false;
    } else if (reducedMotion.matches) {
      seek(position === 1 ? 0 : 1);
    } else {
      if (position === 1) seek(0);
      startTime = undefined;
      playing = true;
      frame = requestAnimationFrame(advance);
    }
    update();
  });
  function pauseForSeek() {
    if (!playing) return;
    cancelAnimationFrame(frame);
    playing = false;
    update();
  }
  progress.addEventListener("pointerdown", event => {
    if (event.button === 0) pauseForSeek();
  });
  progress.addEventListener("input", () => {
    pauseForSeek();
    seek(Number(progress.value) / 100);
    update();
  });
}

function breadcrumbs(collection, item, pageTitle) {
  const separator = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4.5 7.5 7.5L9 19.5"/></svg>`;
  const parts = [`<a href="${libraryHref()}">${t("案例库", "Library")}</a>`];
  if (item) parts.push(`<a href="${libraryHref(collection)}">${collection.title}</a>`);
  parts.push(`<span>${pageTitle ?? item?.category ?? collection.title}</span>`);
  return `<nav class="breadcrumbs" aria-label="${t("面包屑导航", "Breadcrumbs")}">${parts.join(separator)}</nav>`;
}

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
}

function renderFavorites() {
  const title = t("收藏", "Favorites");
  document.title = `${title} · UI Lab`;
  main.innerHTML = `${breadcrumbs(null, null, title)}
    <h1 id="case-title" tabindex="-1">${title}</h1>
    <div id="favorite-list"></div>`;
  const list = main.querySelector("#favorite-list");
  list.addEventListener("click", event => {
    const button = event.target.closest(".remove-favorite");
    if (!button) return;
    const index = button.closest("tr").sectionRowIndex;
    const saved = readFavorites();
    saved.delete(button.dataset.path);
    if (!persistFavorites([...saved.values()])) return;
    const buttons = list.querySelectorAll(".remove-favorite");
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
  cancelAnimationFrame(frame);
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
function handleCaseArrows(event) {
  if (!route.item || event.defaultPrevented || event.repeat || event.isComposing ||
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

  const adjacentCase = main.querySelector(`.case-nav a[aria-keyshortcuts="${direction}"]`);
  event.preventDefault();
  if (adjacentCase) {
    adjacentCase.click();
    return;
  }
  const status = main.querySelector(".case-nav-status");
  status.textContent = direction === "ArrowLeft"
    ? t("已经是第一个案例了", "This is the first case.")
    : t("已经是最后一个案例了", "This is the last case.");
  clearTimeout(caseNavStatusTimer);
  caseNavStatusTimer = setTimeout(() => { status.textContent = ""; }, 2200);
}
document.addEventListener("keydown", handleCaseArrows);

// Key events stay inside their browsing context, including nested demo frames.
function connectDemoFrame(frame) {
  const doc = frame.contentDocument;
  if (!doc) return;
  doc.addEventListener("load", onDemoFrameLoad, true);
  doc.addEventListener("keydown", handleFrameKey);
  doc.querySelectorAll("iframe").forEach(connectDemoFrame);
}
function onDemoFrameLoad({ target }) {
  if (target.tagName === "IFRAME") connectDemoFrame(target);
}
function handleFrameKey(event) {
  if (!main.hasAttribute("data-expanded") || event.defaultPrevented ||
      event.currentTarget.querySelector("dialog[open]") ||
      (canUsePopover && event.currentTarget.querySelector(":popover-open"))) return;
  if (event.key === "Escape" && main.hasAttribute("popover")) {
    event.preventDefault();
    main.hidePopover();
    syncCaseFullscreen();
  } else {
    handleCaseArrows(event);
  }
}
main.addEventListener("load", onDemoFrameLoad, true);

function navigateToRoute() {
  const wasExpanded = main.hasAttribute("data-expanded");
  const showPrompt = wasExpanded && main.querySelector("#case-prompt-tab")?.ariaSelected === "true";
  renderRoute();
  if (wasExpanded) {
    const button = main.querySelector(".case-fullscreen");
    if (button) {
      if (showPrompt) main.querySelector("#case-prompt-tab").click();
      button.focus({ preventScroll: true });
      return;
    }
    if (document.fullscreenElement === main) document.exitFullscreen();
    if (main.hasAttribute("popover")) main.hidePopover();
    fullscreenScrollTop = undefined;
  }
  document.querySelector("#case-title").focus({ preventScroll: true });
  window.scrollTo(0, 0);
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
  navigateToRoute();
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
