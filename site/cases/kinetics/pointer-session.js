// One active pointer per surface. Cancellation and capture loss both end the gesture.
export function track(surface, start, move, end) {
  let active;
  surface.addEventListener("pointerdown", event => {
    if (active !== undefined || event.button !== 0 || !start(event)) return;
    active = event.pointerId;
    surface.setPointerCapture(active);
    surface.classList.add("active");
    move(event);
  });
  surface.addEventListener("pointermove", event => {
    if (active === event.pointerId) move(event);
  });
  surface.addEventListener("lostpointercapture", event => {
    if (event.pointerId !== active) return;
    active = undefined;
    surface.classList.remove("active");
    end();
  });
}
