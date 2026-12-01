// Independent Canvas 2D implementation of the Connected Particles drawing behavior. See p5-js-examples-LICENSE.txt.
import { bindStrokes, localizeCanvas } from "../strokes.js";

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const paths = new Set();
const frameDuration = 1000 / 60;
let current;
let previous;
let nextParticleTime;
let animationFrame;
let lastFrameTime;

function paint(time) {
  const step = Math.min(3, (time - lastFrameTime) / frameDuration);
  lastFrameTime = time;
  context.fillStyle = "black";
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (const path of paths) {
    for (const p of path) {
      if (!motion.matches) {
        p.x += p.vx * step;
        p.y += p.vy * step;
      }
      p.vx *= 0.95 ** step;
      p.vy *= 0.95 ** step;
    }
    for (let i = path.length - 1; i >= 0; i--) {
      const p = path[i];
      const alpha = Math.max(0, 1 - (time - p.born) / (300 * frameDuration));
      if (alpha === 0) {
        path.splice(i, 1);
        continue;
      }
      context.fillStyle = `hsl(${p.hue} 78.26% 54% / ${alpha})`;
      context.beginPath();
      context.arc(p.x, p.y, 12, 0, 2 * Math.PI);
      context.fill();
      const neighbor = path[i + 1];
      if (neighbor) {
        context.strokeStyle = `rgb(255 255 255 / ${alpha})`;
        context.beginPath();
        context.moveTo(p.x, p.y);
        context.lineTo(neighbor.x, neighbor.y);
        context.stroke();
      }
    }
    if (!path.length) paths.delete(path);
  }
  animationFrame = paths.size ? requestAnimationFrame(paint) : null;
}

function addParticle(point) {
  const time = performance.now();
  current.push({
    ...point, born: time, hue: (current.length * 30) % 360,
    vx: (point.x - previous.x) * 0.05, vy: (point.y - previous.y) * 0.05,
  });
  paths.add(current);
  previous = point;
  nextParticleTime = time + 5 * frameDuration;
  if (!animationFrame) {
    lastFrameTime = time;
    animationFrame = requestAnimationFrame(paint);
  }
}

context.fillRect(0, 0, canvas.width, canvas.height);
localizeCanvas(canvas, "画出连线的彩色粒子，松手后粒子逐渐消失", "Draw connected colored particles that drift and fade.");
bindStrokes(canvas, point => {
  current = [];
  previous = point;
  addParticle(point);
}, point => {
  if (performance.now() >= nextParticleTime) addParticle(point);
});
