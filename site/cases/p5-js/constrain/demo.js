import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
labelCanvas(canvas, "把指针移出粉色区域，再沿外侧斜向移动。", "Move beyond the pink area and travel diagonally along its outside edge.");

followPointer(canvas, ({ x, y }) => {
  ctx.fillStyle = "#e6e6e6";
  ctx.fillRect(0, 0, 720, 400);
  ctx.fillStyle = "#ed225d";
  ctx.fillRect(100, 100, 520, 200);
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(Math.min(596, Math.max(124, x)), Math.min(276, Math.max(124, y)), 24, 0, Math.PI * 2);
  ctx.fill();
});
