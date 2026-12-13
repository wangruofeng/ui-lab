import { sequences } from "../cinema/sequences.js";
import { studies } from "../cinema/studies.js";
import { cameraScenes } from "../cinema/camera.js";
import { backgroundScenes } from "../effectcraft/backgrounds.js";
import { filmScenes } from "./film-scenes.js";
import { chartScenes } from "./chart-scenes.js";
import { storyScenes } from "./story-scenes.js";

const clamp = value => Math.min(1, Math.max(0, value));

function marker(stage) {
  const [forward, backward] = stage.querySelectorAll("path");
  return frame => {
    // A quick first stroke leaves a second, darker pass over the same word.
    const time = Math.min(frame / 25, 1) * 5.84;
    const ink = frame >= 25 ? 1 : 1 - (1 + time) * Math.exp(-time);
    forward.style.strokeDashoffset = 1 - clamp(ink * 2);
    backward.style.strokeDashoffset = 1 - clamp(ink * 2 - 1);
  };
}

function wheel(stage) {
  const reel = stage.querySelector(".wheel");
  const days = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  const rows = days.map(day => {
    const row = document.createElement("div");
    const label = document.createElement("span");
    label.textContent = day;
    row.append(label);
    reel.append(row);
    return {row, label};
  });
  return frame => {
    const time = Math.min(frame / 90, 1) * 11.78;
    const remaining = frame >= 90 ? 0 : (1 + time) * Math.exp(-time);
    rows.forEach(({row, label}, index) => {
      const angle = (remaining + index / rows.length) * 2 * Math.PI;
      const depth = Math.cos(angle) * 5.20833;
      const offset = Math.sin(angle) * 5.20833;
      row.style.transform = `translateZ(${depth}cqw) translateY(${offset}cqw) rotateX(${angle}rad)`;
      label.style.transform = `rotateX(${-angle}rad)`;
      row.style.opacity = index === 0 ? 0.28 + 0.72 * clamp(1 - remaining / 0.12) : 0.28;
    });
  };
}

function starburst(stage) {
  const rays = stage.querySelector(".starburst");
  return frame => rays.style.setProperty("--angle", `${frame * 360 / 2000}deg`);
}

function waves(stage, frames) {
  const svg = stage.querySelector("svg");
  svg.style.background = "#dff4ff";
  // Trace one color band, then repeat it beyond both ends of the viewport.
  const points = [];
  for (let x = 0; x <= 1920; x += 4) {
    points.push([x, 24 * Math.sin((x - 960) * 2 * Math.PI / 160)]);
  }
  const top = points.map(([x, y]) => `${x} ${y.toFixed(2)}`).join(" L");
  const bottom = points.reverse().map(([x, y]) => `${x} ${(y + 56).toFixed(2)}`).join(" L");
  svg.innerHTML = `<defs><path id="band" d="M${top} L${bottom} Z"/></defs><g fill="#7cc6ff"></g>`;
  const bands = svg.querySelector("g");
  for (let i = -10; i <= 6; i++) {
    const band = document.createElementNS(svg.namespaceURI, "use");
    band.setAttribute("href", "#band");
    band.setAttribute("y", 540 + i * 112);
    bands.append(band);
  }
  return frame => bands.setAttribute("transform", `translate(0 ${448 * frame / frames})`);
}

function speedLines(stage, frames) {
  const svg = stage.querySelector("svg");
  const lines = document.createElementNS(svg.namespaceURI, "path");
  lines.setAttribute("fill", "white");
  svg.append(lines);
  // Each pair of frames has one repeatable arrangement, including when scrubbing backwards.
  const shapes = Array.from({length: Math.ceil(frames / 2)}, (_, index) => {
    let seed = index + 1;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const triangles = [];
    for (let i = 0; i < 56; i++) {
      const angle = (i / 56) * 2 * Math.PI + 0.08 * random();
      const spread = 0.006 + random() * 0.014;
      const inner = 0.36 + random() * 0.22;
      const point = (a, rx, ry) => `${(960 + Math.cos(a) * rx).toFixed(1)} ${(540 + Math.sin(a) * ry).toFixed(1)}`;
      triangles.push(`M${point(angle, inner * 960, inner * 540)}L${point(angle - spread, 2203, 2203)}L${point(angle + spread, 2203, 2203)}Z`);
    }
    return triangles.join("");
  });
  return frame => {
    lines.setAttribute("d", shapes[Math.floor(frame / 2)]);
    lines.style.opacity = 0.85 * Math.min(1, frame / 3, (frames - 1 - frame) / 4);
  };
}

export const scenes = {
  ...cameraScenes,
  ...studies,
  ...sequences,
  ...backgroundScenes,
  ...filmScenes,
  ...storyScenes,
  ...chartScenes,
  "text-marker": marker,
  "spinning-text-wheel": wheel,
  "rotating-starburst": starburst,
  "moving-waves": waves,
  "speed-lines": speedLines,
};
