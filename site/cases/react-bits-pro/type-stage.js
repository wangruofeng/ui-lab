import "./demo-locale.js";
export const get = id => document.getElementById(id);
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function setup(refresh, replay) {
  const form = document.querySelector("form");
  function update() {
    for (const output of form.querySelectorAll("output")) output.value = get(output.htmlFor.value).value;
    refresh();
  }
  form.addEventListener("input", update);
  form.addEventListener("reset", () => queueMicrotask(update));
  get("replay").onclick = replay;
  reduced.addEventListener("change", update);
  update();
}
// Group letters by word so the browser can wrap normally at spaces.
export function letters(host, text, populate) {
  host.replaceChildren();
  host.setAttribute("aria-label", text);
  for (const part of text.split(/(\s+)/u)) {
    if (!part.trim()) { host.append(part); continue; }
    const word = host.appendChild(document.createElement("span"));
    word.className = "word";
    word.setAttribute("aria-hidden","true");
    for (const char of part) {
      const cell = word.appendChild(document.createElement("span"));
      cell.className = "cell";
      populate(cell, char);
    }
  }
  return [...host.querySelectorAll(".cell")];
}
export function ranks(count, origin) {
  const indices = Array.from({length:count}, (_, i) => i);
  if (origin === "last" || origin === "right") return indices.reverse();
  if (origin === "center") return indices.map(i => Math.floor(Math.abs(i-(count-1)/2)));
  if (origin === "random") {
    for (let i = count-1; i > 0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
  }
  return indices;
}
