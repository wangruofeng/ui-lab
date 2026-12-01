import { QuarksLoader, QuarksUtil } from "./vendor.js";

export async function loadPreset(url) {
  const loader = new QuarksLoader();
  const effect = await loader.loadAsync(url.href);
  // three.js loadAsync uses parseAsync, bypassing QuarksLoader.parse's parent/child linking.
  loader.linkReference(effect);
  return effect;
}

export function cyclePresets(scene, batch, effects, interval) {
  for (const effect of effects) {
    scene.add(effect);
    QuarksUtil.addToBatchRenderer(effect, batch);
  }
  let next = 0;
  let elapsed = interval;
  return seconds => {
    elapsed += seconds;
    if (elapsed >= interval) {
      elapsed -= interval;
      QuarksUtil.restart(effects[next]);
      next = (next + 1) % effects.length;
    }
  };
}
