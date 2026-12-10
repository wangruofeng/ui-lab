import { player } from "../../../demos/frame-controls/player.js";

export async function nativeScene(iframe, preset) {
  const viewport = iframe.parentElement;
  const fit = () => { iframe.style.transform = `scale(${viewport.clientWidth / iframe.width})`; };
  const observer = new ResizeObserver(fit);
  observer.observe(viewport);
  fit();
  const loaded = new Promise(resolve => iframe.addEventListener("load", resolve, { once: true }));
  iframe.src = preset.scene;
  await loaded;
  const scene = iframe.contentWindow;
  const deadline = performance.now() + 12000;
  while (!scene.__playerReady && performance.now() < deadline) {
    if (scene.__hfStartupError) throw new Error(scene.__hfStartupError);
    await new Promise(resolve => setTimeout(resolve, 40));
  }
  const transport = scene.__player;
  if (!transport) throw new Error("HyperFrames player unavailable");
  let timeout;
  try {
    await Promise.race([
      Promise.all(Object.values(scene.__hf?.buildReady ?? {})),
      new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error("Scene initialization timed out")), 30000);
      }),
    ]);
  } catch (error) {
    observer.disconnect();
    throw error;
  } finally {
    clearTimeout(timeout);
  }
  if (preset.static) {
    transport.seek(0);
    viewport.parentElement.querySelector(".transport").remove();
    return;
  }
  const duration = transport.getDuration();
  if (!(duration > 0)) throw new Error("Missing scene duration");
  const fps = Number(scene.document.querySelector("[data-fps]")?.dataset.fps) || 30;
  const range = document.querySelector("#frame");
  range.max = Math.ceil(duration * fps);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) range.value = Math.round(range.max / 2);
  player({
    fps, autoplay: true, reverse: preset.reverse, loop: new URLSearchParams(location.search).has("tile"),
    render(frame) {
      const seconds = Math.min(frame / fps, duration);
      transport.seek(seconds);
      return `${seconds.toFixed(1)} / ${duration.toFixed(1)} s`;
    },
  });
}
