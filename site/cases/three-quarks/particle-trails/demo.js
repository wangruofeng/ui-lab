import { startScene } from "../player.js";
import { CanvasTexture } from "../vendor.js";
import { addTrails } from "./effect.js";

startScene({ stillTime: 38 / 60 }, ({ scene, batch }) => {
  // The preset uses only a white disc with a soft edge from its original atlas.
  const disc = document.createElement("canvas");
  disc.width = disc.height = 128;
  const brush = disc.getContext("2d");
  const feather = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [stop, alpha] of [[0, 1], [0.57, 1], [0.62, 0.30], [0.72, 0.08], [0.83, 0], [1, 0]]) {
    feather.addColorStop(stop, `rgba(255,255,255,${alpha})`);
  }
  brush.fillStyle = feather;
  brush.fillRect(0, 0, 128, 128);
  const texture = new CanvasTexture(disc);
  const effect = addTrails(scene, batch, texture);
  effect.restart();
  let cycle = 0;
  return seconds => {
    cycle += seconds;
    if (cycle >= 5) {
      cycle %= 5;
      effect.restart();
    }
  };
});
