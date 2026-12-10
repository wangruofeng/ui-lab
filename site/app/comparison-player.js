import { connectPlaybackTimeline } from "./playback-timeline.js";
import { t } from "./locale.js";

export function connectPlayer(root) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame;
  const play = root.querySelector("#play");
  const progress = root.querySelector("#progress");
  const syncProgress = connectPlaybackTimeline(progress);
  syncProgress(progress.valueAsNumber);
  const transition = root.querySelector("#transition-view");
  const label = root.querySelector("#before-label");
  const before = root.querySelector("#before-view");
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
    syncProgress(rounded);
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
  return () => cancelAnimationFrame(frame);
}
