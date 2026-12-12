const card = document.querySelector("button");
let origin;

function position(distance, angle, opacity) {
  card.style.transform = `translateX(${distance}px) rotate(${angle}deg)`;
  card.style.opacity = opacity;
}

function release(distance) {
  origin = undefined;
  card.classList.remove("tracking");
  if (Math.abs(distance) <= 100) {
    position(0, 0, 1);
    return;
  }
  const direction = Math.sign(distance);
  card.classList.add("leaving");
  position(direction * 400, direction * 24, 0);
  setTimeout(() => {
    card.classList.remove("leaving");
    position(0, 0, 1);
  }, 480);
}

card.onpointerdown = event => {
  if (event.button || origin !== undefined || card.classList.contains("leaving")) return;
  card.setPointerCapture(event.pointerId);
  origin = event.clientX;
  card.classList.add("tracking");
};
card.onpointermove = event => {
  if (origin === undefined || !card.hasPointerCapture(event.pointerId)) return;
  const offset = event.clientX - origin;
  position(offset, offset / 25, Math.max(.25, 1 - Math.abs(offset) / 260));
};
card.onpointerup = event => {
  if (origin !== undefined && card.hasPointerCapture(event.pointerId)) release(event.clientX - origin);
};
card.onlostpointercapture = () => {
  if (origin !== undefined) release(0);
};
card.onkeydown = event => {
  if (origin !== undefined || card.classList.contains("leaving")) return;
  if (["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) {
    event.preventDefault();
    release(event.key === "ArrowLeft" ? -120 : 120);
  }
};
