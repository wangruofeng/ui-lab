import { presets } from "./presets.js";
import { english, t } from "../../../demos/frame-controls/player.js";

const query = new URLSearchParams(location.search);
if (query.get("tile") === "1") document.body.classList.add("film-tile");
const variants = presets[query.get("case")];
const stage = document.querySelector("#stage");
if (!Array.isArray(variants)) {
  stage.textContent = t("找不到这个案例。", "Case not found.");
} else {
  const selected = variants.find(v => v.id === query.get("preset")) ?? variants[0];
  document.title = selected.title;
  if (variants.length > 1) {
    document.querySelector("#preset-control").hidden = false;
    const select = document.querySelector("#preset");
    for (const v of variants) select.add(new Option(english ? v.title : v.zh, v.id));
    select.value = selected.id;
    select.addEventListener("change", () => {
      query.set("preset", select.value);
      location.replace("?" + query.toString());
    });
    if (query.has("preset")) select.focus({ preventScroll: true });
  }
  stage.replaceChildren(document.querySelector("#scene").content.cloneNode(true));
  if (english) {
    for (const el of stage.querySelectorAll("[data-en]")) el.textContent = el.dataset.en;
  }
  const iframe = stage.querySelector("iframe");
  iframe.title = selected.title;
  iframe.width = selected.width;
  iframe.height = selected.height;
  iframe.parentElement.style.aspectRatio = selected.width + "/" + selected.height;
  if (["lower-third-styles", "hw-write-title"].includes(query.get("case"))) {
    // These native overlays draw light lettering over footage or a chalkboard.
    iframe.parentElement.style.backgroundColor = "#353d49";
  }
  if (selected.height / selected.width >= 1.5 && !query.has("tile")) {
    const viewport = iframe.parentElement;
    viewport.style.maxWidth = (608 * selected.width / selected.height) + "px";
    viewport.style.marginInline = "auto";
  }
  if (selected.scene) {
    const { nativeScene } = await import("./native-player.js");
    try {
      await nativeScene(iframe, selected);
    } catch (error) {
      console.warn("HyperFrames scene unavailable", selected.id, error);
      stage.textContent = t("场景加载失败，请刷新重试。", "Scene could not load. Refresh to retry.");
    }
  } else {
    iframe.dataset.src = "./scenes/" + selected.id + ".html";
    await import("../../../demos/frame-controls/composition.js");
  }
}
