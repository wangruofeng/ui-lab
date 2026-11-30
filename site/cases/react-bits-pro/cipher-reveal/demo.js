import { get, reduced, setup, letters, ranks } from "../type-stage.js";
const headline = document.querySelector(".cipher");
let cells, starts, frame, timer, visible = false;
function finish(cell) {
  cell.dataset.display = cell.textContent;
  cell.style.removeProperty("--opacity");
}
function tick(now) {
  clearTimeout(timer);
  let pending = false;
  cells.forEach((cell,i) => {
    const age = now-starts[i];
    const span = Number(get("scramble").value)*1000;
    if (reduced.matches || age >= span) { finish(cell); return; }
    pending = true;
    cell.style.setProperty("--opacity",get("opacity").value);
    const step = Math.floor(Math.max(0,age)*Number(get("rate").value)/1000);
    const code = 97+(step*7+i*13)%26;
    const glyph = String.fromCharCode(code);
    cell.dataset.display = age < 0 && get("start").value === "blank" ? "" : cell.textContent === cell.textContent.toUpperCase() ? glyph.toUpperCase() : glyph;
  });
  if (pending && visible) frame = requestAnimationFrame(tick);
  else if (visible && get("loop").checked && !reduced.matches) timer = setTimeout(replay,5000);
}
function replay() {
  cancelAnimationFrame(frame);
  const order = ranks(cells.length,get("order").value);
  const spread = Math.max(0,get("duration").value-get("scramble").value)*1000;
  const start = performance.now();
  starts = order.map(rank => start+rank*spread/Math.max(1,...order));
  tick(start);
}
setup(() => {
  cells = letters(headline,get("text").value,(cell,char) => { cell.textContent = char; });
  replay();
},replay);
headline.onpointerenter = () => { if (get("hover").value === "replay") replay(); };
headline.onpointermove = event => {
  if (get("hover").value !== "trail" || reduced.matches) return;
  const now = performance.now();
  const radius = parseFloat(getComputedStyle(headline).fontSize)*.6;
  cells.forEach((cell,i) => {
    const box = cell.getBoundingClientRect();
    if (Math.hypot(event.clientX-box.x-box.width/2,event.clientY-box.y-box.height/2)<radius) starts[i] = now;
  });
  cancelAnimationFrame(frame);
  tick(now);
};
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) replay();
  else { cancelAnimationFrame(frame); clearTimeout(timer); }
}).observe(headline);
