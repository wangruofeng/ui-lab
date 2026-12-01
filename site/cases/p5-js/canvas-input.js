export const english = new URLSearchParams(location.search).get("lang") === "en";

export function labelCanvas(canvas, chinese, translation) {
  document.documentElement.lang = english ? "en" : "zh-CN";
  canvas.setAttribute("aria-label", english ? translation : chinese);
}

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height,
  };
}

export function arrowPoint(canvas, point, event) {
  const steps = { ArrowUp: [0, -12], ArrowDown: [0, 12], ArrowLeft: [-12, 0], ArrowRight: [12, 0] };
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  return {
    x: Math.max(0, Math.min(canvas.width, point.x + step[0])),
    y: Math.max(0, Math.min(canvas.height, point.y + step[1])),
  };
}

// Mouse hover, touch and keyboard all move the same target in sketch coordinates.
export function followPointer(canvas, draw) {
  let point = { x: 0, y: 0 };
  function update(event) {
    point = canvasPoint(canvas, event);
    draw(point);
  }
  canvas.addEventListener("pointerdown", update);
  canvas.addEventListener("pointermove", update);
  canvas.addEventListener("keydown", event => {
    const next = arrowPoint(canvas, point, event);
    if (next) {
      point = next;
      draw(point);
    }
  });
  draw(point);
}
