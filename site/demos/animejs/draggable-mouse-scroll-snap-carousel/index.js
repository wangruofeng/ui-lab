import '../example-locale.js';
import {
  createDraggable,
  utils,
} from '../anime.esm.min.js';

const carousel = {
  totalWidth: 0,
  itemWidth: 0,
  spacing: 0,
};

const [ $carousel ] = /** @type {Array<HTMLElement>} */(utils.$('.carousel'));
const carouselItems = /** @type {Array<HTMLElement>} */(utils.$('.carousel-item'));

const updateDimensions = () => {
  carousel.spacing = parseFloat(getComputedStyle(carouselItems[0]).marginLeft);
  carousel.totalWidth = carouselItems.reduce((total, $el) => {
    return total + $el.getBoundingClientRect().width + carousel.spacing;
  }, 0);
  carousel.itemWidth = carouselItems[0].getBoundingClientRect().width + carousel.spacing;
}

updateDimensions();

let wheelEnd;
let wheelStart;
const draggable = createDraggable($carousel, {
  trigger: document.body,
  container: () => [0, 0, 0, -carousel.totalWidth + $carousel.offsetWidth - carousel.spacing],
  x: { snap: () => carousel.itemWidth },
  y: false,
  onResize: () => updateDimensions(),
  onAfterResize: self => self.setX(utils.snap(self.x, self.snapX)),
  onGrab: () => {
    clearTimeout(wheelEnd);
    wheelStart = undefined;
  },
  releaseStiffness: 100,
  velocityMultiplier: 1.5,
  containerFriction: .5,
});

// A mouse can send one discrete notch where a trackpad sends a stream of pixels.
function boundedX(x) {
  return utils.clamp(x, draggable.containerBounds[3], draggable.containerBounds[1]);
}

function settleAt(x) {
  const target = boundedX(utils.snap(x, carousel.itemWidth));
  draggable.animate.translateX(target, 320, 'out(3)');
}

window.addEventListener('wheel', event => {
  if (event.ctrlKey || draggable.grabbed) return;
  event.preventDefault();
  const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 :
    event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerWidth : 1;
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  clearTimeout(wheelEnd);
  draggable.stop();
  wheelStart ??= draggable.x;
  draggable.x = boundedX(draggable.x - delta * unit);
  wheelEnd = setTimeout(() => {
    const distance = draggable.x - wheelStart;
    const startCard = utils.snap(wheelStart, carousel.itemWidth);
    let target = utils.snap(draggable.x, carousel.itemWidth);
    if (target === startCard && Math.abs(distance) >= 32) {
      target = startCard + Math.sign(distance) * carousel.itemWidth;
    }
    settleAt(target);
    wheelStart = undefined;
  }, 120);
}, { passive: false });

window.addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  clearTimeout(wheelEnd);
  draggable.stop();
  wheelStart = undefined;
  const direction = event.key === 'ArrowRight' ? -1 : 1;
  settleAt(draggable.x + direction * carousel.itemWidth);
});
