import { t } from "../demo-locale.js";

const assetPath = "../../../assets/";
const spreads = [
  [t("山谷入口", "Into the valley"), t("沿草坡间的小径进入谷地。", "Follow the path between the grassy slopes."), "source-art/carousel/valley-trail.webp"],
  [t("河畔停留", "By the river"), t("从浅水边绕到河流转弯处。", "Follow the shallows to the bend in the river."), "source-art/carousel/riverside-camp.webp"],
  [t("高地环线", "Across the highland"), t("在开阔处沿环线折返。", "Take the loop back across the open highlands."), "source-art/carousel/highland-loop.webp"],
  [t("山脊眺望", "Over the ridge"), t("登上山脊，远处的峰线逐渐展开。", "Climb the ridge for a view of the distant summits."), "mountains.jpg"],
];
const book = document.querySelector(".book");
const left = document.querySelector("#left");
const right = document.querySelector("#right img");
const leaf = document.querySelector(".leaf");
const front = leaf.querySelector(".front");
const back = leaf.querySelector(".back");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const pageNumber = document.querySelector("#page-number");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let index = 0;
let turn;

function setCopy(panel, position) {
  panel.querySelector("span").textContent = String(position + 1).padStart(2, "0");
  panel.querySelector("h2").textContent = spreads[position][0];
  panel.querySelector("p").textContent = spreads[position][1];
}

function setPhoto(photo, position) {
  photo.src = assetPath + spreads[position][2];
  photo.alt = spreads[position][0];
}

function setFace(face, position, isPhoto) {
  const copy = face.querySelector(".page-copy");
  const photo = face.querySelector("img");
  copy.hidden = isPhoto;
  photo.hidden = !isPhoto;
  if (isPhoto) setPhoto(photo, position);
  else setCopy(copy, position);
}

function render() {
  setCopy(left, index);
  setPhoto(right, index);
  pageNumber.value = `${index + 1} / ${spreads.length}`;
  previous.disabled = index === 0;
  next.disabled = index === spreads.length - 1;
}

function openTurn(direction) {
  if (turn || !spreads[index + direction]) return false;
  turn = { direction, angle: 0 };
  leaf.dataset.direction = direction;
  leaf.style.transform = "rotateY(0deg)";
  const forward = direction === 1;
  setFace(front, index, forward);
  setFace(back, index + direction, !forward);
  leaf.hidden = false;
  if (forward) setPhoto(right, index + direction);
  else setCopy(left, index + direction);
  return true;
}

async function finish(complete) {
  const { direction, angle } = turn;
  turn.pointer = undefined;
  const target = complete ? -direction * 180 : 0;
  if (!reducedMotion.matches && angle !== target) {
    await leaf.animate([
      { transform: `rotateY(${angle}deg)` },
      { transform: `rotateY(${target}deg)` },
    ], { duration: 220 + Math.abs(target - angle) * 1.2, easing: "cubic-bezier(.22,.75,.23,1)", fill: "forwards" }).finished;
    for (const animation of leaf.getAnimations()) animation.cancel();
  }
  if (complete) index += direction;
  leaf.hidden = true;
  turn = undefined;
  render();
}

function flip(direction) {
  if (openTurn(direction)) finish(true);
}

previous.addEventListener("click", () => flip(-1));
next.addEventListener("click", () => flip(1));
book.addEventListener("keydown", event => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  flip(direction);
});
book.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  const rect = book.getBoundingClientRect();
  const direction = event.clientX >= rect.left + rect.width / 2 ? 1 : -1;
  if (!openTurn(direction)) return;
  turn.start = event.clientX;
  turn.pointer = event.pointerId;
  book.setPointerCapture(event.pointerId);
});
book.addEventListener("pointermove", event => {
  if (event.pointerId !== turn?.pointer) return;
  const travel = (turn.start - event.clientX) * turn.direction;
  const progress = Math.max(0, Math.min(.98, travel / (book.clientWidth * .65)));
  turn.angle = -turn.direction * 180 * progress;
  if (!reducedMotion.matches) leaf.style.transform = `rotateY(${turn.angle}deg)`;
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  book.addEventListener(type, event => {
    if (event.pointerId === turn?.pointer) finish(type === "pointerup" && Math.abs(turn.angle) >= 44);
  });
}
render();
