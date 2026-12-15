import { ctx, label, fill, disk, loop, activate } from "../drawing.js";

label("点击暂停或恢复斜面反射", "Click to pause or resume slope reflection");
let left = 250, right = 400, hue = 135;
let x = 355, y = 200, vx = 2.1, vy = 2.8;
function draw() {
  fill("#4d4d4d80");
  ctx.fillStyle = "hsl(" + hue + " 54% 45%)";
  ctx.beginPath();
  ctx.moveTo(0, left);
  ctx.lineTo(710, right);
  ctx.lineTo(710, 400);
  ctx.lineTo(0, 400);
  ctx.fill();
  x += vx;
  y += vy;
  if (x < 6 || x > 704) vx = x < 6 ? Math.abs(vx) : -Math.abs(vx);
  if (y < 6 && vy < 0) {
    vy *= -1;
    left = 300 + 100 * Math.random();
    right = 300 + 100 * Math.random();
    hue = 30 + Math.random() * 150;
  }
  const slope = (right - left) / 710;
  const length = Math.hypot(slope, 1);
  const nx = slope / length, ny = -1 / length;
  const normalSpeed = vx * nx + vy * ny;
  if (y > left + slope * x && normalSpeed < 0) {
    vx -= 2 * nx * normalSpeed;
    vy -= 2 * ny * normalSpeed;
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + nx * 100, y + ny * 100);
    ctx.stroke();
  }
  disk(x, y, 6, "hsl(" + (hue + 45) + " 82% 50%)");
}
draw();
const play = loop(draw, undefined, 30);
activate(() => play());
