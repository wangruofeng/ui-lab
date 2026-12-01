const demo = document.querySelector(".topic-demo");
const stage = demo.querySelector(".topic-stage");
const feed = stage.querySelector(".topic-feed");
const strip = feed.querySelector(".topic-strip");
const scrim = stage.querySelector(".topic-scrim");
const panel = stage.querySelector(".topic-panel");
const heading = panel.querySelector("#topic-title");
const online = panel.querySelector(".topic-online b");
const options = panel.querySelector(".topic-options");

const topics = [
  { id: "career", name: "Career", count: 12, entries: [
    ["🎙️", "Dress & speak confidently"], ["💼", "Make your next move"],
    ["🏆", "Get ahead at work"], ["💻", "Startups & side hustles"],
  ] },
  { id: "wellness", name: "Wellness", count: 11, entries: [
    ["🌙", "Sleep better"], ["🥒", "Skincare routine"],
    ["🍃", "Manage stress"], ["🥑", "Fitness & nutrition"],
  ] },
  { id: "dating", name: "Dating", count: 7, entries: [
    ["📕", "Fix my dating profile"], ["💕", "Find the one"],
    ["🪽", "Getting over an ex"], ["🍷", "Feel confident on dates"],
  ] },
];

function avatar(teal = false) {
  const span = document.createElement("span");
  span.className = teal ? "topic-avatar teal" : "topic-avatar";
  span.setAttribute("aria-hidden", "true");
  return span;
}

for (const [index, name] of ["Shivani Sanghavi", "Shalini"].entries()) {
  const card = document.createElement("article");
  card.className = "topic-person";
  card.innerHTML = '<strong></strong><small>Because you are interested in</small><span class="topic-interest">Find the one</span><span class="chat">Chat</span>';
  card.querySelector("strong").textContent = name;
  card.prepend(avatar(index === 1));
  feed.querySelector(".topic-cards").append(card);
}
panel.querySelector(".residents").append(avatar(), avatar(true), avatar());

for (const topic of topics) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.topic = topic.id;
  button.setAttribute("aria-controls", panel.id);
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-expanded", "false");
  button.innerHTML = '<span class="topic-icon" aria-hidden="true"><svg><use href="#' + topic.id + '"></use></svg></span>';
  button.append(topic.name);
  button.addEventListener("click", () => openMenu(button, topic));
  strip.append(button);
}

new ResizeObserver(([entry]) => {
  stage.style.setProperty("--stage-scale", entry.contentRect.width / 390);
}).observe(demo);

let trigger = null;
let closing = false;

function openMenu(button, topic) {
  if (trigger) return;
  trigger = button;
  heading.replaceChildren(button.firstElementChild.cloneNode(true), topic.name);
  online.textContent = topic.count + " Residents";
  options.replaceChildren(...topic.entries.map(([emoji, label], index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.innerHTML = '<span class="emoji" aria-hidden="true"></span>';
    option.firstElementChild.textContent = emoji;
    option.append(label);
    option.style.setProperty("--delay", (105 + index * 48) + "ms");
    option.addEventListener("click", () => {
      for (const interest of feed.querySelectorAll(".topic-interest")) interest.textContent = label;
      closeMenu();
    });
    return option;
  }));

  // Use layout coordinates so scrolling the strip or scaling the stage preserves the origin.
  panel.style.setProperty("--chip-left", (button.offsetLeft - strip.scrollLeft) + "px");
  panel.style.setProperty("--chip-width", button.offsetWidth + "px");
  scrim.hidden = panel.hidden = false;
  button.setAttribute("aria-expanded", "true");
  feed.inert = true;
  panel.getBoundingClientRect();
  stage.dataset.open = "";
  stage.dataset.revealed = "";
  heading.focus({ preventScroll: true });
}

async function closeMenu() {
  if (!trigger || closing) return;
  closing = true;
  delete stage.dataset.revealed;
  const pills = options.getAnimations({ subtree: true });
  await Promise.allSettled(pills.map(animation => animation.finished));
  delete stage.dataset.open;
  await Promise.allSettled(panel.getAnimations().map(animation => animation.finished));
  panel.hidden = scrim.hidden = true;
  feed.inert = false;
  trigger.setAttribute("aria-expanded", "false");
  trigger.focus({ preventScroll: true });
  trigger = null;
  closing = false;
}

document.body.addEventListener("click", event => {
  if (!panel.contains(event.target) && !feed.contains(event.target)) closeMenu();
});
panel.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
  if (event.key !== "Tab") return;
  const first = options.firstElementChild;
  const last = options.lastElementChild;
  if (event.shiftKey && [heading, first].includes(document.activeElement)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
