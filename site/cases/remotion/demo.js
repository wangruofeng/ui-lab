import { connectPlaybackTimeline, playbackTime } from "../../app/playback-timeline.js";

const effect = document.body.dataset.effect;
const english = new URLSearchParams(location.search).get("lang") === "en";
const stage = document.querySelector(".wipe-preview");
const button = document.querySelector("button");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const first = stage.querySelector(".first");
const second = stage.querySelector(".second");
const select = document.querySelector("select");
const frameCount = effect === "iris" ? 90 : 60;
const timeline = document.querySelector(".playback-row playback-timeline input");
timeline.max = frameCount - 1;
if (english) timeline.setAttribute("aria-label", "Playback position");
const syncProgress = connectPlaybackTimeline(timeline);
let elapsed = 0;
let running = false;
let request;
let lastTick;

if (english) {
  document.documentElement.lang = "en";
  document.title = effect.split("-").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
  stage.setAttribute("aria-label", document.title);
}

const directions = {
  slide: ["left", "bottom", "right", "top"],
  flip: ["left", "bottom", "right", "top"],
  cube: ["left", "top", "right", "bottom"],
  wipe: ["left", "top-left", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left"],
};
const directionNames = {
  left: "从左侧", right: "从右侧", top: "从顶部", bottom: "从底部",
  "top-left": "从左上角", "top-right": "从右上角", "bottom-left": "从左下角", "bottom-right": "从右下角",
};
if (select) {
  document.querySelector(".direction-label").textContent = english ? "Direction" : "方向";
  for (const side of directions[effect]) {
    select.add(new Option(english ? `from-${side}` : directionNames[side], side));
  }
  select.addEventListener("change", draw);
}

function wipe(progress, side) {
  const hidden = (1 - progress) * 100 + "%";
  const inset = {left: `0 ${hidden} 0 0`, right: `0 0 0 ${hidden}`, top: `0 0 ${hidden}`, bottom: `${hidden} 0 0`};
  if (inset[side]) return `inset(${inset[side]})`;
  const x = side.endsWith("left") ? 0 : 100;
  const y = side.startsWith("top") ? 0 : 100;
  const dx = (100 - 2 * x) * 2 * progress;
  const dy = (100 - 2 * y) * 2 * progress;
  return `polygon(${x}% ${y}%, ${x + dx}% ${y}%, ${x}% ${y + dy}%)`;
}

function moveScenes(progress, side) {
  const vertical = side === "top" || side === "bottom";
  const axis = vertical ? "Y" : "X";
  const sign = side === "left" || side === "top" ? 1 : -1;
  const outgoing = `translate${axis}(${sign * progress * 100}%)`;
  const incoming = `translate${axis}(${sign * (progress - 1) * 100}%)`;
  if (effect === "slide") {
    first.style.transform = outgoing;
    second.style.transform = incoming;
    return;
  }

  const cube = effect === "cube";
  const arc = (cube ? 90 : 180) * sign * (vertical ? -1 : 1);
  const rotate = vertical ? "rotateX" : "rotateY";
  if (cube) {
    const opposite = {left: "right", right: "left", top: "bottom", bottom: "top"};
    first.style.transformOrigin = side;
    second.style.transformOrigin = opposite[side];
  }
  first.style.transform = `${cube ? outgoing : ""} ${rotate}(${arc * progress}deg)`;
  second.style.transform = `${cube ? incoming : ""} ${rotate}(${arc * (progress - 1)}deg)`;
}

function pushCut(frame) {
  // The 11-frame edit starts at frame 24. Frame 29 is the cut.
  const edit = frame - 24;
  const incoming = edit >= 5;
  const intoB = Math.min(1, Math.max(0, (edit - 5) / 6));
  first.style.transform = `scale(${1 + 0.04 * (Math.min(5, Math.max(0, edit)) / 5) ** 2})`;
  second.style.opacity = incoming ? "1" : "0";
  second.style.transform = `scale(${1.07 - 0.03 * (1 - intoB) ** 2})`;
  stage.style.setProperty("--flash", incoming ? Math.max(0, 0.2 - (edit - 5) * 0.1) : 0);
}

function draw() {
  const frame = Math.floor(elapsed * 30 / 1000) % frameCount;
  syncProgress(frame, playbackTime(frame / 30, frameCount / 30));
  // The official spring previews stretch a critically damped spring to 60 frames.
  const time = frame * 9.333333 / 60;
  const progress = 1 - (1 + time) * Math.exp(-time);
  switch (effect) {
    case "clock-wipe":
      stage.style.setProperty("--angle", (progress * 360) + "deg");
      break;
    case "iris": {
      const linear = Math.max(0, Math.min(1, (frame - 30) / 30));
      stage.style.setProperty("--radius", (Math.SQRT1_2 * 100 * linear) + "%");
      break;
    }
    case "fade":
      second.style.opacity = progress;
      break;
    case "wipe":
      second.style.clipPath = wipe(progress, select.value);
      break;
    case "push-cut":
      pushCut(frame);
      break;
    case "slide":
    case "flip":
    case "cube":
      moveScenes(progress, select.value);
      break;
  }
}

function tick(now) {
  if (lastTick !== undefined) elapsed += now - lastTick;
  lastTick = now;
  draw();
  request = requestAnimationFrame(tick);
}

function setRunning(value) {
  running = value;
  cancelAnimationFrame(request);
  lastTick = undefined;
  button.textContent = running ? (english ? "Pause" : "暂停") : (english ? "Play" : "播放");
  if (running && !document.hidden) request = requestAnimationFrame(tick);
}

timeline.addEventListener("input", () => {
  setRunning(false);
  elapsed = Math.ceil(Number(timeline.value) * 1000 / 30);
  draw();
});
button.addEventListener("click", () => setRunning(!running));
document.addEventListener("visibilitychange", () => setRunning(running));
reducedMotion.addEventListener("change", () => setRunning(!reducedMotion.matches));
draw();
setRunning(!reducedMotion.matches);
