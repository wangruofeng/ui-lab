import { startScene } from "../player.js";
import { cyclePresets, loadPreset } from "../presets.js";

startScene({ stillTime: 2.22 }, async ({ scene, batch }) => {
  const [bubbles, shockwave] = await Promise.all([
    loadPreset(new URL("./bubbles.json", import.meta.url)),
    loadPreset(new URL("./shockwave.json", import.meta.url)),
  ]);
  bubbles.position.x = -5;
  bubbles.scale.setScalar(2);
  shockwave.position.x = 5;
  // The official player staggers restarts by asset arrival. Keep the blue-first order
  // seen on a fresh load so local caching cannot flip the phase between visits.
  return cyclePresets(scene, batch, [shockwave, bubbles], 1);
});
