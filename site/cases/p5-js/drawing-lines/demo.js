// Independent Canvas 2D implementation of the Drawing Lines drawing behavior. See p5-js-examples-LICENSE.txt.
import { bindStrokes, localizeCanvas } from "../strokes.js";

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
context.fillRect(0, 0, canvas.width, canvas.height);
context.lineWidth = 10;
context.lineCap = "round";
let previous;

localizeCanvas(canvas, "在黑色画布上绘制彩色线条", "Draw colored lines on the black canvas.");
bindStrokes(canvas, point => { previous = point; }, point => {
  // As with p5 colorMode(HSB), out-of-range hue is clamped before conversion.
  const hue = Math.max(0, Math.min(360, point.x - point.y));
  context.strokeStyle = `hsl(${hue} 81.82% 49.5%)`;
  context.beginPath();
  context.moveTo(previous.x, previous.y);
  context.lineTo(point.x, point.y);
  context.stroke();
  previous = point;
});
