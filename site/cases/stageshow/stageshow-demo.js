import { locale, t } from "../../app/locale.js";
import { previewHeight } from "./preview-size.js";

export function renderStageshowDemo(variant) {
  return `<div class="stageshow-preview" data-state="loading">
    <iframe class="stageshow-frame" data-src="./demos/stageshow-demo/?example=${encodeURIComponent(variant)}&amp;lang=${locale}"
      title="Stageshow · ${variant}" sandbox="allow-scripts allow-same-origin" inert></iframe>
    <div class="stageshow-placeholder">
      <div class="stageshow-skeleton" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <p class="stageshow-status" role="status">${t("正在加载演示…", "Loading demo…")}</p>
      <button class="demo-trigger" type="button" hidden>${t("重试", "Retry")}</button>
    </div>
  </div>`;
}

export function connectStageshowDemo(section, variant) {
  const preview = section.querySelector(".stageshow-preview");
  const frame = preview.querySelector("iframe");
  const placeholder = preview.querySelector(".stageshow-placeholder");
  const status = preview.querySelector(".stageshow-status");
  const retry = preview.querySelector("button");
  const casePage = section.closest("#case");
  let viewer;
  let timeout;

  function syncViewerFullscreen() {
    if (!frame.isConnected) {
      fullscreenObserver.disconnect();
      return;
    }
    frame.contentDocument?.documentElement.toggleAttribute("data-case-fullscreen", casePage.hasAttribute("data-expanded"));
  }

  const fullscreenObserver = new MutationObserver(syncViewerFullscreen);
  fullscreenObserver.observe(casePage, { attributeFilter: ["data-expanded"], childList: true });

  function sizeFrame() {
    if (!frame.isConnected) {
      observer.disconnect();
      fullscreenObserver.disconnect();
      return;
    }
    const width = preview.clientWidth;
    if (!width) return;
    const height = preview.dataset.state === "ready" && viewer
      ? Math.ceil(viewer.getBoundingClientRect().height)
      : previewHeight(variant, width);
    if (height && frame.height !== String(height)) frame.height = String(height);
  }

  const observer = new ResizeObserver(sizeFrame);
  observer.observe(preview);
  frame.addEventListener("load", () => {
    syncViewerFullscreen();
    if (viewer) observer.unobserve(viewer);
    viewer = frame.contentDocument?.body;
    if (viewer) observer.observe(viewer);
    sizeFrame();
  });

  function finish(state) {
    clearTimeout(timeout);
    window.removeEventListener("message", receive);
    if (!frame.isConnected) return;

    preview.dataset.state = state;
    sizeFrame();
    frame.inert = state !== "ready";
    retry.hidden = state !== "error";
    placeholder.inert = state === "ready";
    if (state === "error") status.textContent = t("演示加载失败，请重试。", "The demo could not load. Try again.");
  }

  function receive(event) {
    if (event.origin !== location.origin || event.source !== frame.contentWindow ||
        event.data?.type !== "ui-lab:stageshow-preview") return;
    finish(event.data.ready ? "ready" : "error");
  }

  function load() {
    preview.dataset.state = "loading";
    status.textContent = t("正在加载演示…", "Loading demo…");
    retry.hidden = true;
    window.addEventListener("message", receive);
    timeout = setTimeout(() => finish("error"), 20000);
    sizeFrame();
    frame.src = frame.dataset.src;
  }

  retry.addEventListener("click", load);
  load();
}
