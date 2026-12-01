import { animate, createIcon } from "./upstream/runtime.js";
import { previewColor } from "./colors.js";

const params = new URLSearchParams(location.search);
const name = params.get("icon");
const english = params.get("lang") === "en";
const button = document.querySelector(".kubai-player");
const samples = document.querySelector(".kubai-sizes");
const hint = button.querySelector(".kubai-tap");

if (english) {
  document.documentElement.lang = "en";
  button.setAttribute("aria-label", "Play icon motion");
  samples.setAttribute("aria-label", "Static size comparison");
  hint.textContent = "Tap to play";
}

if (name && /^[a-z0-9-]+$/.test(name)) {
  const { default: icon } = await import(`./upstream/icons/${name}.js`);
  document.title = `Kubai Icons · ${icon.name}`;
  const svg = createIcon(icon, { size: 128, color: previewColor(name), trigger: "none" });
  button.prepend(svg);
  for (const size of [16, 24, 32, 48]) {
    const sample = document.createElement("li");
    sample.innerHTML = `<img src="./thumbnails/${name}.svg" width="${size}" height="${size}" alt=""><span>${size}</span>`;
    samples.append(sample);
  }

  const motion = animate(svg, icon);
  const touch = matchMedia("(hover: none)");
  let hovering = false;
  let focused = false;
  let pinned = false;
  let timer;
  const update = () => motion.hover(hovering || focused || pinned);

  function pin(value) {
    pinned = value;
    if (!touch.matches) button.setAttribute("aria-pressed", String(value));
    hint.hidden = value;
    update();
  }
  function playOnce() {
    clearTimeout(timer);
    pin(true);
    timer = setTimeout(() => pin(false), 1100);
  }
  if (!touch.matches) button.setAttribute("aria-pressed", "false");
  button.addEventListener("pointerenter", event => {
    hovering = event.pointerType === "mouse";
    update();
  });
  button.addEventListener("pointerleave", () => {
    hovering = false;
    update();
  });
  button.addEventListener("focus", () => {
    focused = button.matches(":focus-visible");
    update();
  });
  button.addEventListener("blur", () => {
    focused = false;
    update();
  });
  button.addEventListener("click", () => {
    if (touch.matches) playOnce();
    else pin(!pinned);
  });

  button.disabled = false;
  if (touch.matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setTimeout(playOnce, 320);
  }
}
