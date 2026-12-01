// Adapted from Julian Garnier's v3.2.2 follow-scroll timeline (MIT).
import '../example-locale.js';
import { createTimeline } from '../anime.esm.min.js';

const stage = document.querySelector('.stage');
const timeline = createTimeline({ autoplay: false, defaults: { duration: 1000, ease: 'inOutSine' } });
for (let index = 0; index < 14; index++) {
  const pane = document.createElement('div');
  pane.className = 'pane';
  pane.textContent = String(index + 1).padStart(2, '0');
  stage.append(pane);

  // Panels 2 and 4 already sit at viewport height when their entrances begin.
  const entrance = { y: ['0%', '-100%'], backgroundColor: ['#000000', '#ff1461'] };
  if (index === 1 || index === 3) {
    entrance.y = ['-100%', '-100%'];
    if (index === 1) entrance.x = ['100%', '0%'];
    else entrance.scale = [0, 1];
  }
  if (index === 2) entrance.y = ['-200%', '-100%'];
  if (index === 4) entrance.rotate = [-180, 0];
  timeline.add(pane, entrance, index * 500);
}

function syncScroll() {
  const travel = document.documentElement.scrollHeight - innerHeight;
  timeline.seek(timeline.duration * scrollY / travel);
}
window.addEventListener('scroll', syncScroll, { passive: true });
window.addEventListener('resize', syncScroll);
syncScroll();
