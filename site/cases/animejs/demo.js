import { english, t } from "../../app/locale.js";

const framePermissions = { "todo-list": " allow-forms", "periodic-table": " allow-popups" };
const replayableExamples = new Set(["breathing-sphere", "tile-weave", "ripple-tunnel", "irregular-playback-typewriter", "animejs-v4-logo-animation", "canvas-2d", "scramble-tl", "timeline-50k-stars"]);
const frameHeights = {
  accordion: 580,
  planets: 540,
  "periodic-table": 620,
  onscroll: 500,
  "onscroll-responsive-scope": 500,
  "hover-effects": 680,
  "grid-columns": 580,
  "clock-playback-controls": 480,
  "advanced-grid-staggering": 500,
  "onscroll-sticky": 500,
};

export const animeDemo = {
  render(variant, item) {
    const height = frameHeights[variant] ?? 380;
    const src = `./demos/animejs/${variant}/index.html?lang=${english ? "en" : "zh-CN"}`;
    const manualStart = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const replayable = replayableExamples.has(variant);
    const label = manualStart ? t("打开交互演示", "Open interactive demo") : t("重播", "Replay");
    const trigger = manualStart || replayable
      ? `<button type="button" class="demo-trigger" data-demo-toolbar>${label}</button>` : "";
    return `${trigger}<iframe class="sc-official-frame" height="${height}"
      title="Anime.js · ${item.title}" ${manualStart ? `hidden data-src="${src}"` : `src="${src}"`}
      sandbox="allow-scripts allow-same-origin${framePermissions[variant] ?? ""}"></iframe>`;
  },
  connect(section, variant) {
    const trigger = section.querySelector("[data-demo-toolbar]");
    if (!trigger) return;
    const frame = section.querySelector("iframe");
    trigger.addEventListener("click", () => {
      if (frame.hidden) frame.addEventListener("load", () => frame.focus(), { once: true });
      frame.src = frame.dataset.src || frame.src;
      frame.hidden = false;
      if (replayableExamples.has(variant)) trigger.textContent = t("重播", "Replay");
      else trigger.remove();
    });
  },
};
