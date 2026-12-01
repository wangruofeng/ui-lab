const en = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, english) => en ? english : zh;
document.documentElement.lang = en ? "en" : "zh-CN";

const player = document.querySelector(".player");
const play = player.querySelector(".play");
const seek = player.querySelector(".seek");
const canvas = seek.querySelector("canvas");
const brush = canvas.getContext("2d");
const badge = player.querySelector(".badge");
const share = player.querySelector(".share");
const add = player.querySelector(".add");
const dialog = document.querySelector("dialog");
const dismiss = dialog.querySelector("button");
const duration = 6;
let elapsed = 0;
let playing = false;
let pointer;
let revealTimer;
let frame;
let lastTime;

seek.setAttribute("aria-label", t("录音进度", "Recording position"));
share.setAttribute("aria-label", t("分享录音信息", "Share recording details"));
add.setAttribute("aria-label", t("添加录音", "Add recording"));
dialog.setAttribute("aria-label", t("录音信息", "Recording details"));
dismiss.textContent = t("关闭", "Close");

function draw() {
  // The short recording has a quiet lead-in and several distinct high-amplitude peaks.
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.max(1, devicePixelRatio);
  const bitmapWidth = Math.round(width * scale);
  const bitmapHeight = Math.round(height * scale);
  if (canvas.width !== bitmapWidth || canvas.height !== bitmapHeight) {
    canvas.width = bitmapWidth;
    canvas.height = bitmapHeight;
  }
  brush.setTransform(scale, 0, 0, scale, 0, 0);
  brush.clearRect(0, 0, width, height);
  for (let bar = 0; bar <= 150; bar++) {
    const time = bar * duration / 150;
    const x = width / 2 + (time - elapsed) * 48;
    if (x < 0 || x > width) continue;
    const pulse = Math.pow(Math.max(0, Math.sin((time - .6) * 3.1)), 5);
    const amplitude = 2 + (2 + 9 * pulse) * Math.abs(Math.sin(bar * 2.63) * Math.sin(bar * .47));
    const edge = Math.min(1, x / 13, (width - x) / 13);
    brush.fillStyle = `rgba(255,255,255,${(x < width / 2 ? .82 : .34) * edge})`;
    brush.fillRect(x, (height - amplitude) / 2, 1, amplitude);
  }
  const seconds = Math.floor(elapsed);
  badge.textContent = "0:0" + seconds + " / 0:06";
  seek.setAttribute("aria-valuenow", elapsed.toFixed(1));
  seek.setAttribute("aria-valuetext", t(`共 6 秒，当前 ${seconds} 秒`, `${seconds} of 6 seconds`));
}

function setPlaying(next) {
  playing = next;
  play.classList.toggle("playing", playing);
  play.setAttribute("aria-label", playing ? t("暂停录音", "Pause recording") : t("播放录音", "Play recording"));
  cancelAnimationFrame(frame);
  lastTime = performance.now();
  if (playing) frame = requestAnimationFrame(advance);
}

function advance(time) {
  if (playing && !pointer && !document.hidden) {
    elapsed = Math.min(duration, elapsed + (time - lastTime) / 1000);
    draw();
  }
  lastTime = time;
  if (elapsed >= duration && !pointer) setPlaying(false);
  else if (playing) frame = requestAnimationFrame(advance);
}

function reveal() {
  clearTimeout(revealTimer);
  player.classList.add("seeking");
}

function retract() {
  clearTimeout(revealTimer);
  revealTimer = setTimeout(() => player.classList.remove("seeking"), 180);
}

function setElapsed(value) {
  elapsed = Math.min(duration, Math.max(0, value));
  draw();
}

play.addEventListener("click", () => {
  if (elapsed >= duration) setElapsed(0);
  setPlaying(!playing);
});
seek.addEventListener("pointerdown", event => {
  if (pointer || event.button !== 0) return;
  pointer = {id:event.pointerId, x:event.clientX, origin:elapsed};
  seek.setPointerCapture(event.pointerId);
  reveal();
});
seek.addEventListener("pointermove", event => {
  if (pointer?.id !== event.pointerId) return;
  setElapsed(pointer.origin + (pointer.x - event.clientX) / 48);
});
seek.addEventListener("lostpointercapture", () => {
  pointer = null;
  lastTime = performance.now();
  retract();
});
seek.addEventListener("keydown", event => {
  const positions = {Home:0, End:duration, ArrowLeft:elapsed - 1, ArrowRight:elapsed + 1};
  if (!(event.key in positions)) return;
  event.preventDefault();
  reveal();
  setElapsed(positions[event.key]);
});
seek.addEventListener("keyup", retract);
seek.addEventListener("blur", retract);
document.addEventListener("visibilitychange", () => { lastTime = performance.now(); });
new ResizeObserver(draw).observe(canvas);

share.addEventListener("click", async () => {
  try {
    if (!navigator.share) return dialog.showModal();
    await navigator.share({text:"amber recording · First · 60fps"});
  } catch (error) {
    if (error.name !== "AbortError") dialog.showModal();
  }
});
dismiss.addEventListener("click", () => dialog.close());
let pulseTimer;
add.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(12);
  clearTimeout(pulseTimer);
  add.classList.add("pressed");
  pulseTimer = setTimeout(() => add.classList.remove("pressed"), 120);
});

setPlaying(false);
draw();
