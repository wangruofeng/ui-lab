import { canvas, button, drag, id, slider, status, t, clamp, reduced } from "./common.js";

const sequence = id === "sequence";
const ctx = canvas(t("烟花画板", "Firework pad"));
const colors = ["#ffd082", "#76ecff", "#ffa1c2"];
const trails = colors.map((_, k) =>
  Array.from({ length: 160 }, (_, i) => {
    const a = (i / 159) * Math.PI * 2;
    const x = 155 * Math.cos(a),
      y = 37 * Math.sin(a),
      r = (k - 1) * 0.68;
    return [240 + x * Math.cos(r) - y * Math.sin(r), 120 + x * Math.sin(r) + y * Math.cos(r)];
  }),
);
let strokes = sequence ? trails : [];
let draft,
  frame,
  progress = sequence ? 1 : 0;
function dot(x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}
const sky = ctx.createLinearGradient(0, 0, 0, 240);
sky.addColorStop(0, "#080f28");
sky.addColorStop(1, "#243460");
function paint(p = 1) {
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 480, 240);
  for (let i = 0; i < 108; i++) dot((i * 37) % 480, (i * i * 17) % 239, (i % 3) * 0.4 + 0.3, "#ffffff68");
  if (!strokes.length && !draft) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#d7e2ff";
    ctx.font = "17px system-ui";
    ctx.fillText(t("在夜空画一笔", "Draw in the sky"), 240, 125);
  }
  const expand = sequence ? 1 : 1 - (1 - clamp((p - 0.18) / 0.82)) ** 3;
  if (!sequence && p < 0.18) {
    for (let i = 0; i < 10; i++) dot(240, 240 - (120 * p) / 0.18 + i * 4, 4 - i * 0.38, "#ffd082");
    return;
  }
  (draft ? [...strokes, draft] : strokes).forEach((path, k) => {
    const color = colors[k % 3];
    const count = sequence ? Math.floor(clamp(p * 3 - k) * path.length) : path.length;
    for (let i = 0; i < count; i++) {
      const [x, y] = path[i];
      const px = 240 + (x - 240) * expand,
        py = 120 + (y - 120) * expand;
      dot(px, py, 5, color + "24");
      dot(px, py, 1.7, color);
      if (i % 4 === 0) {
        const a = i * 37,
          r = 4 + Math.sin(i) * 3 + 24 * Math.sin(p * Math.PI);
        dot(px + r * Math.cos(a), py + r * Math.sin(a), 1.1, "#fffbca");
      }
    }
  });
}
function update() {
  if (sequence) scrub.value = Math.round(progress * 100);
  else undo.disabled = !!frame || !strokes.length;
  play.disabled = !!frame || !strokes.length;
  if (!frame) status.textContent = sequence ? scrub.value + "%" : t("笔画 ", "Strokes ") + strokes.length;
}
const scrub =
  sequence &&
  slider(t("逐笔进度", "Stroke progress"), 100, 100, (n) => {
    cancelAnimationFrame(frame);
    frame = 0;
    paint((progress = n / 100));
    update();
  });
const undo =
  !sequence &&
  button(t("撤销", "Undo"), () => {
    strokes.pop();
    paint();
    update();
  });
if (!sequence) {
  button(t("示例", "Sample"), () => {
    if (!frame && !draft) {
      strokes.push(trails[strokes.length % 3]);
      paint();
      update();
    }
  });
  drag(
    ctx.canvas,
    (x, y) => {
      if (frame) return false;
      draft = [[x * 480, y * 240]];
      paint();
    },
    (x, y) => {
      const [a, b] = draft.at(-1);
      const dx = clamp(x) * 480 - a,
        dy = clamp(y) * 240 - b;
      const n = Math.ceil(Math.hypot(dx, dy) / 2);
      for (let i = 1; i <= n; i++) draft.push([a + (dx * i) / n, b + (dy * i) / n]);
      paint();
    },
    (ok) => {
      if (ok) strokes.push(draft);
      draft = null;
      paint();
      update();
    },
  );
}
const play = button(sequence ? t("重播", "Replay") : t("发射", "Launch"), () => {
  if (draft) return;
  const start = performance.now();
  function tick(now) {
    progress = reduced.matches ? 1 : clamp((now - start) / (sequence ? 3000 : 1400));
    paint(progress);
    frame = progress < 1 ? requestAnimationFrame(tick) : 0;
    update();
    if (!frame && !sequence) play.textContent = t("再次发射", "Again");
  }
  tick(start);
});
paint();
update();
