import { canvas, ctx, label, fill } from "../drawing.js";
import { english } from "../canvas-input.js";

label("通过点距和偏移改变点阵", "Change dot spacing and offset");
canvas.style.width = "min(100%, 300px)";
const controls = document.createElement("div");
controls.style.cssText = "width:min(90%, 300px);color:white;font:13px system-ui";
canvas.after(controls);
function range(name, min, max, value) {
  const row = document.createElement("label");
  row.style.cssText = "display:grid;grid-template-columns:60px 1fr 36px;align-items:center;gap:6px;height:30px";
  row.innerHTML = name + '<input type="range"><output></output>';
  controls.append(row);
  const input = row.querySelector("input");
  Object.assign(input, { min, max, value });
  input.oninput = draw;
  return input;
}
const gap = range(english ? "Spacing" : "点距", 2, 40, 20);
const offset = range(english ? "Offset" : "偏移", 0, 1000, 0);
const table = Float32Array.from({ length: 32 * 32 }, () => Math.random());
function sample(x, y) {
  const i = Math.floor(x), j = Math.floor(y), k = i + j * 32;
  const mix = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
  return mix(mix(table[k], table[k + 1], x - i), mix(table[k + 32], table[k + 33], x - i), y - j);
}
function draw() {
  for (const slider of [gap, offset]) slider.nextElementSibling.value = slider.value;
  const step = gap.valueAsNumber, shift = offset.valueAsNumber;
  fill("white");
  ctx.fillStyle = "black";
  ctx.beginPath();
  for (let y = step / 2; y < 400; y += step) {
    for (let x = step / 2; x < 400; x += step) {
      const radius = sample(.015 * (x + shift), .02 * (y + shift)) * step / 2;
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
    }
  }
  ctx.fill();
}
draw();
