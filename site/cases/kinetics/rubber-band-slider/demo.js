const track = document.querySelector("#track");
const thumb = document.querySelector("#thumb");
const fill = document.querySelector("#fill");
const output = document.querySelector("output");

function display(raw, dragging) {
  const value = Math.max(0, Math.min(1, raw));
  const position = dragging ? value + (raw - value) * 0.32 : value;
  track.classList.toggle("snap", !dragging);
  thumb.style.left = position * 100 + "%";
  fill.style.width = value * 100 + "%";
  output.value = value.toFixed(2);
  thumb.setAttribute("aria-valuenow", output.value);
}
function follow(event, dragging) {
  const bounds = track.getBoundingClientRect();
  display((event.clientX - bounds.left) / bounds.width, dragging);
}
thumb.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  thumb.setPointerCapture(event.pointerId);
  follow(event, true);
});
thumb.addEventListener("pointermove", event => {
  if (thumb.hasPointerCapture(event.pointerId)) follow(event, true);
});
thumb.addEventListener("pointerup", event => {
  if (thumb.hasPointerCapture(event.pointerId)) follow(event, false);
});
thumb.addEventListener("lostpointercapture", () => display(Number(output.value), false));
thumb.addEventListener("keydown", event => {
  const value = Number(output.value);
  const next = { Home:0, End:1, ArrowLeft:value-.01, ArrowRight:value+.01, ArrowDown:value-.01, ArrowUp:value+.01 }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  display(next, false);
});
