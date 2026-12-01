import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
labelCanvas(canvas, "左右移动指针、触摸或按左右方向键，改变彩色树枝的分叉角度。", "Move horizontally, touch, or use the left and right arrows to change the branching angle.");
ctx.lineCap = "round";

function branch(x, y, length, heading, spread, level) {
  const tipX = x + length * Math.sin(heading);
  const tipY = y - length * Math.cos(heading);
  ctx.strokeStyle = `hsl(${Math.max(0, level) * 25} 100% 50%)`;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(tipX, tipY);
  ctx.stroke();
  const next = length * 0.66;
  if (next > 2) {
    branch(tipX, tipY, next, heading - spread, spread, level + 1);
    branch(tipX, tipY, next, heading + spread, spread, level + 1);
  }
}

followPointer(canvas, ({ x }) => {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  branch(canvas.width / 2, canvas.height, 120, 0, Math.min(1, x / canvas.width) * Math.PI / 2, -1);
});
