import { english, t } from "../../app/locale.js";

export const animeDemo = {
  render(variant, item) {
    const height = { "grid-columns": 580, "clock-playback-controls": 480 }[variant] ?? 380;
    const src = `./demos/animejs/${variant}/index.html?lang=${english ? "en" : "zh-CN"}`;
    const manualStart = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trigger = manualStart
      ? `<button type="button" class="demo-trigger" data-demo-toolbar>${t("打开交互演示", "Open interactive demo")}</button>`
      : "";
    return `${trigger}<iframe class="sc-official-frame" height="${height}"
      title="Anime.js · ${item.title}" ${manualStart ? `hidden data-src="${src}"` : `src="${src}"`}
      sandbox="allow-scripts allow-same-origin${variant === "todo-list" ? " allow-forms" : ""}"></iframe>`;
  },
  connect(section) {
    const trigger = section.querySelector("[data-demo-toolbar]");
    if (!trigger) return;
    const frame = section.querySelector("iframe");
    trigger.addEventListener("click", () => {
      frame.addEventListener("load", () => frame.focus(), { once: true });
      frame.src = frame.dataset.src;
      frame.hidden = false;
      trigger.remove();
    }, { once: true });
  },
};
