import { canvas, ctx, label, fill, loop, activate } from "../drawing.js";
import { canvasPoint } from "../canvas-input.js";

label("拖动添加飞鸟，点击暂停或继续", "Drag to add birds. Click to pause or resume");
function bird(x, y) {
  const angle = Math.random() * Math.PI * 2;
  return { x, y, vx: Math.cos(angle), vy: Math.sin(angle), color: "rgb(" + Math.random() * 255 + " 255 255)" };
}
const birds = Array.from({ length: 100 }, () => bird(320, 180));

function steer(b) {
  let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0;
  for (const other of birds) {
    const dx = other.x - b.x, dy = other.y - b.y;
    const d2 = dx * dx + dy * dy;
    if (!d2 || d2 >= 2500) continue;
    if (d2 < 625) {
      sx -= dx / d2;
      sy -= dy / d2;
    }
    ax += other.vx;
    ay += other.vy;
    cx += dx;
    cy += dy;
  }
  function push(x, y, weight) {
    const length = Math.hypot(x, y);
    if (!length) return;
    const dx = x * 3 / length - b.vx, dy = y * 3 / length - b.vy;
    const factor = weight * Math.min(1, .05 / Math.hypot(dx, dy));
    b.vx += dx * factor;
    b.vy += dy * factor;
  }
  push(sx, sy, 1.5);
  push(ax, ay, 1);
  push(cx, cy, 1);
  const scale = Math.max(1, Math.hypot(b.vx, b.vy) / 3);
  b.vx /= scale;
  b.vy /= scale;
}

function draw() {
  fill("black");
  for (const b of birds) steer(b);
  ctx.strokeStyle = "white";
  for (const b of birds) {
    b.x = (b.x + b.vx + 640) % 640;
    b.y = (b.y + b.vy + 360) % 360;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.atan2(b.vy, b.vx));
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(-6, 3);
    ctx.lineTo(-6, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
draw();
const play = loop(draw);
let dragging = false;
canvas.onpointerdown = e => {
  dragging = false;
  canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove = e => {
  if (!e.buttons) return;
  if (!dragging) play(true);
  dragging = true;
  const p = canvasPoint(canvas, e);
  if (birds.length >= 200) birds.shift();
  birds.push(bird(p.x, p.y));
};
activate(() => {
  if (!dragging) play();
  dragging = false;
});
