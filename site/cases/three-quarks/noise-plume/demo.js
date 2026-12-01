import { loadTexture, startScene } from "../player.js";
import {
  AdditiveBlending, ConeEmitter, ConstantColor, ConstantValue, DoubleSide, IntervalValue,
  MeshBasicMaterial, Noise, ParticleSystem, RenderMode, Vector4,
} from "../vendor.js";

startScene({ stillTime: 2 }, async ({ scene, batch }) => {
  const disc = await loadTexture("disc.png");
  const plume = new ParticleSystem({
    duration: 1,
    looping: true,
    startLife: new ConstantValue(4),
    startSpeed: new IntervalValue(5, 6),
    startSize: new ConstantValue(0.1),
    startColor: new ConstantColor(new Vector4(1, 1, 1, 1)),
    worldSpace: true,
    emissionOverTime: new ConstantValue(500),
    shape: new ConeEmitter({ radius: 0.5, angle: 0.5 }),
    material: new MeshBasicMaterial({ map: disc, transparent: true, blending: AdditiveBlending, side: DoubleSide }),
    renderMode: RenderMode.BillBoard,
  });
  plume.addBehavior(new Noise(new ConstantValue(1), new ConstantValue(2)));
  plume.emitter.rotation.x = -Math.PI / 2;
  plume.emitter.position.y = -8;
  scene.add(plume.emitter);
  batch.addSystem(plume);
});
