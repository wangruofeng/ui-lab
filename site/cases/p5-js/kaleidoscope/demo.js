import { bindStrokes, localizeCanvas } from "../strokes.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#323232";
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.translate(canvas.width / 2, canvas.height / 2);
ctx.strokeStyle = "white";
ctx.lineWidth = 3;
ctx.lineCap = "round";
let previous;

localizeCanvas(canvas, "在六个扇区同步绘制镜像笔迹", "Draw mirrored lines in six sectors.");
bindStrokes(canvas, point => { previous = point; }, point => {
  if (point.x > 0 && point.x < canvas.width && point.y > 0 && point.y < canvas.height) {
    ctx.save();
    ctx.beginPath();
    for (let sector = 0; sector < 6; sector++) {
      for (const sign of [1, -1]) {
        ctx.moveTo(previous.x - canvas.width / 2, sign * (previous.y - canvas.height / 2));
        ctx.lineTo(point.x - canvas.width / 2, sign * (point.y - canvas.height / 2));
      }
      ctx.rotate(Math.PI / 3);
    }
    ctx.stroke();
    ctx.restore();
  }
  previous = point;
});
