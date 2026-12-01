import { WebGLRenderer } from "./webgl-vendor.js";

const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
export const t = (zh, en) => english ? en : zh;

const instructions = document.getElementById("instructions");
if (instructions) instructions.textContent = t(instructions.dataset.zh, instructions.dataset.en);

export function createRenderer(options) {
  try {
    return new WebGLRenderer(options);
  } catch (error) {
    const message = document.createElement("p");
    message.className = "unavailable";
    message.setAttribute("role", "status");
    message.textContent = t("此演示需要 WebGL 2。请启用浏览器的图形加速后刷新。", "This demo requires WebGL 2. Enable graphics acceleration and reload.");
    document.body.append(message);
    throw error;
  }
}

export function focusableStage(element, zh, en) {
  element.tabIndex = 0;
  element.setAttribute("aria-label", t(zh, en));
}

export function touchToggle(id, zh, en) {
  const button = document.getElementById(id);
  button.textContent = t(zh, en);
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
  });
  return button;
}
