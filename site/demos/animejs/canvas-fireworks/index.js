// Adapted from Julian Garnier's v2.2.0 Canvas fireworks example (MIT).
import '../example-locale.js';
import { animate, utils } from '../anime.esm.min.js';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const colors = ['#FF1461', '#18FF92', '#5A87FF', '#FBF38C'];
const bursts = new Set();
let frame = 0;

function resize() {
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = Math.round(canvas.clientWidth * scale);
  canvas.height = Math.round(canvas.clientHeight * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function draw() {
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  for (const { particles, ring } of bursts) {
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    if (ring.alpha > 0) {
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.lineWidth = ring.width;
      ctx.strokeStyle = 'rgba(255,255,255,' + ring.alpha + ')';
      ctx.stroke();
    }
  }
  frame = bursts.size ? requestAnimationFrame(draw) : 0;
}

function launch(x, y) {
  const particles = Array.from({ length: 40 }, () => {
    const angle = utils.random(0, 360) * Math.PI / 180;
    const distance = utils.random(50, 180);
    return {
      x, y, radius: utils.random(16, 32), color: utils.randomPick(colors),
      endX: x + Math.cos(angle) * distance, endY: y + Math.sin(angle) * distance,
    };
  });
  const ring = { x, y, radius: .1, width: 6, alpha: .5 };
  const burst = { particles, ring };
  bursts.add(burst);
  const sparks = animate(particles, {
    x: p => p.endX, y: p => p.endY, radius: .1,
    duration: utils.random(1200, 1800), ease: 'outExpo',
  });
  const ripple = animate(ring, {
    radius: utils.random(80, 160), width: 0,
    alpha: { to: 0, duration: utils.random(600, 800), ease: 'linear' },
    duration: utils.random(1200, 1800), ease: 'outExpo',
  });
  Promise.all([sparks, ripple]).then(() => bursts.delete(burst));
  if (!frame) frame = requestAnimationFrame(draw);
}

resize();
window.addEventListener('resize', resize);
function autoLaunch() {
  launch(canvas.clientWidth / 2 + utils.random(-50, 50), canvas.clientHeight / 2 + utils.random(-50, 50));
}
autoLaunch();
const autoplay = setInterval(autoLaunch, 200);
const trigger = document.querySelector('button');
trigger.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  clearInterval(autoplay);
  launch(event.clientX, event.clientY);
});
trigger.addEventListener('click', event => {
  if (event.detail !== 0) return;
  clearInterval(autoplay);
  launch(canvas.clientWidth / 2, canvas.clientHeight / 2);
});
