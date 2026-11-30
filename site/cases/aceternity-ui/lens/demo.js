const stage = document.querySelector(".lens-stage");
const lens = stage.querySelector(".magnified");
if (new URLSearchParams(location.search).get("lang") === "en") {
  document.documentElement.lang = "en";
  stage.setAttribute("aria-label", "Landscape photo magnifier");
  stage.querySelector("img").alt = "A mountain valley and layered ridges";
  document.querySelector("#hint").textContent = "Move the pointer or touch and drag to magnify details by 1.5×. Focus the image and use the arrow keys to move the lens. Press Esc to close.";
}

let x = 50;
let y = 50;
function showAt(nextX, nextY) {
  x = Math.max(0, Math.min(100, nextX));
  y = Math.max(0, Math.min(100, nextY));
  stage.style.setProperty("--x", x + "%");
  stage.style.setProperty("--y", y + "%");
  lens.hidden = false;
}
function follow(event) {
  if (!event.isPrimary) return;
  const bounds = stage.getBoundingClientRect();
  showAt(100 * (event.clientX - bounds.left) / bounds.width, 100 * (event.clientY - bounds.top) / bounds.height);
}
function hide() {
  lens.hidden = true;
}
stage.addEventListener("pointerenter", follow);
stage.addEventListener("pointermove", follow);
stage.addEventListener("pointerdown", event => {
  if (event.isPrimary && event.pointerType !== "mouse") stage.setPointerCapture(event.pointerId);
  follow(event);
});
stage.addEventListener("pointerleave", hide);
stage.addEventListener("pointercancel", hide);
stage.addEventListener("pointerup", event => {
  if (event.pointerType !== "mouse") hide();
});
stage.addEventListener("focus", () => {
  if (stage.matches(":focus-visible")) showAt(50, 50);
});
stage.addEventListener("blur", hide);
stage.addEventListener("keydown", event => {
  const steps = { ArrowRight: [5, 0], ArrowLeft: [-5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] };
  if (event.key === "Escape") hide();
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  showAt(x + step[0], y + step[1]);
});
