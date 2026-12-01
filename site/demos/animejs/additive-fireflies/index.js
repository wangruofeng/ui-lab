import '../example-locale.js';
import { animate, createTimer, utils } from '../anime.esm.min.js';

const $animationWrapper = /** @type {HTMLElement} */ (document.querySelector('#animation-wrapper'));
const $circle = /** @type {HTMLElement} */ (document.querySelector('#circle'));
const rows = 15;
const pointer = { x: 0, y: 0, isDown: false };
let baseRadius, activeRadius;
function measure() {
  baseRadius = $circle.offsetWidth / 1.85;
  activeRadius = $circle.offsetWidth / .75;
}
measure();
window.addEventListener('resize', measure);

function animateParticule($el) {
  createTimer({
    frameRate: 4,
    onUpdate: () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = pointer.isDown ? activeRadius : baseRadius;
      animate($el, {
        x: { to: (Math.cos(angle) * radius) + pointer.x, duration: () => utils.random(1000, 2000) },
        y: { to: (Math.sin(angle) * radius) + pointer.y, duration: () => utils.random(1000, 2000) },
        backgroundColor: '#FF0000',
        scale: .5 + utils.random(.1, 1, 2),
        duration: () => utils.random(1000, 1500),
        ease: `inOut(${utils.random(1, 5)})`,
        composition: 'blend'
      });
    }
  })
}

function move(x, y) {
  pointer.x = utils.clamp(x, -innerWidth / 2, innerWidth / 2);
  pointer.y = utils.clamp(y, -innerHeight / 2, innerHeight / 2);
  utils.set($circle, { translateX: pointer.x, translateY: pointer.y });
}

function press(down) {
  if (pointer.isDown === down) return;
  pointer.isDown = down;
  animate($circle, {
    scale: down ? .5 : 1, opacity: down ? 1 : .3,
    filter: down ? 'saturate(1.25)' : 'saturate(1)',
  });
}

const stage = document.body;
stage.addEventListener('pointermove', e => move(e.clientX - innerWidth / 2, e.clientY - innerHeight / 2));
stage.addEventListener('pointerdown', e => {
  stage.setPointerCapture(e.pointerId);
  move(e.clientX - innerWidth / 2, e.clientY - innerHeight / 2);
  press(true);
});
stage.addEventListener('lostpointercapture', () => press(false));
const directions = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] };
stage.addEventListener('keydown', e => {
  if (e.code === 'Space') {
    e.preventDefault();
    press(true);
  } else if (directions[e.key]) {
    e.preventDefault();
    const [dx, dy] = directions[e.key];
    move(pointer.x + dx, pointer.y + dy);
  }
});
stage.addEventListener('keyup', e => { if (e.code === 'Space') press(false); });
window.addEventListener('blur', () => press(false));

const colors = ['red-1', 'corail-1', 'orange-1'];

for (let i = 0; i < (rows * rows); i++) {
  const $particle = document.createElement('div');
  $particle.classList.add('particle');
  utils.set($particle, { color: `var(--${colors[utils.random(0, colors.length - 1)]})` });
  $animationWrapper.appendChild($particle);
  animateParticule($particle);
}
