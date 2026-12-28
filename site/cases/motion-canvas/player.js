import { Player, Stage } from "./projects/runtime.js";
import { collection } from "./cases.js";
const params = new URLSearchParams(location.search),
  en = params.get("lang") === "en";
const id = params.get("case");
if (!collection.categories.some((g) => g.items.some((item) => item.variant === "motion-canvas/projects/" + id)))
  throw Error("Unknown scene");
const container = document.querySelector("#stage"),
  toggle = document.querySelector("#toggle"),
  restart = document.querySelector("#restart"),
  range = document.querySelector("input"),
  out = document.querySelector("output");
document.documentElement.lang = en ? "en" : "zh-CN";
range.setAttribute("aria-label", en ? "Progress" : "播放进度");
restart.textContent = en ? "Replay" : "重播";
const [{ default: project }] = await Promise.all([
  import("./projects/src/" + id + ".js"),
  document.fonts.load('700 24px "JetBrains Mono"'),
  document.fonts.load('24px "JetBrains Mono"'),
]);
const settings = project.meta.getFullRenderingSettings();
settings.resolutionScale = Math.min(1, 1280 / settings.size.x);
settings.fps = 30;
const stage = new Stage();
stage.configure(settings);
container.append(stage.finalBuffer);
const player = new Player(project, settings);
// Motion Canvas 3.17.2 normally seeks directly into the second scene.
// Replay from the first so a seek during the slide also draws the outgoing frame.
if (id === "transitions") {
  const first = player.playback.currentScene;
  player.playback.findBestScene = () => first;
}
player.onRender.subscribe(() => stage.render(player.playback.currentScene, player.playback.previousScene));
let playing = false;
function play(v) {
  playing = v;
  player.togglePlayback(v);
  toggle.textContent = v ? (en ? "Pause" : "暂停") : en ? "Play" : "播放";
}
player.onFrameChanged.subscribe((frame) => {
  range.value = frame;
  out.value = Math.round((100 * range.value) / range.max) + "%";
});
player.onDurationChanged.subscribe((frames) => {
  if (frames < 2) return;
  range.max = frames - 1;
  range.disabled = toggle.disabled = restart.disabled = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) player.requestSeek(Math.floor(frames / 2));
  play(!reduced);
});
range.oninput = () => {
  play(false);
  player.requestSeek(+range.value);
};
toggle.onclick = () => play(!playing);
restart.onclick = () => {
  player.requestSeek(0);
  play(true);
};
window.addEventListener("pagehide", () => player.deactivate());
