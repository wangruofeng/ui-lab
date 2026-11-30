// Based on the directional image and caption movement in Aceternity UI's
// Direction Aware Hover example. The photograph is bundled with UI Lab.
const card = document.querySelector(".mountain-card");
const details = document.getElementById("details");
if (new URLSearchParams(location.search).get("lang") === "en") {
  document.documentElement.lang = "en";
  card.setAttribute("aria-label", "Mountain trail details");
  details.querySelector("strong").textContent = "Valley loop";
  details.querySelector(".rate").textContent = "90-minute hike";
  document.getElementById("hint").textContent = "Enter from different edges. Tap the card or press Enter to toggle details.";
}

// Map the nearest edge to an inward vector, using the card's proportions.
function inwardVector(event) {
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - .5;
  const y = (event.clientY - box.top) / box.height - .5;
  return Math.abs(x) > Math.abs(y) ? [-Math.sign(x), 0] : [0, -Math.sign(y)];
}

function reveal(open, [x, y] = [0, -1]) {
  card.setAttribute("aria-expanded", String(open));
  details.setAttribute("aria-hidden", String(!open));
  card.setAttribute("aria-describedby", open ? "details hint" : "hint");
  card.style.setProperty("--photo-x", (open ? 5 * x : 0) + "%");
  card.style.setProperty("--photo-y", (open ? 5 * y : 0) + "%");
  card.style.setProperty("--text-x", -14 * x + "px");
  card.style.setProperty("--text-y", -14 * y + "px");
}

card.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch") reveal(true, inwardVector(event));
});
card.addEventListener("pointerleave", event => {
  if (event.pointerType !== "touch") reveal(false, inwardVector(event));
});
card.addEventListener("click", () => reveal(card.getAttribute("aria-expanded") !== "true"));
card.addEventListener("keydown", event => {
  if (event.key === "Escape") reveal(false);
});
card.addEventListener("blur", () => reveal(false));
