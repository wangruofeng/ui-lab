import { canvas, label, fill, disk, loop, activate } from "../drawing.js";

label("点击播放或暂停，方向键单步前进", "Click to toggle playback. Step with the arrow keys");
let x = 25, playing = false;
function advance() {
  fill("black");
  disk(x, 200, 25, "hsl(" + Math.max(0, x / 3) + " 82% 50%)");
  x = x >= 745 ? -25 : x + 5;
}
advance();
const play = loop(advance, false);
activate(() => {
  playing = !playing;
  play(playing);
});
canvas.onkeydown = e => {
  if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
  if (!playing) advance();
};
