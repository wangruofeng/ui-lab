import { player } from "../../../demos/frame-controls/player.js";

// Each pose bends the strokes locally. Both drawings share the stem anchor and canvas.
const drawings = Array.from({ length: 6 }, (_, frame) => {
  let vertex = 0;
  function point(x, y) {
    vertex++;
    const phase = frame * Math.PI / 3 + vertex * 1.73;
    return `${(x + 2.1 * Math.sin(phase)).toFixed(2)} ${(y + 1.9 * Math.cos(phase * 1.7)).toFixed(2)}`;
  }
  const outline = `M47 111 Q${point(35, 72)} ${point(76, 45)} Q${point(111, 24)} 143 29 Q${point(141, 67)} ${point(118, 90)} Q${point(91, 120)} 47 111Z`;
  const veins = [
    `M33 125 Q${point(84, 79)} 137 34`,
    `M61 101 Q${point(59, 84)} ${point(62, 70)} M62 100 Q${point(78, 104)} ${point(93, 99)}`,
    `M80 85 Q${point(77, 67)} ${point(84, 55)} M81 84 Q${point(98, 86)} ${point(113, 76)}`,
    `M101 66 Q${point(99, 56)} ${point(106, 44)} M102 66 Q${point(116, 67)} ${point(126, 56)}`,
  ].join(" ");
  return { outline, veins };
});
function pen(svg) {
  const outline = document.createElementNS(svg.namespaceURI, "path");
  const veins = outline.cloneNode();
  outline.setAttribute("fill", "#e5d4a5");
  veins.setAttribute("fill", "none");
  svg.setAttribute("stroke", "#443e32");
  svg.setAttribute("stroke-width", "2.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.append(outline, veins);
  return frame => {
    outline.setAttribute("d", drawings[frame].outline);
    veins.setAttribute("d", drawings[frame].veins);
  };
}
const [left, right] = document.querySelectorAll("figure svg");
pen(left)(0);
const draw = pen(right);
const preview = player({
  root: document.querySelector("#stroke-study"),
  playSelector: "#stroke-play",
  fps: 7, loop: true,
  render(frame) {
    draw(frame);
    return `${frame + 1} / ${drawings.length}`;
  },
});
for (const [selector, delta] of [["#prev", -1], ["#next", 1]]) {
  document.querySelector(selector).addEventListener("click", () => {
    preview.pause();
    preview.seek((preview.frame + delta + drawings.length) % drawings.length);
  });
}

const originalFilm = document.querySelector("#original-film");
originalFilm.addEventListener("toggle", () => {
  if (originalFilm.open) preview.pause();
  else originalFilm.querySelector("video").pause();
});

document.querySelector("#stroke-study").addEventListener("toggle", event => {
  if (!event.currentTarget.open) preview.pause();
});
