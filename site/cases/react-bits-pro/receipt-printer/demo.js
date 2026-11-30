import "../demo-locale.js";

const paper = document.querySelector(".paper");
const tear = document.querySelector("#tear");
const auto = document.querySelector("#auto");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let order = 4821;
let visible = false;
let ready = false;
let touch = null;
let timer;
function nextTear() {
  clearTimeout(timer);
  if (ready && visible && auto.checked && !reduced.matches && !touch)
    timer = setTimeout(detach, 2600);
}
async function print() {
  paper.querySelector("b").textContent = order;
  const bits = order.toString(2);
  const stripes = Array.from(bits.repeat(4), (bit,i) => (bit === "1" ? "#25252a" : "transparent") + " " + i*2+"px "+(i+1)*2+"px");
  paper.querySelector(".barcode").style.background = "repeating-linear-gradient(90deg,"+stripes.join(",")+")";
  await paper.animate([{transform:"translateY(102%)"},{transform:"translateY(0)"}], {duration:reduced.matches ? 0 : 950,easing:"ease-out"}).finished;
  ready = true;
  tear.disabled = false;
  nextTear();
}
async function detach() {
  if (!ready) return;
  ready = false;
  tear.disabled = true;
  clearTimeout(timer);
  await paper.animate([{transform:getComputedStyle(paper).transform,opacity:1},{transform:"translateY(-80%) rotate(-7deg)",opacity:0}], {duration:reduced.matches ? 0 : 260}).finished;
  paper.style.removeProperty("--pull");
  order++;
  print();
}
tear.disabled = true;
tear.onclick = detach;
auto.onchange = reduced.onchange = nextTear;
paper.onpointerdown = event => {
  if (!ready || touch || event.button !== 0) return;
  clearTimeout(timer);
  touch = {id:event.pointerId,y:event.clientY,time:performance.now()};
  paper.setPointerCapture(event.pointerId);
};
paper.onpointermove = event => {
  if (event.pointerId === touch?.id) paper.style.setProperty("--pull",Math.min(0,Math.max(-50,(event.clientY-touch.y)*.48))+"px");
};
paper.onpointerup = event => {
  if (event.pointerId !== touch?.id) return;
  const distance = touch.y-event.clientY;
  const elapsed = performance.now()-touch.time;
  touch = null;
  if (distance > 55 || (distance > 22 && elapsed < 160)) detach();
  else { paper.style.removeProperty("--pull"); nextTear(); }
};
paper.onlostpointercapture = () => {
  if (touch) { touch = null; paper.style.removeProperty("--pull"); nextTear(); }
};
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; nextTear(); }).observe(paper.parentElement);
print();
