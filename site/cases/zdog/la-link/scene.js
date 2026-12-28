// Metafizzy · MIT · /licenses/zdog.txt
// https://github.com/metafizzy/zdog-demos/tree/master/demo/la-link
const { TAU } = Zdog;
const skinTone = '#FEA';
const amber = '#FB2';
const brown = '#832';
let spinFrame;

const illo = new Zdog.Illustration({
  element: '.zdog-canvas',
  dragRotate: true,
  resize: 'fullscreen',
  onDragStart() {
    cancelAnimationFrame(spinFrame);
  },
  onResize(width, height) {
    this.zoom = Math.max(1, Math.floor(Math.min(width, height) / 128));
    this.updateRenderGraph();
  },
  onDragMove() {
    this.updateRenderGraph();
  },
});

const head = new Zdog.Anchor({ addTo: illo });
new Zdog.Hemisphere({
  addTo: head, diameter: 38, rotate: { x: -TAU / 8 },
  color: skinTone, backface: amber, stroke: false,
});

const side = new Zdog.Anchor({ addTo: head });
const eye = new Zdog.Ellipse({
  addTo: side, width: 3, height: 8,
  translate: { x: -6, y: 2, z: 18 },
  color: '#222', fill: true, backface: false,
});
new Zdog.Shape({
  addTo: eye,
  path: [
    { x: -3, y: -1, z: -1 },
    { arc: [{ x: -2, y: -3 }, { x: 3, y: 0.5 }] },
  ],
  color: brown, translate: { x: -1, y: -6 }, fill: true,
});

// Mouth
new Zdog.Shape({
  addTo: head,
  path: [{ x: -3 }, { arc: [{ y: -2, z: 1 }, { x: 3 }] }],
  closed: false, translate: { y: 11, z: 15 }, color: brown,
});

// Front locks
new Zdog.Shape({
  addTo: head,
  path: [
    { x: 0 },
    { arc: [{ x: -12, y: -4, z: 4 }, { x: -24, y: 6, z: -4 }] },
    { arc: [{ x: -12, y: -8, z: -2 }, { x: 0, y: -4, z: -4 }] },
  ],
  translate: { x: 4, y: -16, z: 19 },
  fill: true, color: amber, stroke: 12,
});
new Zdog.Shape({
  addTo: head,
  path: [
    { y: 0 },
    { arc: [{ x: 4, y: 0, z: 2 }, { x: 10, y: 14, z: -6 }] },
    { arc: [{ x: 4, y: 0, z: -4 }, { y: -2, z: -4 }] },
  ],
  translate: { x: 12, y: -15, z: 15 },
  fill: true, color: amber, stroke: 10,
});

// Ear and side hair
new Zdog.Shape({
  addTo: side,
  path: [
    { x: 0 },
    { arc: [{ x: -2, y: -2 }, { x: -4, y: -1 }] },
    { arc: [{ x: -2, y: 4 }, { x: 0, y: 4, z: -4 }] },
  ],
  scale: { x: 3 }, translate: { x: -18, y: 2, z: 2 },
  rotate: { y: TAU / 8 }, color: skinTone, stroke: 4, fill: true,
});
new Zdog.Shape({
  addTo: side,
  path: [{ y: 0 }, { arc: [{ y: 6 }, { x: -1, y: 16, z: -2 }] }],
  closed: false, translate: { x: -19, z: 5 }, stroke: 6, color: amber,
});
new Zdog.Shape({
  addTo: side,
  path: [{ x: -1 }, { arc: [{ x: -1, y: -1 }, { x: 0, y: -1 }] }],
  closed: false, scale: { x: 14, y: 12 }, translate: { y: -8 },
  rotate: { x: -TAU / 32 }, color: amber, stroke: 20,
});
side.copyGraph({ scale: { x: -1 } });
illo.updateRenderGraph();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const start = performance.now();
  function spin(now) {
    const progress = Math.max(0, now - start) / 2500;
    illo.rotate.y = TAU * Zdog.easeInOut(progress % 1, 3);
    illo.updateRenderGraph();
    spinFrame = requestAnimationFrame(spin);
  }
  spinFrame = requestAnimationFrame(spin);
}
