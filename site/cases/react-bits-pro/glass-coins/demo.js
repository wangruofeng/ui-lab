import { createCoinRenderer } from "./coin-renderer.js";
import { coinPose } from "./patterns.js";

const english = new URLSearchParams(location.search).get("lang") === "en";
const stage = document.querySelector(".coins-stage");
const canvas = stage.querySelector("canvas");
const unavailable = stage.querySelector(".coins-unavailable");
const controls = document.querySelector(".coins-controls");
const pause = document.querySelector("#pause");
const reset = document.querySelector("#reset");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const sliders = controls.querySelectorAll('input[type="range"]');
const turnScale = Math.PI / 180;

if (english) {
  document.documentElement.lang = "en";
  for (const label of document.querySelectorAll("[data-en]")) {
    label.textContent = label.dataset.en;
  }
  stage.setAttribute("aria-label", "Trigger a wave of coin flips");
}

let renderer;
let settings;
let width = 0;
let height = 0;
let paused = false;
let time = 0;
let travel = 0;
let previousFrame;
let frame;
let pulse;
let sweep;
let pointer;
let parallaxX = 0;
let parallaxY = 0;

function draw() {
  if (!renderer || width === 0 || height === 0) return;
  const unit = Math.min(width, height);
  const coins = [];
  for (let index = 0; index < settings.count; index++) {
    const pose = coinPose(settings.pattern, index, settings.count, travel, width / unit, height / unit);
    const { x, y, radius } = pose;
    const rock = pose.rock * settings.rock;
    const pulseDistance = pulse ? Math.hypot(x - pulse.x, y - pulse.y) : 0;
    const pulsePhase = pulse ? (time - pulse.time - pulseDistance * 530) / 610 : 0;
    const flip = pulsePhase > 0 && pulsePhase < 1
      ? 1.55 * settings.pulse * Math.sin(Math.PI * pulsePhase) ** 2
      : 0;
    const sweepAge = sweep ? (time - sweep.time) / 360 : 1;
    const sweepDistance = sweep ? Math.hypot(x - sweep.x, y - sweep.y) : 1;
    const brush = sweepAge < 1 && sweepDistance < radius
      ? sweep.strength * Math.sin(Math.PI * sweepAge) * (1 - sweepDistance / radius)
      : 0;
    coins.push({
      x: (x + parallaxX * (radius + 0.08)) * unit,
      y: (y + parallaxY * (radius + 0.08)) * unit,
      radius: unit * radius * settings.size / 100,
      axis: pose.axis + parallaxY * 0.1,
      depth: pose.depth,
      opacity: pose.opacity ?? 1,
      turn: (90 + rock + flip + brush + parallaxX * 9) * turnScale,
    });
  }
  coins.sort((a, b) => a.depth - b.depth);
  renderer.draw(coins, width, height);
}

function tick(now) {
  const elapsed = previousFrame === undefined ? 0 : Math.min(now - previousFrame, 50);
  time += elapsed;
  travel = (travel + elapsed * settings.speed / 500000) % 1;
  const ease = 1 - Math.exp(-elapsed / 110);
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
  stage.disabled = still;
  pause.disabled = !renderer || reducedMotion.matches;
  pause.textContent = reducedMotion.matches
    ? (english ? "Motion reduced" : "已减少动态效果")
    : paused ? (english ? "Resume" : "继续播放") : (english ? "Pause" : "暂停");
  draw();
  if (!still) frame = requestAnimationFrame(tick);
}

function rgb(hex) {
  return [1, 3, 5].map(offset => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255);
}

function readSettings() {
  settings = Object.fromEntries(new FormData(controls));
  for (const input of sliders) {
    const unit = input.name === "count" ? "" : input.name === "rock" ? "°" : "%";
    input.nextElementSibling.value = input.value + unit;
    settings[input.name] = input.valueAsNumber;
  }
  settings.glass = rgb(settings.glass);
  settings.light = rgb(settings.light);
  renderer?.setMaterial(settings);
  draw();
}

function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  if (!width || !height) return;
  renderer?.resize(width, height);
  draw();
}

function setRendererAvailability(available) {
  unavailable.hidden = available;
  canvas.hidden = !available;
  reset.disabled = !available;
  for (const control of controls.elements) control.disabled = !available;
}

function loadRenderer() {
  try {
    renderer = createCoinRenderer(canvas);
  } catch (error) {
    console.warn("Glass Coins renderer:", error);
  }
  setRendererAvailability(Boolean(renderer));
  if (renderer) {
    readSettings();
    resize();
  }
  updatePlayback();
}

function pointerPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  const unit = Math.min(bounds.width, bounds.height);
  return {
    x: (event.clientX - bounds.left - bounds.width / 2) / unit,
    y: (bounds.top + bounds.height / 2 - event.clientY) / unit,
  };
}

controls.addEventListener("input", event => {
  if (event.target.name === "pattern") pulse = undefined;
  readSettings();
});
reset.addEventListener("click", () => {
  controls.reset();
  pulse = undefined;
  sweep = undefined;
  readSettings();
});
pause.addEventListener("click", () => {
  paused = !paused;
  updatePlayback();
});
stage.addEventListener("click", event => {
  pulse = { time, ...(event.detail ? pointerPosition(event) : { x: 0, y: 0 }) };
});
stage.addEventListener("pointermove", event => {
  const position = pointerPosition(event);
  if (pointer && (!sweep || time - sweep.time > 100)) {
    const strength = Math.min(105, Math.hypot(position.x - pointer.x, position.y - pointer.y) * 1450);
    if (strength > 12) sweep = { ...position, time, strength };
  }
  pointer = position;
});
stage.addEventListener("pointerleave", () => { pointer = undefined; });

canvas.addEventListener("webglcontextlost", event => {
  event.preventDefault();
  renderer = null;
  setRendererAvailability(false);
  updatePlayback();
});
canvas.addEventListener("webglcontextrestored", loadRenderer);
reducedMotion.addEventListener("change", updatePlayback);
new ResizeObserver(resize).observe(stage);
loadRenderer();
