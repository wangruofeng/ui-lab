import { canvas, ctx, reduced, label, fill, disk, loop } from "../drawing.js";
import { followPointer } from "../canvas-input.js";

label("沿灰色边界移动指针", "Move across the gray boundary");
let target;
function draw() {
  fill(reduced ? "black" : "#0000000c");
  disk(target.x, target.y, 30, "white");
  ctx.save();
  ctx.beginPath();
  ctx.rect(150, 75, 405, 250);
  ctx.clip();
  fill("#333");
  disk(target.x, target.y, 30, null, "white");
  ctx.restore();
}
fill("black");
followPointer(canvas, p => {
  target = p;
  draw();
});
loop(draw);
