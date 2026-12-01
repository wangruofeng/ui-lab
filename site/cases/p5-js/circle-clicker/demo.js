import { arrowPoint, canvasPoint, english, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const recordKey = "ui-lab.p5-js.circle-clicker.high-score";
let record = 0;
try { record = Number(localStorage.getItem(recordKey)) || 0; } catch { /* Storage may be disabled. */ }
let score = 0, maxRadius, target, started;
let keyboard = false;
let cursor = { x: canvas.width / 2, y: canvas.height / 2 };
const centreX = canvas.width / 2, centreY = canvas.height / 2;
const instructions = english
  ? "Click before the circle disappears. Use the arrow keys to aim and Space or Enter to play."
  : "在圆点消失前点击。也可用方向键瞄准，按空格或回车开始和点选。";
labelCanvas(canvas, instructions, instructions);

function clear() {
  ctx.fillStyle = "#333";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.font = "36px sans-serif";
}

function showResult() {
  clear();
  const lines = english
    ? ["Circle Clicker", "Click the circle before it gets too small", `Score: ${score}`, `High score: ${record}`, "Click to play"]
    : ["限时点圆", "在圆点缩小前点中它", `得分：${score}`, `最高分：${record}`, "点击开始"];
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => ctx.fillText(line, centreX, centreY + (i - 2) * 45));
  canvas.setAttribute("aria-label", lines.join(" · ") + " " + instructions);
}

function newTarget() {
  const hue = 240 + Math.random() * 120, saturation = 0.4 + Math.random() * 0.4;
  const value = 0.5 + Math.random() * 0.4;
  const light = value * (1 - saturation / 2);
  target = {
    x: maxRadius + Math.random() * (canvas.width - 2 * maxRadius),
    y: maxRadius + Math.random() * (canvas.height - 2 * maxRadius),
    color: `hsl(${hue} ${100 * (value - light) / Math.min(light, 1 - light)}% ${light * 100}%)`,
  };
  started = performance.now();
  canvas.setAttribute("aria-label", instructions + (english ? ` Score: ${score}` : ` 得分：${score}`));
}

function radius(time) {
  return maxRadius - Math.max(0, time - started) * 0.06;
}

function draw(time) {
  const r = radius(time);
  if (r <= 0) {
    target = null;
    record = Math.max(record, score);
    try { localStorage.setItem(recordKey, String(record)); } catch { /* Keep the session record. */ }
    showResult();
    return;
  }
  clear();
  ctx.fillStyle = target.color;
  ctx.beginPath();
  ctx.arc(target.x, target.y, r, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "white";
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(String(score), canvas.width - 20, 20);
  if (keyboard) {
    ctx.strokeStyle = "white";
    ctx.beginPath();
    ctx.moveTo(cursor.x - 7, cursor.y);
    ctx.lineTo(cursor.x + 7, cursor.y);
    ctx.moveTo(cursor.x, cursor.y - 7);
    ctx.lineTo(cursor.x, cursor.y + 7);
    ctx.stroke();
  }
  requestAnimationFrame(draw);
}

function play(point) {
  if (!target) {
    score = 0;
    maxRadius = Math.min(centreX, centreY);
    newTarget();
    requestAnimationFrame(draw);
  } else if (Math.hypot(target.x - point.x, target.y - point.y) < radius(performance.now())) {
    score++;
    maxRadius = Math.max(15, maxRadius - 1);
    newTarget();
  }
}

canvas.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  keyboard = false;
  cursor = canvasPoint(canvas, event);
  play(cursor);
});
canvas.addEventListener("keydown", event => {
  const next = arrowPoint(canvas, cursor, event);
  if (next) {
    keyboard = true;
    cursor = next;
  } else if (event.key === "Enter" || event.code === "Space") {
    event.preventDefault();
    keyboard = true;
    if (!event.repeat) play(cursor);
  }
});
showResult();
