import { player, t } from "../../../demos/frame-controls/player.js";

const title = document.querySelector("#title");
const disc = document.querySelector("#disc");
const mode = document.querySelector("#comment");
const hint = document.querySelector("#hint");
const editor = document.querySelector(".editor");
const text = document.querySelector("#text");
const save = document.querySelector("#save");
const notes = document.querySelector("#notes");
const subjects = { title, disc };
const names = { title: t("标题", "Title"), disc: t("圆盘", "Disc") };
disc.setAttribute("aria-label", names.disc);
let anchor;

function timestamp(frame) {
  return `${String(Math.floor(frame / 24)).padStart(2, "0")}:${String(frame % 24).padStart(2, "0")}`;
}

const preview = player({
  fps: 24,
  render(frame) {
    const progress = frame / 119;
    title.style.transform = `translateX(${progress * 25}%)`;
    disc.style.transform = `translate(${22 - progress * 48}%, ${17 - Math.sin(progress * Math.PI) * 36}%)`;
    for (const [id, element] of Object.entries(subjects)) {
      element.toggleAttribute("data-selected", anchor?.id === id && anchor.frame === frame);
    }
    return timestamp(frame);
  },
});

function chooseMode(on) {
  mode.setAttribute("aria-pressed", String(on));
  hint.hidden = !on;
  editor.hidden = true;
  anchor = undefined;
  preview.pause();
}

mode.addEventListener("click", () => chooseMode(mode.getAttribute("aria-pressed") !== "true"));
document.addEventListener("keydown", event => {
  if (event.target === text || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key.toLowerCase() === "c") {
    event.preventDefault();
    chooseMode(true);
    title.focus();
  }
});

for (const [id, element] of Object.entries(subjects)) {
  element.addEventListener("click", () => {
    anchor = { id, frame: preview.frame };
    preview.pause();
    mode.setAttribute("aria-pressed", "true");
    hint.hidden = true;
    editor.hidden = false;
    document.querySelector("#anchor").textContent = `${timestamp(anchor.frame)} · ${names[id]}`;
    text.value = "";
    save.disabled = true;
    text.focus();
  });
}

text.addEventListener("input", () => { save.disabled = !text.value.trim(); });
save.addEventListener("click", () => {
  const message = text.value.trim();
  if (!anchor || !message) return;
  const saved = { ...anchor };
  const note = document.createElement("button");
  note.type = "button";
  note.className = "note";
  note.textContent = `${timestamp(saved.frame)} · ${names[saved.id]} · ${message}`;
  note.addEventListener("click", () => {
    chooseMode(false);
    anchor = saved;
    preview.seek(saved.frame);
  });
  notes.append(note);
  chooseMode(false);
  anchor = saved;
  preview.seek(saved.frame);
  note.focus();
});
