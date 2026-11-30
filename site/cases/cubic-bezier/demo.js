// UI Lab adaptation of Lea Verou's interactive easing comparison.
// Reference: https://cubic-bezier.com/#.17,.67,.83,.67
const english = new URLSearchParams(location.search).get("lang") === "en";
if (english) {
  document.documentElement.lang = "en";
  document.title = "Cubic Bézier comparison";
  for (const element of document.querySelectorAll("[data-en]")) {
    element.textContent = element.dataset.en;
  }
}

const presets = {
  ease: [.25, .1, .25, 1],
  linear: [0, 0, 1, 1],
  "ease-in": [.42, 0, 1, 1],
  "ease-out": [0, 0, .58, 1],
  "ease-in-out": [.42, 0, .58, 1],
};
const current = [.17, .67, .83, .67];
const graph = document.querySelector(".plane");
const points = [...document.querySelectorAll(".point")];
const select = document.querySelector("#reference");
const duration = document.querySelector("#duration");
const markers = [...document.querySelectorAll(".track i")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

for (const name of Object.keys(presets)) select.add(new Option(name, name));
function path([x1, y1, x2, y2]) {
  return `M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`;
}
function render() {
  document.querySelector("code").textContent = `cubic-bezier(${current.join(", ")})`;
  document.querySelector("#curve").setAttribute("d", path(current));
  document.querySelector("#reference-line").setAttribute("d", path(presets[select.value]));
  document.querySelector("#reference-label").textContent = select.value;
  const [x1, y1, x2, y2] = current;
  document.querySelector("#arms").setAttribute("d",
    `M0 100 L${x1 * 100} ${100 - y1 * 100} M100 0 L${x2 * 100} ${100 - y2 * 100}`);
  points.forEach((point, index) => {
    const [x, y] = current.slice(index * 2);
    point.style.left = x * 100 + "%";
    point.style.top = (1 - y) * 100 + "%";
    point.setAttribute("aria-label", `${english ? "Control point" : "控制点"} ${index + 1}, x ${x}, y ${y}`);
    point.setAttribute("aria-describedby", "hint");
  });
}

function move(index, x, y) {
  current[index * 2] = Math.round(Math.min(1, Math.max(0, x)) * 100) / 100;
  current[index * 2 + 1] = Math.round(Math.min(1.18, Math.max(-.18, y)) * 100) / 100;
  render();
}
const arrows = { ArrowRight: [.01, 0], ArrowLeft: [-.01, 0], ArrowUp: [0, .01], ArrowDown: [0, -.01] };
points.forEach((point, index) => {
  point.addEventListener("pointerdown", event => point.setPointerCapture(event.pointerId));
  point.addEventListener("pointermove", event => {
    if (!point.hasPointerCapture(event.pointerId)) return;
    const bounds = graph.getBoundingClientRect();
    move(index, (event.clientX - bounds.left) / bounds.width, 1 - (event.clientY - bounds.top) / bounds.height);
  });
  point.addEventListener("keydown", event => {
    const delta = arrows[event.key];
    if (!delta) return;
    event.preventDefault();
    move(index, current[2 * index] + delta[0], current[2 * index + 1] + delta[1]);
  });
});

select.addEventListener("change", render);
duration.addEventListener("input", () => {
  document.querySelector("output").value = duration.value + " s";
});
document.querySelector("#play").addEventListener("click", () => {
  const start = document.timeline.currentTime;
  markers.forEach((marker, index) => {
    for (const previous of marker.getAnimations()) previous.cancel();
    const curve = index === 0 ? current : presets[select.value];
    const animation = marker.animate([
      { left: "0%", transform: "translateX(0%)" },
      { left: "100%", transform: "translateX(-100%)" },
    ], {
      duration: reducedMotion.matches ? 0 : Number(duration.value) * 1000,
      easing: `cubic-bezier(${curve.join(",")})`,
      fill: "forwards",
    });
    animation.startTime = start;
  });
});
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) markers.forEach(marker => marker.getAnimations().forEach(animation => animation.finish()));
});
render();
