import { canvas, ctx, label, fill, disk, loop } from "../drawing.js";

label("按住画布或空格键绘制轨迹", "Hold the canvas or space bar to draw a trail");
fill("white");
ctx.fillStyle = "#808080";
ctx.fillRect(0, 0, 100, 400);
ctx.fillRect(300, 0, 100, 400);
ctx.lineWidth = 4;
let x = 200, y = 200, dx = 2, dy = 3, hue = 0;
function draw() {
  disk(x, y, 25, x < 100 || x > 300 ? "white" : "black", "hsl(" + hue + " 67% 54%)");
  if (x + dx < 25 || x + dx > 375) dx *= -1;
  if (y + dy < 25 || y + dy > 375) dy *= -1;
  x += dx;
  y += dy;
  hue = (hue + 1) % 360;
}
draw();
const play = loop(draw, false);
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId);
  play(true);
};
canvas.onlostpointercapture = canvas.onblur = () => play(false);
canvas.onkeydown = canvas.onkeyup = e => {
  if (e.key === " ") {
    e.preventDefault();
    if (!e.repeat) play(e.type === "keydown");
  }
};
