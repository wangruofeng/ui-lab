import { ctx, label, activate } from "../drawing.js";

label("点击切换色相与 RGB 插值", "Click to switch between hue and RGB interpolation");
let rgb = false;
function draw() {
  for (let i = 0; i < 12; i++) {
    const t = i / 12, v = 1 - .8 * t, s = .9 - .1 * t;
    const l = v * (1 - s / 2);
    ctx.fillStyle = rgb
      ? "rgb(" + (102 - t * 85) + " " + (255 - t * 245) + " " + (26 + t * 25) + ")"
      : "hsl(" + (100 + t * 150) + " " + (100 * (v - l) / Math.min(l, 1 - l)) + "% " + (100 * l) + "%)";
    ctx.fillRect(0, Math.floor(i * 400 / 12), 400, 34);
  }
  ctx.font = "12px system-ui";
  for (const [text, y] of [["Color A", 5], ["Color B", 372], [rgb ? "RGB" : "HSB", 5]]) {
    const x = text.length === 3 ? 335 : 5;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.roundRect(x, y, 60, 23, 5);
    ctx.fill();
    ctx.fillStyle = "black";
    ctx.fillText(text, x + 9, y + 16);
  }
}
activate(() => {
  rgb = !rgb;
  draw();
});
draw();
