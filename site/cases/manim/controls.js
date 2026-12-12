import { connectRangeControl } from "../../app/range-control.js";
import { connectPlaybackTimeline } from "../../app/playback-timeline.js";

export function bindControl(render, stops, { timeline = false } = {}) {
  const english = new URLSearchParams(location.search).get("lang") === "en";
  if (english) {
    document.documentElement.lang = "en";
    for (const label of document.querySelectorAll("[data-en]")) label.textContent = label.dataset.en;
  }
  const slider = document.querySelector("input[type=range]");
  const updateTimeline = timeline ? connectPlaybackTimeline(slider) : null;
  const syncProgress = timeline ? null : connectRangeControl(slider);
  const output = document.querySelector("output");
  const button = document.querySelector(".playback button");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const speed = (Number(slider.max) - Number(slider.min)) / 6000;
  let target = 0;
  let frame = null;
  let previousTime;
  const initialValue = slider.value;
  let position = slider.valueAsNumber;

  function update() {
    const text = render(slider.valueAsNumber);
    if (updateTimeline) return updateTimeline(slider.valueAsNumber, text);
    syncProgress();
    output.value = text;
    slider.setAttribute("aria-valuetext", output.value);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = null;
    const finished = target === stops.length;
    button.textContent = finished ? (english ? "Replay" : "重播") : (english ? "Play" : "播放");
  }

  function advance(time) {
    const distance = stops[target] - position;
    const step = speed * Math.min(time - previousTime, 100);
    previousTime = time;
    if (Math.abs(distance) <= step) {
      position = stops[target++];
    } else {
      position += Math.sign(distance) * step;
    }
    slider.value = position;
    update();
    if (target === stops.length) pause();
    else frame = requestAnimationFrame(advance);
  }

  function play() {
    if (target === stops.length) {
      slider.value = initialValue;
      target = 0;
      update();
    }
    position = slider.valueAsNumber;
    previousTime = performance.now();
    button.textContent = english ? "Pause" : "暂停";
    frame = requestAnimationFrame(advance);
  }

  button.addEventListener("click", () => frame === null ? play() : pause());
  slider.addEventListener("pointerdown", pause);
  slider.addEventListener("input", () => {
    pause();
    update();
  });
  motion.addEventListener("change", () => { if (motion.matches) pause(); });
  update();
  if (motion.matches) pause();
  else play();
  return pause;
}
