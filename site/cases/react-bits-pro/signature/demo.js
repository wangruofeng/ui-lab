import { t } from "../demo-locale.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const mode = document.querySelector("#mode");
const width = document.querySelector("#width");
const clear = document.querySelector("#clear");
const replay = document.querySelector("#replay");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const sample = [
  [[105, 228], [147, 198], [187, 125], [204, 93], [202, 124], [182, 175], [162, 216], [181, 227],
    [220, 219], [277, 198], [306, 185], [284, 217], [292, 233], [326, 215], [348, 190], [351, 209], [372, 212], [394, 194], [411, 182]],
  [[416, 227], [437, 188], [452, 137], [475, 107], [491, 101], [493, 128], [482, 166], [469, 205],
    [495, 180], [522, 152], [531, 155], [523, 179], [514, 205], [541, 185], [567, 163], [582, 168], [568, 199], [575, 220], [619, 195]],
  [[222, 254], [309, 244], [425, 235], [514, 236], [600, 243]],
].map((stroke, index) => stroke.map(([x, y], point) => ({ x, y, time: index * 530 + point * 24, pressure: .5 })));
let strokes = [];
let active;
let start;
let frame;

function draw(strokesToPaint, until = Infinity) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#b4a89e";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(65, 256);
  ctx.lineTo(canvas.width - 65, 256);
  ctx.stroke();
  ctx.strokeStyle = ctx.fillStyle = "#263c66";
  ctx.lineCap = ctx.lineJoin = "round";
  for (const stroke of strokesToPaint) {
    const first = stroke[0];
    if (!first || first.time > until) continue;
    const size = width.valueAsNumber;
    ctx.beginPath();
    ctx.arc(first.x, first.y, size * .44, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 1; i < stroke.length; i++) {
      const a = stroke[i - 1];
      const b = stroke[i];
      if (a.time > until) break;
      const portion = b.time <= until ? 1 : Math.max(0, (until - a.time) / (b.time - a.time));
      const before = stroke[Math.max(0, i - 2)];
      const after = stroke[Math.min(stroke.length - 1, i + 1)];
      const smooth = portion === 1;
      ctx.lineWidth = size * (.7 + b.pressure * .6);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      if (smooth) {
        ctx.bezierCurveTo(a.x + (b.x - before.x) / 6, a.y + (b.y - before.y) / 6,
          b.x - (after.x - a.x) / 6, b.y - (after.y - a.y) / 6, b.x, b.y);
      } else {
        ctx.lineTo(a.x + (b.x - a.x) * portion, a.y + (b.y - a.y) * portion);
      }
      ctx.stroke();
    }
  }
}

function play() {
  cancelAnimationFrame(frame);
  const recording = strokes.length ? strokes : sample;
  if (reducedMotion.matches) {
    draw(recording);
    return;
  }
  const origin = performance.now();
  const duration = recording.at(-1).at(-1).time;
  function tick(now) {
    const elapsed = now - origin;
    draw(recording, elapsed);
    if (elapsed < duration) frame = requestAnimationFrame(tick);
  }
  draw([]);
  frame = requestAnimationFrame(tick);
}

function point(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height,
    time: performance.now() - start,
    pressure: event.pointerType === "pen" ? event.pressure : .5,
  };
}

function syncMode() {
  cancelAnimationFrame(frame);
  const signing = mode.value === "sign";
  canvas.toggleAttribute("data-sign", signing);
  canvas.setAttribute("aria-label", signing ? t("用鼠标、触控笔或手指签名", "Sign with a mouse, pen or finger") : t("签名笔迹回放", "Signature playback"));
  clear.hidden = signing === false;
  replay.hidden = signing;
  if (signing) draw(strokes);
  else play();
}

canvas.addEventListener("pointerdown", event => {
  if (mode.value !== "sign" || !event.isPrimary || event.button !== 0) return;
  if (!strokes.length) start = performance.now();
  canvas.setPointerCapture(event.pointerId);
  active = { pointer: event.pointerId, stroke: [point(event)] };
  strokes.push(active.stroke);
  draw(strokes);
});
canvas.addEventListener("pointermove", event => {
  if (active?.pointer !== event.pointerId) return;
  active.stroke.push(point(event));
  draw(strokes);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  canvas.addEventListener(type, event => { if (active?.pointer === event.pointerId) active = undefined; });
}
clear.addEventListener("click", () => {
  active = undefined;
  strokes = [];
  draw(strokes);
});
replay.addEventListener("click", play);
width.addEventListener("input", () => {
  cancelAnimationFrame(frame);
  draw(mode.value === "play" && !strokes.length ? sample : strokes);
});
mode.addEventListener("change", syncMode);
reducedMotion.addEventListener("change", syncMode);
syncMode();
