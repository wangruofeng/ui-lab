import '../example-locale.js';
import { animate, createDraggable, utils } from '../anime.esm.min.js';

const carouselItems = utils.$('#map-props .carousel-item');
const itemAngle = 360 / carouselItems.length;

// Rotate each panel before translating along its own depth axis.
carouselItems.forEach((item, i) => item.style.setProperty('--angle', `${i * itemAngle}deg`));

const carousel = createDraggable('#map-props .carousel', {
  trigger: '#map-props',
  x: { mapTo: 'rotateY' },
  y: false,
  snap: itemAngle,
  dragSpeed: .4,
  releaseStiffness: 10,
  containerPadding: 10,
});

const [ $prev, $next ] = utils.$('.carousel-buttons .button');

const prev = e => {
  e.preventDefault();
  animate(carousel, { x: utils.snap(carousel.x + 40, itemAngle), duration: 500, ease: 'out(4)' });
}
const next = e => {
  e.preventDefault();
  animate(carousel, { x: utils.snap(carousel.x - 40, itemAngle), duration: 500, ease: 'out(4)' });
}

$prev.addEventListener('click', prev);
$next.addEventListener('click', next);
