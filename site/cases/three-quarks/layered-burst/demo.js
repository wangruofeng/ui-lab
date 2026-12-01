import { startScene } from "../player.js";
import { cyclePresets, loadPreset } from "../presets.js";

startScene({ stillTime: 0.23 }, async ({ scene, batch }) => {
  const burst = await loadPreset(new URL("./burst.json", import.meta.url));
  return cyclePresets(scene, batch, [burst], 2);
});
