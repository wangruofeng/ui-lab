import { canvas, ctx, label, fill } from "../drawing.js";
import { followPointer } from "../canvas-input.js";

label("左右移动改变三角形数量", "Move horizontally to change the triangle count");
followPointer(canvas, ({ x }) => {
  const count = Math.round(6 + 54 * Math.min(1, Math.max(0, x / canvas.width)));
  fill("black");
  ctx.font = "16px system-ui";
  ctx.fillStyle = "white";
  ctx.fillText("pointCount: " + count, 20, 32);
  for (let i = 0; i < count * 2; i++) {
    ctx.beginPath();
    for (let j = i; j <= i + 2; j++) {
      const angle = j * Math.PI / count;
      const r = j % 2 ? 100 : 150;
      ctx.lineTo(360 + r * Math.cos(angle), 200 + r * Math.sin(angle));
    }
    ctx.closePath();
    ctx.fillStyle = "hsl(" + (i * 180 / count) + " 100% 50%)";
    ctx.fill();
    ctx.stroke();
  }
});
