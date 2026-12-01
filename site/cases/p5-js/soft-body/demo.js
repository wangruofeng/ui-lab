import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const center = { x: canvas.width / 2, y: canvas.height / 2 };
const speed = { x: 0, y: 0 };
const corners = Array.from({ length: 5 }, (_, i) => {
  const angle = 2 * Math.PI * i / 5 - Math.PI / 2;
  return {
    dx: 45 * Math.cos(angle), dy: 45 * Math.sin(angle),
    rate: (5 + Math.random() * 7) * Math.PI / 180,
  };
});
let target = center;
let tick = 0;
let frame;
let lastTime;
labelCanvas(canvas, "移动指针、触摸或按方向键，让软体追向目标并回弹。", "Move the pointer, touch, or use the arrow keys to steer the springy shape.");

function paint(still) {
  const bend = (Math.abs(speed.x) + Math.abs(speed.y)) / 10;
  const points = corners.map(({ dx, dy, rate }) => {
    const wobble = 2 * Math.sin(tick * rate);
    return { x: center.x + dx + speed.x * wobble, y: center.y + dy + speed.y * wobble };
  });
  ctx.fillStyle = still ? "black" : "rgb(0 0 0 / 19.6%)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = `rgb(255 ${255 * Math.max(0, 1 - bend)} 0)`;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 0; i < points.length; i++) {
    const a = points[(i + 4) % 5], b = points[i];
    const c = points[(i + 1) % 5], d = points[(i + 2) % 5];
    ctx.bezierCurveTo(
      b.x + (c.x - a.x) * bend / 6, b.y + (c.y - a.y) * bend / 6,
      c.x - (d.x - b.x) * bend / 6, c.y - (d.y - b.y) * bend / 6, c.x, c.y);
  }
  ctx.closePath();
  ctx.fill();
}

function animate(time) {
  const step = 1000 / 60;
  lastTime = Math.max(lastTime ?? time - step, time - 3 * step);
  while (time - lastTime >= step) {
    speed.x += (target.x - center.x) * 0.0009;
    speed.y += (target.y - center.y) * 0.0009;
    center.x += speed.x;
    center.y += speed.y;
    speed.x *= 0.98;
    speed.y *= 0.98;
    lastTime += step;
    tick++;
    paint(false);
  }
  if (Math.hypot(target.x - center.x, target.y - center.y, speed.x, speed.y) < 0.03) {
    settle();
  } else {
    frame = requestAnimationFrame(animate);
  }
}

function settle() {
  cancelAnimationFrame(frame);
  frame = lastTime = undefined;
  Object.assign(center, target);
  speed.x = speed.y = 0;
  paint(true);
}

function steer(point) {
  target = point;
  if (reduced.matches) settle();
  else if (frame === undefined) frame = requestAnimationFrame(animate);
}

followPointer(canvas, steer);
reduced.addEventListener("change", () => steer(target));
