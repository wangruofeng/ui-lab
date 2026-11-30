import { t } from "../demo-locale.js";

const player = document.querySelector("audio");
const toggle = document.querySelector("#play");
const seek = document.querySelector("#seek");
const current = document.querySelector("#current");
const durationLabel = document.querySelector("#duration");
const canvas = document.querySelector("canvas");
const paint = canvas.getContext("2d");
const error = document.querySelector("#audio-error");
const duration = 16;
const peaks = new Float32Array(106);
const rate = 16000;
const beats = [.49, .49, .98, .49, .49, 1.47];
const notes = [130.81, 164.81, 196, 146.83, 174.61, 220];
let frame;

// Generate an original, short sample and extract peaks from the same PCM data.
function createTrack() {
  const samples = duration * rate;
  const wave = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(wave);
  for (const [offset, text] of [[0, "RIFF"], [8, "WAVEfmt "], [36, "data"]]) {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  }
  view.setUint32(4, wave.byteLength - 8, true);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(40, samples * 2, true);
  const cycle = beats.reduce((total, beat) => total + beat, 0);
  let note = 0;
  let start = 0;
  for (let i = 0; i < samples; i++) {
    const time = i / rate;
    if (time >= start + beats[note]) {
      start += beats[note];
      note = (note + 1) % notes.length;
    }
    const age = time - start;
    const phase = age * notes[note] * Math.PI * 2;
    const accent = .74 + .26 * Math.sin(time / cycle * Math.PI);
    const attack = Math.min(1, age * 120) * Math.min(1, (beats[note] - age) * 85);
    const tone = (Math.sin(phase) + .28 * Math.sin(phase * 2.01) + .08 * Math.sin(phase * 4)) * Math.exp(-age * 3.2);
    const value = tone * attack * accent * Math.min(1, (duration - time) * 3) * .45;
    view.setInt16(44 + i * 2, Math.round(value * 32767), true);
    const bar = Math.floor(i * peaks.length / samples);
    peaks[bar] = Math.max(peaks[bar], Math.abs(value));
  }
  return URL.createObjectURL(new Blob([wave], { type: "audio/wav" }));
}

function format(seconds) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function draw() {
  const progress = player.currentTime / duration;
  const stride = canvas.width / peaks.length;
  seek.value = player.currentTime;
  seek.setAttribute("aria-valuetext", `${format(player.currentTime)} / ${format(duration)}`);
  current.value = format(player.currentTime);
  paint.clearRect(0, 0, canvas.width, canvas.height);
  peaks.forEach((peak, index) => {
    const height = Math.max(6, peak * canvas.height * 1.25);
    paint.fillStyle = index / peaks.length < progress ? "#245ea7" : "#8095b0";
    paint.fillRect(index * stride, (canvas.height - height) / 2, stride * .62, height);
  });
  const position = progress * (canvas.width - 2);
  paint.fillStyle = "#153966";
  paint.fillRect(position, 5, 2, canvas.height - 10);
}

function tick() {
  draw();
  if (!player.paused) frame = requestAnimationFrame(tick);
}

function syncPlayback() {
  cancelAnimationFrame(frame);
  toggle.textContent = player.paused ? t("播放", "Play") : t("暂停", "Pause");
  tick();
}

toggle.addEventListener("click", async () => {
  if (!player.paused) {
    player.pause();
    return;
  }
  try {
    await player.play();
    error.textContent = "";
  } catch {
    error.textContent = t("音频启动失败，请再次点击播放。", "Playback did not start. Press Play again.");
  }
});
seek.addEventListener("input", () => {
  player.currentTime = seek.valueAsNumber;
  draw();
});
document.querySelector("#speed").addEventListener("change", event => {
  player.playbackRate = Number(event.target.value);
});
for (const type of ["play", "pause", "ended"]) player.addEventListener(type, syncPlayback);
player.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = format(player.duration);
  seek.disabled = toggle.disabled = false;
  draw();
});
player.addEventListener("error", () => {
  error.textContent = t("当前浏览器无法加载这段音频。", "This browser could not load the audio sample.");
});
player.src = createTrack();
draw();
