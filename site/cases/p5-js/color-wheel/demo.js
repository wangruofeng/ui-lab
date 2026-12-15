import { canvas, ctx, label, fill, disk } from "../drawing.js";
import { followPointer } from "../canvas-input.js";

label("移动指针旋转起始色相", "Move to rotate the starting hue");
followPointer(canvas, ({ x }) => {
  fill("white");
  ctx.font = "12px system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < 12; i++) {
    const dx = Math.cos(i * Math.PI / 6), dy = Math.sin(i * Math.PI / 6);
    const hue = (360 + i * 30 + Math.round(x * .9)) % 360;
    disk(200 + 150 * dx, 200 + 150 * dy, 25, "hsl(" + hue + " 74% 52%)");
    ctx.fillStyle = "black";
    ctx.fillText(hue + "°", 200 + 100 * dx, 200 + 100 * dy);
  }
});
