const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
const screen = document.querySelector(".screen");
const toolbar = document.querySelector(".toolbar");
const composer = document.querySelector(".composer");
const input = composer.querySelector("input");
const send = composer.querySelector(".send");
const backdrop = document.querySelector(".backdrop");
const keyboard = document.querySelector(".keyboard");
const rows = keyboard.querySelector(".rows");
const predictions = keyboard.querySelector(".predictions");
let opener;
let layout = "letters";
let uppercase = true;

const icons = {
  plus: '<path d="M12 4v16M4 12h16"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/>',
  keyboard: '<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h1m3 0h1m3 0h1m3 0h1M5 12h1m3 0h1m3 0h1m3 0h1M7 15h10"/>',
  photo: '<rect x="1.5" y="4" width="21" height="16" rx="2"/><path d="m3 17 5-5 4 4 3-3 6 6H3Z" fill="currentColor"/><circle cx="8" cy="9" r="1.3" fill="currentColor"/>',
  camera: '<path d="M2 7h5l2-3h6l2 3h4a1 1 0 0 1 1 1v11H2Z"/><circle cx="12" cy="13" r="4"/>',
  note: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 7h18M7 11h10M7 15h7"/>',
  send: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M7 14c2 4 8 4 10 0M8 9h.2M15.8 9h.2"/>',
};
screen.querySelectorAll("[data-icon]").forEach(el => {
  el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[el.dataset.icon] + "</svg>";
  if (el.dataset.label) el.setAttribute("aria-label", en ? el.dataset.enLabel : el.dataset.label);
});
if (en) {
  document.title = "Morph the keyboard control into a composer";
  input.placeholder = "Type something";
  input.setAttribute("aria-label", "Message");
  backdrop.setAttribute("aria-label", "Close input");
  document.querySelector("[data-en]").textContent = "Connect";
}

function haptic() { navigator.vibrate?.(12); }

function openComposer(event) {
  opener = event.currentTarget;
  toolbar.inert = true;
  composer.inert = keyboard.inert = false;
  backdrop.hidden = false;
  screen.classList.add("open");
  input.focus({ preventScroll: true });
}

function closeComposer() {
  if (!screen.classList.contains("open")) return;
  screen.classList.remove("open");
  composer.inert = keyboard.inert = true;
  toolbar.inert = false;
  backdrop.hidden = true;
  opener.focus({ preventScroll: true });
}
toolbar.querySelector("[data-icon=keyboard]").addEventListener("click", openComposer);
toolbar.querySelector("[data-icon=plus]").addEventListener("click", openComposer);
toolbar.querySelector(".mic").addEventListener("click", haptic);
composer.querySelectorAll("button:not(.send)").forEach(button => {
  button.addEventListener("click", () => { haptic(); input.focus(); });
});
backdrop.addEventListener("click", closeComposer);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeComposer(); });
input.addEventListener("input", () => { send.disabled = !input.value.trim(); });
function sendMessage() {
  if (!input.value.trim()) return;
  input.value = "";
  send.disabled = true;
  uppercase = true;
  layout = "letters";
  renderKeys();
  closeComposer();
}
send.addEventListener("click", sendMessage);
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    sendMessage();
  }
});

const labels = {
  "⇧": en ? "Shift" : "切换大小写", "⌫": en ? "Backspace" : "删除", " ": en ? "Space" : "空格",
  "↵": en ? "Return" : "回车", "123": en ? "Numbers and punctuation" : "数字和标点", "ABC": en ? "Letters" : "字母",
};
function renderKeys() {
  const alpha = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const numbers = ["1234567890", "-/:;()$&@","!?.,'"];
  const emoji = ["😀😃😄😁😆😅😂🙂", "😉😍🤔😮😎🙌👍", "🎉⭐️❤️🌈✨"];
  const chars = layout === "letters" ? alpha : layout === "numbers" ? numbers : emoji;
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  const keyRows = chars.map(row => [...segmenter.segment(layout === "letters" && !uppercase ? row.toLowerCase() : row)].map(s => s.segment));
  if (layout === "letters") keyRows[2].unshift("⇧");
  keyRows[2].push("⌫");
  keyRows.push([layout === "letters" ? "123" : "ABC", " ", "↵"]);
  rows.replaceChildren();
  keyRows.forEach((keys, index) => {
    const row = document.createElement("div");
    row.className = "keyrow";
    keys.forEach(key => {
      const button = document.createElement("button");
      button.type = "button";
      button.tabIndex = -1;
      button.className = "key";
      if (index === 3 || key === "⌫" || key === "⇧") button.classList.add("wide");
      if (key === " ") button.classList.add("space");
      button.dataset.key = key;
      button.textContent = key;
      button.setAttribute("aria-label", labels[key] ?? key);
      row.append(button);
    });
    rows.append(row);
  });
}

function replaceSelection(text, backspace = false) {
  let start = input.selectionStart;
  const end = input.selectionEnd;
  if (backspace && start === end && start > 0) {
    const previous = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(input.value.slice(0, start))].at(-1);
    start = previous.index;
  }
  input.setRangeText(text, start, end, "end");
  input.dispatchEvent(new Event("input"));
  input.focus({ preventScroll: true });
}
keyboard.addEventListener("pointerdown", event => event.preventDefault());
rows.addEventListener("click", event => {
  const key = event.target.closest("[data-key]")?.dataset.key;
  if (!key) return;
  if (key === "↵") return sendMessage();
  if (key === "⌫") return replaceSelection("", true);
  if (key === "123" || key === "ABC") layout = key === "123" ? "numbers" : "letters";
  else if (key === "⇧") uppercase = !uppercase;
  else {
    replaceSelection(key);
    if (layout !== "letters" || !uppercase) return;
    uppercase = false;
  }
  renderKeys();
});
keyboard.querySelector("[data-icon=smile]").addEventListener("click", () => {
  layout = layout === "emoji" ? "letters" : "emoji";
  renderKeys();
});
predictions.addEventListener("click", event => {
  if (event.target.matches("span")) replaceSelection(event.target.textContent + " ");
});
renderKeys();
