import { followPointer, labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
labelCanvas(canvas, "移动指针、触摸或使用方向键，让两只眼睛看向同一点。", "Move the pointer, touch, or use arrow keys to guide both eyes.");

function disc(x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.stroke();
}

followPointer(canvas, ({ x, y }) => {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (const eyeX of [150, 250]) {
    const direction = Math.atan2(y - 200, x - eyeX);
    disc(eyeX, 200, 25, "white");
    disc(eyeX + 12.5 * Math.cos(direction), 200 + 12.5 * Math.sin(direction), 12.5, "black");
  }
});
