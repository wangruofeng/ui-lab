const iconName = document.querySelector("h1").textContent;
const colors = ["color", "clay", "gradient", "premium"];
const angles = ["iso", "front", "dynamic"];
const angleShapes = {
  iso: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10L3 7m9 5 9-5m-9 5v10"/>',
  front: '<rect x="4" y="4" width="16" height="16" rx="1"/>',
  dynamic: '<rect x="4" y="4" width="16" height="16" rx="1" transform="rotate(14 12 12)"/>',
};
function choices(container, values, group, initial, graphic) {
  document.querySelector(container).innerHTML = values.map(value =>
    `<label title="${value}"><input type="radio" name="${group}" value="${value}" aria-label="${group}: ${value}" ${initial === value ? "checked" : ""}><span class="tile">${graphic(value)}</span></label>`
  ).join("");
}
choices("#colors", colors, "color", "color", color => `<img alt="" src="./front-${color}.webp">`);
choices("#angles", angles, "angle", "front", angle => `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${angleShapes[angle]}</svg>`);
document.querySelector("main").addEventListener("change", () => {
  const angle = document.querySelector('[name="angle"]:checked').value;
  const color = document.querySelector('[name="color"]:checked').value;
  const preview = document.querySelector("#preview");
  preview.src = `./${angle}-${color}.webp`;
  preview.alt = `${iconName}, ${angle}, ${color}`;
  document.querySelectorAll("#colors img").forEach((image, index) => {
    image.src = `./${angle}-${colors[index]}.webp`;
  });
});
