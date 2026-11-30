import { english, t } from "../../app/locale.js";

export const gsapDemo = {
  render(variant, item) {
    const official = variant.startsWith("official/");
    const manualStart = official && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const src = `./demos/gsap/${variant}.html?lang=${english ? "en" : "zh-CN"}`;
    const button = manualStart ? t("播放演示", "Play demo") : t("重播", "Replay");
    const trigger = official || variant === "staggering"
      ? `<button type="button" class="demo-trigger" data-demo-toolbar>${button}</button>`
      : "";
    const placeholder = manualStart
      ? `<p class="gsap-play-hint">${t("已启用减少动态效果。选择「播放演示」开始。", "Reduced motion is enabled. Select Play demo to start.")}</p>`
      : "";
    const height = official ? 540 : variant === "radial-menu" ? 480 : 420;
    return `${trigger}${placeholder}<iframe class="sc-official-frame" height="${height}"
      title="GSAP · ${item.title}" ${manualStart ? `hidden data-src="${src}"` : `src="${src}"`}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      allow="clipboard-write"></iframe>`;
  },
  connect(section) {
    const frame = section.querySelector("iframe");
    const button = section.querySelector("[data-demo-toolbar]");
    button?.addEventListener("click", () => {
      if (frame.hidden) {
        frame.src = frame.dataset.src;
        frame.hidden = false;
        section.querySelector(".gsap-play-hint").remove();
        button.textContent = t("重播", "Replay");
      } else {
        frame.contentWindow.location.reload();
      }
    });
  },
};
