import { canvasPoint, labelCanvas } from "./canvas-input.js";

export const canvas = document.querySelector("canvas");
export const ctx = canvas.getContext("2d");
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const label = (zh, en) => labelCanvas(canvas, zh, en);
export function fill(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}
export function disk(x, y, r, color, outline) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  if (color) {
    ctx.fillStyle = color;
    ctx.fill();
  }
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.stroke();
  }
}
export function activate(action) {
  canvas.addEventListener("click", e => action(canvasPoint(canvas, e)));
  canvas.addEventListener("keydown", e => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!e.repeat) action({ x: canvas.width / 2, y: canvas.height / 2 });
  });
}

// Bound the simulation rate on high refresh displays and avoid catch-up on tab return.
export function loop(draw, running = !reduced, fps = 60) {
  let frame, last = 0;
  function tick(now) {
    if (now - last >= 1000 / fps - 1) {
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  if (running) frame = requestAnimationFrame(tick);
  return (play = !frame) => {
    cancelAnimationFrame(frame);
    frame = play ? requestAnimationFrame(tick) : 0;
  };
}
