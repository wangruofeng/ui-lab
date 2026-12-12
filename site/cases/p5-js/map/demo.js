import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
labelCanvas(canvas, "先横向扫过画布，再垂直向下移动。", "Sweep horizontally, then move straight down.");

followPointer(canvas, ({ x, y }) => {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 720, 400);
  ctx.fillStyle = "hsl(" + x / 2 + " 78.261% 54%)";
  ctx.beginPath();
  ctx.arc(360, 200, 10 + y * 0.35, 0, Math.PI * 2);
  ctx.fill();
});
