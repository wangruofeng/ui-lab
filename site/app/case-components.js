import { english, t } from "./locale.js";
import { collectionCases, libraryHref } from "./library.js";
import { tagLabels } from "./case-tags.js";
import { renderScene } from "./scenes.js";

export function caseHeaderActions(collection, active) {
  return `<div class="case-header-actions">
          <button type="button" id="favorite-case" class="case-header-action" data-path="${libraryHref(collection, active, "zh-CN")}" aria-label="${t("收藏案例", "Save case")}">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v12l-4-3-4 3z"/></svg>
          </button>
          <button type="button" id="share-case" class="case-header-action" aria-labelledby="case-share-label" title="${t("分享", "Share")}">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 10V2m-3 3 3-3 3 3M4 7H3v7h10V7h-1"/>
            </svg>
            <svg class="share-confirmation" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>
            <span id="case-share-label" aria-live="polite">${t("分享", "Share")}</span>
          </button>
          ${active.reference ? `<a class="case-header-action" href="${active.reference}" aria-label="${t("来源", "Source")}" title="${t("来源", "Source")}">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M9 2h5v5m0-5L7 9m-1-6H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3"/>
            </svg>
          </a>` : ""}
        </div>`;
}

export function caseTags(active) {
  return `<div class="case-tags" role="group" aria-label="${t("标签", "Tags")}">
        ${active.tags.map(tag => `<button type="button" data-case-tag="${tag}" aria-haspopup="dialog" aria-controls="search-dialog">#${t(...tagLabels[tag])}</button>`).join("")}
      </div>`;
}

export function caseHeader(collection, active, trail) {
  return `<header class="case-header">
      <div class="page-context">
        ${trail}
        ${caseHeaderActions(collection, active)}
      </div>
      ${shareFallback()}
      <h1 id="case-title" tabindex="-1">${active.title}</h1>
      <p class="intro">${active.tip}</p>
      ${caseTags(active)}
    </header>`;
}

export function caseViewBar() {
  return `<div class="case-view-bar">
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
      </div>`;
}

export function comparisonTimeline(prefix = "") {
  return `<playback-timeline input-id="${prefix}progress"
    label="${t("播放进度", "Playback progress")}" controls="${prefix}stage"></playback-timeline>`;
}

export function promptPanel(fullscreenIntro) {
  return `<div class="case-prompt-panel" id="case-prompt-panel" role="tabpanel" aria-labelledby="case-prompt-tab" tabindex="0" hidden>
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
      </div>`;
}

export function caseNotes(active) {
  return `${active.outline.length ? `<section class="notes"><h2>${t("设计要点", "Design notes")}</h2><ul>${active.outline.map((note) => `<li>${note}</li>`).join("")}</ul></section>` : ""}
    ${active.referenceLabel ? `<p class="case-reference">${t("书中出处", "Book reference")} · ${active.referenceLabel}</p>` : ""}`;
}

export function caseNavigation(collection, previous, next) {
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
  return `<nav class="case-nav" aria-label="${t("相邻案例", "Adjacent cases")}">${link(previous, t("上一案例", "Previous case"), "ArrowLeft")}${link(next, t("下一案例", "Next case"), "ArrowRight")}</nav>
    <div class="case-nav-status" role="status"></div>`;
}

export function comparisonDemo(active, motionExample, fullscreenIntro) {
  return `<section class="comparison" aria-label="${t("界面前后对比", "Interface comparison")}">
      <div class="comparison-bar">${fullscreenIntro}<div class="case-comparison-intro"><h2>${active.scene}</h2><p>${motionExample ? t("在两侧做同一操作，比较反馈。", "Try the same action on both sides to compare feedback.") : active.kind === "print" ? t("编辑标题、切换辅助线或播放版式变化。", "Edit the headline, toggle guides, or play the layout transition.") : t("在左侧播放改动过程。", "Play the transition in the left panel.")}</p></div>
      ${
        active.hasMotionReplay && !motionExample
          ? `<div class="comparison-actions"><button type="button" data-demo-action="cleanup-motion">${t("同时重播动效", "Replay both animations")}</button></div>`
          : ""
      }</div>
      <div class="pair">
        <section class="panel"><h3 id="before-label">${t("调整前", "Before")}</h3><div class="stage" id="stage">
          <div id="before-view">${renderScene(active, false)}</div>
          ${motionExample ? "" : `<div id="transition-view" inert>${renderScene(active, true)}</div>`}
        </div></section>
        <section class="panel"><h3>${t("调整后", "After")}</h3><div class="stage">${renderScene(active, true)}</div></section>
      </div>
      ${motionExample ? "" : `<div class="comparison-playback">
        <button type="button" class="demo-trigger" id="play">${t("播放", "Play")}</button>
        ${comparisonTimeline()}
      </div>`}
    </section>`;
}

export function caseDetail(collection, active, interactiveDemo, trail) {
  const referenceOnly = active.kind === "official-reference";
  const motionExample = active.kind === "motion-primitives";
  const fullscreenIntro = `<div class="case-fullscreen-intro">
    <h2>${active.title}</h2><p>${active.tip}</p>
  </div>`;
  const cases = collectionCases(collection);
  const index = cases.findIndex((item) => item.id === active.id);
  const previous = cases[index - 1];
  const next = cases[index + 1];
  return `
    ${caseHeader(collection, active, trail)}
    ${referenceOnly ? "" : `
    <section class="case-workspace" aria-label="${t("案例内容", "Case content")}">
      ${caseViewBar()}
      <div class="case-demo-panel" id="case-demo-panel" role="tabpanel" aria-labelledby="case-demo-tab" tabindex="0">
    ${
      interactiveDemo
        ? `<div class="case-demo-heading">${fullscreenIntro}</div>
      <div class="interactive-demo">${interactiveDemo.render(active.variant, active)}</div>`
        : active.playbookDemo
        ? `<section class="comparison playbook-comparison" aria-label="${active.title}">
      <div class="case-demo-heading">${fullscreenIntro}</div>
      <iframe class="playbook-frame" src="./demos/playbook-demo/?case=${active.id}${english ? "&amp;lang=en" : ""}" title="${active.title} · ${t("交互演示", "Interactive demo")}" sandbox="allow-scripts allow-same-origin"></iframe>
      </section>`
        : comparisonDemo(active, motionExample, fullscreenIntro)
    }
      </div>
      ${promptPanel(fullscreenIntro)}
    </section>`}
    ${caseNotes(active)}
    ${caseNavigation(collection, previous, next)}`;
}

export function breadcrumbs(collection, item, pageTitle) {
  const separator = `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4.5 7.5 7.5L9 19.5"/></svg>`;
  const parts = [`<a href="${libraryHref()}">${t("案例库", "Library")}</a>`];
  if (item) parts.push(`<a href="${libraryHref(collection)}">${collection.title}</a>`);
  parts.push(`<span>${pageTitle ?? item?.category ?? collection.title}</span>`);
  return `<nav class="breadcrumbs" aria-label="${t("面包屑导航", "Breadcrumbs")}">${parts.join(separator)}</nav>`;
}

export function shareFallback() {
  return `<label class="case-share-manual" hidden>${t("手动复制链接", "Copy link manually")}
        <input type="url" readonly>
      </label>`;
}

export function connectCaseShare(main, url, title) {
  const button = main.querySelector("#share-case");
  const label = button.querySelector("#case-share-label");
  const shareLabel = label.textContent;
  const manual = main.querySelector(".case-share-manual");
  const mobileShare = matchMedia("(max-width: 760px), (pointer: coarse)");
  let feedbackTimer;
  button.addEventListener("click", async () => {
    clearTimeout(feedbackTimer);
    button.classList.remove("copied");
    label.textContent = shareLabel;
    manual.hidden = true;
    if (mobileShare.matches && typeof navigator.share === "function") {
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
      button.classList.add("copied");
      label.textContent = t("已复制", "Copied");
      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        button.classList.remove("copied");
        label.textContent = shareLabel;
      }, 2000);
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
