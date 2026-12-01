const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
const screen = document.querySelector(".screen");
const prompt = screen.querySelector("h2");
const clock = screen.querySelector("time");
const success = screen.querySelector(".success");
const replay = screen.querySelector(".replay");
const status = screen.querySelector("output");

if (en) {
  document.title = "Autofill a verification code";
  prompt.innerHTML = "Enter the 6-digit verification<br>code sent to your phone number.";
  screen.querySelector(".countdown span").textContent = "Time left";
  success.textContent = "Successfully verified!";
  replay.setAttribute("aria-label", "Replay verification");
}

const code = "941709";
const slots = Array.from(code, (_, i) => {
  const slot = document.createElement("span");
  slot.className = "slot";
  slot.style.setProperty("--i", i);
  screen.querySelector(".slots").append(slot);
  return slot;
});
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let elapsed = 0;
let previous;
let frame;
let visible = false;

function tick(now) {
  if (previous !== undefined) elapsed += now - previous;
  previous = now;
  const phase = elapsed < 5500 ? "waiting" : elapsed < 6600 ? "filled" :
    elapsed < 6810 && !reduced.matches ? "shrink" : "verified";
  if (phase !== screen.dataset.step) {
    screen.dataset.step = phase;
    if (phase === "filled") {
      slots.forEach((slot, i) => { slot.textContent = code[i]; });
      status.textContent = en ? "Code filled" : "验证码已填充";
    }
    if (phase === "verified") {
      status.textContent = success.textContent;
      replay.hidden = false;
      return;
    }
  }
  const seconds = 120 - Math.floor(Math.min(elapsed, 5500) / 1000);
  const label = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  if (clock.textContent !== label) clock.textContent = label;
  frame = requestAnimationFrame(tick);
}

function playback() {
  cancelAnimationFrame(frame);
  previous = undefined;
  if (visible && !document.hidden && screen.dataset.step !== "verified") frame = requestAnimationFrame(tick);
}

new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }).observe(screen);
document.addEventListener("visibilitychange", playback);
replay.addEventListener("click", () => {
  screen.dataset.step = "waiting";
  replay.hidden = true;
  slots.forEach(slot => { slot.textContent = ""; });
  clock.textContent = "02:00";
  elapsed = 0;
  status.textContent = "";
  playback();
});
