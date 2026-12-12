import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
labelCanvas(canvas, "左右移动指针，观察十条彩色曲线怎样展开、交叉再收拢。", "Sweep sideways to fan out and cross ten colored curves.");

followPointer(canvas, ({ x }) => {
  ctx.fillStyle = "#0d0d0d";
  ctx.fillRect(0, 0, 720, 400);
  ctx.lineWidth = 2;
  for (let line = 0; line < 10; line++) {
    ctx.strokeStyle = "hsl(" + (10 + line * 20) + " 33.333% 45%)";
    ctx.beginPath();
    ctx.moveTo(x - line * 10, line * 20);
    ctx.bezierCurveTo(410, 20, 440, 300, 240 - line * 1.25, 300 + line * 2.5);
    ctx.stroke();
  }
});
