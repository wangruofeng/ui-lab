import '../example-locale.js';
import { animate, createDraggable, eases, utils } from '../anime.esm.min.js';

const list = [];
const snap = 60;
let bodySticky;

utils.$('#onsnap-callback .draggable').forEach(($listItem, itemIndex) => {
  const draggable = createDraggable($listItem, {
    container: '#onsnap-callback',
    x: false,
    containerPadding: 10,
    snap,
    onGrab: self => {
      animate(self.$target, { scale: 1.05, duration: 350 });
      bodySticky = utils.set(document.scrollingElement, { position: 'sticky' }) // Hack for Safari mobile
    },
    onRelease: self => {
      animate(self.$target, { scale: 1.00, duration: 450 });
      bodySticky.revert();
    },
    onSnap: self => {
      const fromIndex = list.indexOf(self);
      const toIndex = utils.round(0).clamp(0, list.length - 1)(self.destY / snap);
      if (toIndex !== fromIndex) {
        list.splice(fromIndex, 1);
        list.splice(toIndex, 0, self);
        list.forEach((item, i) => {
          if (i !== toIndex) {
            animate(item, {
              y: i * snap,
              duration: 750,
              ease: eases.outElastic(.8, 1)
            });
          }
        });
      }
    }
  });
  draggable.y = itemIndex * snap;
  utils.set($listItem, { willChange: 'transform', z: 10 });
  list.push(draggable);
  $listItem.tabIndex = 0;
  $listItem.setAttribute('aria-label', document.documentElement.lang === 'zh-CN' ? `条目 ${itemIndex + 1}，上下方向键移动` : `Item ${itemIndex + 1}, use arrow keys to move`);
  $listItem.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const from = list.indexOf(draggable);
    const to = utils.clamp(from + (e.key === 'ArrowUp' ? -1 : 1), 0, list.length - 1);
    if (from === to) return;
    list.splice(from, 1);
    list.splice(to, 0, draggable);
    list.forEach((item, i) => { item.y = i * snap; });
    $listItem.scrollIntoView({ block: 'nearest' });
  });
});

utils.set('#onsnap-callback .list', { height: `${list.length * snap - 10}` });
