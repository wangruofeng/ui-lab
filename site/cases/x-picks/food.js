import { canvas, drag, button, status, t, id, clamp } from "./common.js";
const stack = id === "assemble";
const ctx = canvas(t("料理台", "Prep board"));
let level, progress, start, pos, served;
function oval(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
}
function layer(i, x, y) {
  const colors = [
    ["#cf913b", "#ffc968"],
    ["#367650", "#8ac465"],
    ["#bd4630", "#ff7951"],
  ][i];
  oval(x, y + 14, 78, 28, colors[0]);
  oval(x, y, 78, 30, colors[1]);
  for (let j = -2; j <= 2; j++) oval(x + j * 23, y + Math.sin(j * 4) * 11, 6, 2, "#fff8d790");
}
function paint() {
  ctx.fillStyle = "#fff2dc";
  ctx.fillRect(0, 0, 480, 240);
  oval(240, 178, 135, 52, "#e2cbaa");
  oval(240, 171, 135, 52, "white");
  oval(240, 171, 110, 39, "#f2ebe1");
  if (stack) {
    for (let i = 0; i < level; i++) layer(i, 240, 165 - i * 25);
    if (level < 3) layer(level, ...pos);
    if (served) {
      ctx.fillStyle = "#276344";
      ctx.font = "bold 20px system-ui";
      ctx.textAlign = "center";
      ctx.fillText(t("请享用", "Bon appétit"), 240, 54);
    }
  } else {
    const y = 91 + progress * 68;
    oval(240, y, 59 + progress * 45, 57 - progress * 33, "#df9032");
    oval(240, y - 8, 58 + progress * 44, 56 - progress * 34, "#ffca64");
    oval(220, y - 28 + progress * 15, 17, 5, "#ffe5a6");
    ctx.fillStyle = "#ae5a34";
    ctx.fillRect(65, 142, 35, 3);
    ctx.fillRect(380, 142, 35, 3);
  }
  status.textContent = stack
    ? served
      ? t("已出餐", "Served")
      : level + " / 3 · " + t("拖到盘中", "Drop onto plate")
    : level
      ? t("定形完成", "Shape set")
      : t("向下拖至刻线", "Drag down to the marks") + " · " + Math.round(progress * 100) + "%";
  action.disabled = served || (!stack && level === 1);
  if (stack) action.textContent = level === 3 ? t("出餐", "Serve") : t("放一层", "Add layer");
}
function reset() {
  level = progress = 0;
  served = false;
  pos = [240, 46];
  start = null;
  paint();
}
const action = button(t("按到底", "Press fully"), () => {
  if (start != null) return;
  if (stack && level === 3) served = true;
  else {
    level++;
    progress = 1;
  }
  paint();
});
button(t("重置", "Reset"), reset);
drag(
  ctx.canvas,
  (x, y) => {
    if (level >= (stack ? 3 : 1) || Math.abs(x - 0.5) > 0.17 || Math.abs(y * 240 - (stack ? 46 : 91)) > 56)
      return false;
    start = y;
  },
  (x, y) => {
    if (start == null) return;
    if (stack) pos = [480 * x, 240 * y];
    else progress = clamp((y - start) * 3);
    paint();
  },
  (ok, x, y) => {
    if (start == null) return;
    const hit = stack
      ? Math.hypot(((x - 0.5) * 480) / 130, (y * 240 - 171) / 60) <= 1
      : (y - start) * 3 >= 0.75;
    if (ok && hit) level++;
    progress = !stack && level ? 1 : 0;
    pos = [240, 46];
    start = null;
    paint();
  },
);
reset();
