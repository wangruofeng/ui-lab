// Motion and input behavior reference: https://ui.aceternity.com/components/compare
// Independent DOM implementation using UI Lab's existing mountain image.
const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
document.documentElement.lang = english ? "en" : "zh-CN";

const mode = document.querySelector("#mode");
const stage = document.querySelector(".comparison-stage");
const play = document.querySelector("#play");
const hint = document.querySelector("#hint");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

if (english) {
  mode.setAttribute("aria-label", "Interaction mode");
  ["Hover", "Drag", "Autoplay"].forEach((label, index) => { mode.options[index].text = label; });
  stage.setAttribute("aria-label", "Left image revealed");
}
let position = 50;
let direction = 1;
let pointer = null;
let frame;
let playing = false;
let inside = false;

function reveal(value) {
  position = Math.max(0, Math.min(value, 100));
  stage.style.setProperty("--split", position + "%");
  stage.setAttribute("aria-valuenow", String(Math.round(position)));
  stage.setAttribute("aria-valuetext", Math.round(position) + "%");
}

function animate() {
  cancelAnimationFrame(frame);
  if (!playing || inside || document.hidden) return;
  let previous = performance.now();
  function step(now) {
    const next = position + direction * (now - previous) / 50;
    reveal(next);
    if (next <= 0 || next >= 100) direction *= -1;
    previous = now;
    frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
}

function setPlaying(value) {
  playing = value;
  play.textContent = playing ? t("暂停", "Pause") : t("播放", "Play");
  animate();
}

function setMode() {
  pointer = null;
  direction = 1;
  stage.dataset.mode = mode.value;
  play.hidden = mode.value !== "auto";
  const autoplay = mode.value === "auto" && !reducedMotion.matches;
  reveal(autoplay ? 0 : 50);
  setPlaying(autoplay);
  const instructions = {
    hover: t("移动指针或轻扫画面，离开时回到中央。", "Move the pointer or swipe the image. Leaving restores the center split."),
    drag: t("按住并拖动，松开后保留当前位置。", "Press and drag. Release to keep the split in place."),
    auto: t("分界线往返移动，悬停可接管位置。", "The divider sweeps back and forth. Hover to take control."),
  };
  hint.textContent = instructions[mode.value] + t(" 方向键可微调。", " Use arrow keys to fine-tune.");
}
function fromPointer(event) {
  const bounds = stage.getBoundingClientRect();
  reveal(100 * (event.clientX - bounds.left) / bounds.width);
}
stage.addEventListener("pointerenter", () => { inside = true; animate(); });
stage.addEventListener("pointerleave", () => {
  inside = false;
  if (mode.value === "hover" && pointer === null) reveal(50);
  animate();
});
stage.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  pointer = event.pointerId;
  stage.setPointerCapture(pointer);
  fromPointer(event);
});
stage.addEventListener("pointermove", event => {
  if (event.isPrimary && (mode.value !== "drag" || pointer === event.pointerId)) fromPointer(event);
});
stage.addEventListener("lostpointercapture", () => {
  pointer = null;
  if (!inside && mode.value === "hover") reveal(50);
});
stage.addEventListener("keydown", event => {
  const values = { ArrowLeft: position - 1, ArrowRight: position + 1, ArrowDown: position - 1, ArrowUp: position + 1, Home: 0, End: 100 };
  if (!(event.key in values)) return;
  event.preventDefault();
  setPlaying(false);
  reveal(values[event.key]);
});
play.addEventListener("click", () => setPlaying(!playing));
mode.addEventListener("change", setMode);
reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) setPlaying(false); });
document.addEventListener("visibilitychange", animate);
setMode();
