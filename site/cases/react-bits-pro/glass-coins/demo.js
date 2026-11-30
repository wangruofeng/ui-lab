import { createCoinRenderer } from "./coin-renderer.js";
import { coinPose } from "./patterns.js";
import { createSettings } from "./settings.js";
import { t } from "../demo-locale.js";

const stage = document.querySelector(".coins-stage");
const canvas = stage.querySelector("canvas");
const unavailable = stage.querySelector(".coins-unavailable");
const controls = document.querySelector(".coins-controls");
const pause = document.querySelector("#pause");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const settings = createSettings(controls, configure);
let renderer, width = 0, height = 0, time = 0, loops = 0;
let paused = false, visible = false, frame, previousFrame;
let pulse, pointer, sweep, parallaxX = 0, parallaxY = 0;

function draw() {
  if (!renderer || !width || !height) return;
  const unit = Math.min(width, height);
  const coins = [];
  for (let i = 0; i < settings.count; i++) {
    const pose = coinPose(settings, i, loops, width / unit, height / unit);
    const { x, y, radius } = pose;
    const pulsePhase = pulse ? (time - pulse.time - Math.hypot(x - pulse.x, y - pulse.y) * 530) / 650 : 0;
    const flip = pulsePhase > 0 && pulsePhase < 1 ? Math.PI * settings.pulse * Math.sin(Math.PI * pulsePhase) ** 2 : 0;
    const age = sweep ? (time - sweep.time) / 420 : 1;
    const brush = age < 1 ? sweep.strength * settings.flick * Math.sin(Math.PI * age) *
      Math.max(0, 1 - Math.hypot(x - sweep.x, y - sweep.y) / (radius + .04)) : 0;
    const parallax = settings.parallax * (.05 + radius * .65);
    coins.push({ ...pose, x: (x + parallaxX * parallax) * unit, y: (y + parallaxY * parallax) * unit,
      radius: radius * unit, turn: pose.turn + flip + brush + parallaxX * settings.parallax * .25 });
  }
  renderer.draw(coins.sort((a, b) => a.depth - b.depth), width, height);
}

function tick(now) {
  const elapsed = previousFrame === undefined ? 0 : Math.min(now - previousFrame, 100);
  time += elapsed;
  loops += elapsed * settings.speed / 5000;
  const ease = 1 - Math.exp(-elapsed / 100);
  parallaxX += ((pointer?.x ?? 0) - parallaxX) * ease;
  parallaxY += ((pointer?.y ?? 0) - parallaxY) * ease;
  previousFrame = now;
  draw();
  frame = requestAnimationFrame(tick);
}
function updatePlayback() {
  cancelAnimationFrame(frame);
  previousFrame = undefined;
  const still = !renderer || paused || reducedMotion.matches;
  stage.disabled = still || !settings.interactive;
  pause.disabled = !renderer || reducedMotion.matches;
  pause.textContent = reducedMotion.matches ? t("已减少动态效果", "Motion reduced") :
    paused ? t("继续播放", "Resume") : t("暂停", "Pause");
  draw();
  if (!still && visible && !document.hidden) frame = requestAnimationFrame(tick);
}

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width || !height) return;
  renderer?.resize(width, height, settings.quality);
  draw();
}
function configure(key) {
  if (key === "reset" || key === "preset") {
    time = loops = 0;
    if (key === "reset") paused = false;
  }
  if (["reset", "preset", "pattern", "interactive"].includes(key)) {
    pulse = pointer = sweep = undefined;
    parallaxX = parallaxY = 0;
  }
  renderer?.setMaterial(settings);
  if (["reset", "preset", "quality"].includes(key)) resize();
  updatePlayback();
}

function availability() {
  unavailable.hidden = Boolean(renderer);
  canvas.hidden = !renderer;
  for (const control of controls.querySelectorAll("input, select, button")) control.disabled = !renderer;
}
function loadRenderer() {
  try { renderer = createCoinRenderer(canvas); }
  catch (error) { console.warn("Glass Coins renderer:", error); }
  availability();
  renderer?.setMaterial(settings);
  resize();
  updatePlayback();
}

function pointerPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  const unit = Math.min(bounds.width, bounds.height);
  return { x: (event.clientX - bounds.left - bounds.width / 2) / unit,
    y: (bounds.top + bounds.height / 2 - event.clientY) / unit };
}
pause.onclick = () => { paused = !paused; updatePlayback(); };
stage.addEventListener("click", event => {
  pulse = { time, ...(event.detail ? pointerPosition(event) : { x: 0, y: 0 }) };
});
stage.addEventListener("pointermove", event => {
  if (stage.disabled) return;
  const position = pointerPosition(event);
  if (pointer && (!sweep || time - sweep.time > 70)) {
    const strength = Math.min(2.2, Math.hypot(position.x - pointer.x, position.y - pointer.y) * 25);
    if (strength > .12) sweep = { ...position, time, strength };
  }
  pointer = position;
});
stage.addEventListener("pointerleave", () => { pointer = undefined; });
canvas.addEventListener("webglcontextlost", event => {
  event.preventDefault();
  renderer = null;
  availability();
  updatePlayback();
});
canvas.addEventListener("webglcontextrestored", loadRenderer);
reducedMotion.addEventListener("change", updatePlayback);
document.addEventListener("visibilitychange", updatePlayback);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updatePlayback(); }).observe(stage);
new ResizeObserver(resize).observe(stage);
loadRenderer();
