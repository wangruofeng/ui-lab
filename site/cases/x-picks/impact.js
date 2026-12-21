import { button, canvas, clamp, drag, id, slider, status, t } from "./common.js";
const contact = id === "contact";
const ctx = canvas(t("剩余比例", "Remaining amount"));
let remaining = 100,
  position = 10;
const inside = (x) => x >= 40 && x <= 60;
function move(x) {
  if (!inside(position) && (inside(x) || (position < 40 && x > 60) || (position > 60 && x < 40)))
    remaining = Math.max(0, remaining - 20);
  position = x;
  range.value = x;
  paint();
}
const range = contact && slider(t("位置", "Position"), 100, position, move);
if (contact) {
  const slide = (x) => move(Math.round(clamp((x * 480 - 40) / 400) * 100));
  drag(ctx.canvas, slide, slide);
} else ctx.canvas.style.cursor = "default";
const deduct =
  !contact &&
  button(t("扣减 25%", "Deduct 25%"), () => {
    remaining -= 25;
    paint();
  });
button(t("重置", "Reset"), () => {
  remaining = 100;
  position = 10;
  if (contact) range.value = position;
  paint();
});
function rect(x, y, w, h, color) {
  if (!w) return;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(10, w / 2));
  ctx.fill();
}
function label(text, x, y, size = 17) {
  ctx.fillStyle = "#213555";
  ctx.font = "600 " + size + "px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}
function paint() {
  ctx.fillStyle = "#fafbff";
  ctx.fillRect(0, 0, 480, 240);
  if (contact) {
    rect(40, 45, 400, 10, "#e1e8f4");
    rect(40, 45, remaining * 4, 10, "#3570da");
    label(t("剩余 ", "Remaining ") + remaining + "%", 240, 32);
    rect(200, 82, 80, 112, inside(position) ? "#ffba80" : "#ffe3cd");
    rect(40, 135, 400, 6, "#cad4e3");
    rect(24 + position * 4, 122, 32, 32, "#174dae");
    label(t("接触区", "Contact"), 240, 218);
    status.textContent =
      (inside(position) ? t("区内", "Inside") : t("区外", "Outside")) +
      " · " +
      t("剩余 ", "Left ") +
      remaining +
      "%";
  } else {
    for (const [x, shrink] of [
      [30, false],
      [270, true],
    ]) {
      label(shrink ? t("数字与形状", "Value + shape") : t("仅数字", "Value only"), x + 90, 45);
      rect(x, 78, 180, 76, "#e3eaf5");
      rect(x, 78, shrink ? remaining * 1.8 : 180, 76, "#366de1");
      label(remaining + "%", x + 90, 205, 29);
    }
    deduct.disabled = remaining === 0;
    status.textContent = t("累计扣减 ", "Total deducted ") + (100 - remaining) + "%";
  }
}
paint();
