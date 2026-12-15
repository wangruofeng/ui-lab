import { canvas, ctx, label, activate } from "../drawing.js";

label("点击以选中位置为中心放大，五次后复位", "Click to zoom in. The fifth click resets the view");
const { width, height } = canvas;
const bitmap = ctx.createImageData(width, height);
let cx = 0, cy = 0, zoom = 0;
const unit = () => 4 / (width * 2 ** zoom);
function draw() {
  const step = unit();
  let offset = 0;
  for (let row = 0; row < height; row++) {
    const y = cy + (row - height / 2) * step;
    for (let col = 0; col < width; col++) {
      const x = cx + (col - width / 2) * step;
      let a = x, b = y, n = 0;
      while (n < 100 && a * a * a * a + b * b * b * b <= 256) {
        const next = a * a - b * b + x;
        b = 2 * a * b + y;
        a = next;
        n++;
      }
      const mix = Math.sqrt(n / 100);
      bitmap.data[offset++] = n === 100 ? 0 : 47 + mix * 208;
      bitmap.data[offset++] = n === 100 ? 0 : 68 + mix * 187;
      bitmap.data[offset++] = n === 100 ? 0 : 159 - mix * 31;
      bitmap.data[offset++] = 255;
    }
  }
  ctx.putImageData(bitmap, 0, 0);
}
activate(({ x, y }) => {
  cx += (x - width / 2) * unit();
  cy += (y - height / 2) * unit();
  if (++zoom > 4) cx = cy = zoom = 0;
  draw();
});
draw();
