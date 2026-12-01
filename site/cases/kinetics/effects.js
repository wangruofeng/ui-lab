const stage = document.querySelector("main");
function toggle(button, attribute) {
  button.setAttribute(attribute, String(button.getAttribute(attribute) !== "true"));
}
stage.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("aria-expanded")) toggle(button,"aria-expanded");
  if (button.matches(".flip")) toggle(button,"aria-pressed");
  if (button.matches("[role=switch]")) toggle(button,"aria-checked");
  if (button.closest(".tabs")) {
    for (const tab of stage.querySelectorAll(".tabs button")) tab.setAttribute("aria-pressed",String(tab === button));
    moveIndicator();
  }
  if (button.matches(".ripple")) {
    const box = button.getBoundingClientRect();
    const wave = document.createElement("i");
    const diameter = 2 * Math.hypot(box.width,box.height);
    Object.assign(wave.style, { width:diameter+"px", height:diameter+"px", left:(event.detail ? event.clientX-box.x : box.width/2)+"px", top:(event.detail ? event.clientY-box.y : box.height/2)+"px" });
    button.append(wave);
    wave.addEventListener("animationend", () => wave.remove(), {once:true});
  }
});
function moveIndicator() {
  const current = stage.querySelector(".tabs [aria-pressed=true]");
  if (!current) return;
  Object.assign(stage.querySelector(".tabs i").style,{width:current.offsetWidth+"px", transform:`translateX(${current.offsetLeft}px)`});
}
if (stage.querySelector(".tabs")) new ResizeObserver(moveIndicator).observe(stage.querySelector(".tabs"));
const zone = stage.querySelector(".zone");
if (zone) {
  const button = zone.querySelector("button");
  zone.addEventListener("pointermove", event => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = zone.getBoundingClientRect();
    button.style.transform = `translate(${(event.clientX-box.x-box.width/2)*.35}px,${(event.clientY-box.y-box.height/2)*.35}px)`;
  });
  const reset = () => button.style.removeProperty("transform");
  zone.addEventListener("pointerleave",reset);
  zone.addEventListener("pointercancel",reset);
}
