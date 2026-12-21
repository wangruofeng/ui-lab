import { canvas, button, slider, drag, id, t, status, clamp, reduced } from "./common.js";
const orbit = id === "orbit";
const ctx = canvas(t("云团与太阳", "Cloud and sun"));
const rad = Math.PI / 180;
let angle = orbit ? 0 : 45;
let frame, origin, last;
let seed = 712;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
// Sample the same cluster of overlapping, softly shaded spheres at every angle.
const puffs = [];
for (const [x, y, z, r] of [
  [-92, 20, 4, 39],
  [-46, 1, -5, 55],
  [12, -25, 0, 63],
  [70, 8, 10, 47],
  [106, 23, 0, 32],
  [5, 20, 35, 45],
]) {
  puffs.push([x, y, z, r]);
  for (let i = 0; i < 36; i++) {
    const a = random() * Math.PI * 2,
      b = random() * Math.PI,
      d = r * 0.86;
    puffs.push([
      x + d * Math.cos(a) * Math.sin(b),
      y + d * Math.cos(b),
      z + d * Math.sin(a) * Math.sin(b),
      r * (0.14 + random() * 0.26),
    ]);
  }
}
function paint() {
  const a = orbit ? angle * rad : 0;
  const sun = (orbit ? 45 : angle) * rad;
  const dx = -Math.cos(sun),
    dy = -Math.sin(sun);
  const sky = ctx.createLinearGradient(0, 0, 0, 240);
  sky.addColorStop(0, "#2963b5");
  sky.addColorStop(0.82, "#99d5fc");
  sky.addColorStop(1, "#fbe0c8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 480, 240);
  const sx = 28 + 424 * (orbit ? 0.25 : angle / 180),
    sy = 77 + dy * 54;
  const halo = ctx.createRadialGradient(sx, sy, 11, sx, sy, 70);
  halo.addColorStop(0, "#fff6c3");
  halo.addColorStop(0.05, "#fff5bd99");
  halo.addColorStop(1, "#fff5bd00");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 480, 240);
  const view = puffs.map(([x, y, z, r]) => [
    x * Math.cos(a) + z * Math.sin(a),
    y,
    z * Math.cos(a) - x * Math.sin(a),
    r,
  ]);
  for (const [x, y, z, r] of view.sort((a, b) => a[2] - b[2])) {
    const u = 240 + x,
      v = 144 + y;
    const g = ctx.createRadialGradient(u + dx * r * 0.62, v + dy * r * 0.62, 0, u, v, r);
    const light = clamp(0.48 + (dx * x + dy * y) / 160);
    g.addColorStop(0, `hsl(42 100% ${78 + light * 22}% / .94)`);
    g.addColorStop(0.48, `hsl(213 65% ${68 + light * 32}% / .72)`);
    g.addColorStop(0.82, `hsl(215 60% ${65 + light * 32}% / .39)`);
    g.addColorStop(1, "#789ad300");
    ctx.fillStyle = g;
    ctx.fillRect(u - r, v - r, r * 2, r * 2);
  }
  control.value = Math.round(angle);
  status.textContent = (orbit ? t("镜头", "Camera") : t("太阳", "Sun")) + " · " + Math.round(angle) + "°";
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (orbit) play.textContent = t("环绕", "Orbit");
}
function tick(now) {
  angle = (angle + (now - last) * 0.028) % 360;
  last = now;
  paint();
  frame = requestAnimationFrame(tick);
}
const play =
  orbit &&
  button(t("环绕", "Orbit"), () => {
    if (frame) return stop();
    if (reduced.matches) {
      angle = (angle + 30) % 360;
      paint();
      return;
    }
    last = performance.now();
    frame = requestAnimationFrame(tick);
    play.textContent = t("暂停", "Pause");
  });
const control = slider(t("角度", "Angle"), orbit ? 360 : 180, angle, (n) => {
  stop();
  angle = n;
  paint();
});
button(t("重置", "Reset"), () => {
  stop();
  angle = orbit ? 0 : 45;
  paint();
});
function move(x) {
  angle = orbit ? (((origin + x * 360) % 360) + 360) % 360 : clamp((x * 480 - 28) / 424) * 180;
  paint();
}
drag(
  ctx.canvas,
  (x) => {
    stop();
    origin = angle - x * 360;
    move(x);
  },
  move,
);
paint();
