import { player, t } from "../../demos/frame-controls/player.js";

const live = document.querySelector(".mg-live");
const viewport = live.querySelector(".composition");
const scene = viewport.querySelector("iframe");
const status = viewport.querySelector('[role="status"]');
const controls = live.querySelector(".transport");
const original = document.querySelector("#original-film");
const study = document.querySelector("#stroke-study");
const originalVideo = original?.querySelector("video");
const sound = controls.querySelector("#sound");
const audio = live.querySelector("audio");
let playing = false;
let playback;

scene.hidden = true;
scene.title = document.title;

function setMuted(muted) {
  audio.muted = muted;
  sound.setAttribute("aria-pressed", String(!muted));
}
sound.addEventListener("click", () => {
  setMuted(!audio.muted);
  if (playing && !audio.muted && audio.paused) startSound();
});

function startSound() {
  audio.play().catch(error => {
    if (error.name !== "AbortError") setMuted(true);
  });
}

function showFailure() {
  scene.hidden = true;
  controls.hidden = true;
  status.hidden = false;
  status.textContent = t("动画加载失败，可展开原片观看。", "The animation could not load. Open the original film to watch it.");
}

const timeout = setTimeout(showFailure, 15000);
scene.addEventListener("load", async () => {
  const source = scene.contentWindow;
  try {
    for (let attempt = 0; !source.__ready && attempt < 150; attempt++) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    if (!source.__ready || typeof source.renderAt !== "function") throw new Error("Scene unavailable");
    const { width, height, fps, duration } = source.DEMO;
    scene.width = width;
    scene.height = height;
    const fit = () => { scene.style.transform = `scale(${viewport.getBoundingClientRect().width / width})`; };
    new ResizeObserver(fit).observe(viewport);
    fit();

    let pendingFrame;
    let drawing = false;
    let lastFrame;
    let failed = false;
    async function draw(frame) {
      if (failed) return;
      pendingFrame = frame;
      if (drawing) return;
      drawing = true;
      try {
        while (pendingFrame !== undefined) {
          const next = pendingFrame;
          pendingFrame = undefined;
          if (next === lastFrame) continue;
          const seconds = next / fps;
          for (const animation of source.document.getAnimations()) {
            animation.pause();
            animation.currentTime = seconds * 1000;
          }
          await source.renderAt(seconds);
          lastFrame = next;
        }
      } catch (error) {
        failed = true;
        clearTimeout(timeout);
        console.error(error);
        queueMicrotask(() => playback?.pause());
        showFailure();
      } finally {
        drawing = false;
      }
    }

    await draw(0);
    if (failed) return;
    clearTimeout(timeout);
    status.hidden = true;
    scene.hidden = false;
    controls.hidden = false;
    const range = controls.querySelector("input");
    range.max = Math.ceil(duration * fps) - 1;
    range.setAttribute("aria-label", t("播放进度", "Playback progress"));
    playback = player({
      fps,
      root: live,
      onPlay() {
        originalVideo?.pause();
        playing = true;
        audio.currentTime = playback.frame / fps;
        startSound();
      },
      onPause() {
        playing = false;
        audio.pause();
      },
      render(frame) {
        const seconds = frame / fps;
        if (!playing || Math.abs(audio.currentTime - seconds) > 0.15) {
          audio.currentTime = seconds;
        }
        void draw(frame);
        return `${seconds.toFixed(2)} / ${duration.toFixed(2)} s`;
      },
    });
    for (const button of controls.querySelectorAll("[data-step]")) {
      button.addEventListener("click", () => {
        playback.pause();
        playback.seek(playback.frame + Number(button.dataset.step));
      });
    }
    originalVideo?.addEventListener("play", () => playback.pause());
  } catch (error) {
    clearTimeout(timeout);
    console.error(error);
    showFailure();
  }
}, { once: true });

for (const details of [original, study]) {
  details?.addEventListener("toggle", () => {
    if (details.open) playback?.pause();
    else details.querySelector("video")?.pause();
  });
}

scene.src = scene.dataset.src;
