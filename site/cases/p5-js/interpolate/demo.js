import { canvas, reduced, label, fill, disk, loop } from "../drawing.js";
import { followPointer } from "../canvas-input.js";

label("移动指针引导圆点", "Move the pointer to guide the disk");
let x = 0, y = 0, target;
function draw() {
  x += (target.x - x) * (reduced ? 1 : .05);
  y += (target.y - y) * (reduced ? 1 : .05);
  fill("#333");
  disk(x, y, 33, "white");
}
followPointer(canvas, p => {
  target = p;
  if (reduced) draw();
});
draw();
loop(draw);
