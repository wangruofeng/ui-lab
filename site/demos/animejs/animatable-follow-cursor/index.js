import '../example-locale.js';
import {
  createAnimatable,
  utils,
  stagger,
} from '../anime.esm.min.js';

// Setup

const [ $particles ] = utils.$('.particles');
const rows = /** @type {Number} */(utils.get($particles, '--size', false));

let w = window.innerWidth;
let h = window.innerHeight;
let hw = w / 2;
let hh = h / 2;

for (let i = 0; i < (rows * rows); i++) {
  $particles.appendChild(document.createElement('div'));
}

// Animations

const duration = stagger(50, { ease: 'in(1)', from: 'center', grid: [rows, rows] });

const particles = createAnimatable('.particles div', {
  x: { duration }, // Register the prop as animatable
  y: { duration }, // Register the prop as animatable
  rotate: { unit: 'rad', duration: 0 }, // Register the prop to be set without animation
  ease: 'outElastic(.3, 1.4)',
});

/** @param {PointerEvent} e */
let cursorX = hw;
let cursorY = hh;
function follow(clientX, clientY) {
  cursorX = clientX;
  cursorY = clientY;
  particles.x(utils.mapRange(clientX, 0, w, -hw, hw));
  particles.y(utils.mapRange(clientY, 0, h, -hh, hh));
  particles.rotate(-Math.atan2(hw - clientX, hh - clientY));
}

window.onpointermove = event => follow(event.clientX, event.clientY);
const steps = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] };
window.addEventListener('keydown', event => {
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  follow(utils.clamp(cursorX + step[0], 0, w), utils.clamp(cursorY + step[1], 0, h));
});

// Responsive

window.onresize = () => {
  w = window.innerWidth;
  h = window.innerHeight;
  hw = w / 2;
  hh = h / 2;
}
