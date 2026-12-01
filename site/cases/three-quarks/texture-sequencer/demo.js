import { loadTexture, startScene } from "../player.js";
import {
  ApplySequences, ConstantValue, GridEmitter, IntervalValue, MeshBasicMaterial, ParticleSystem,
  RandomColor, RenderMode, TextureSequencer, Vector3, Vector4,
} from "../vendor.js";

startScene({ stillTime: 4 }, async ({ scene, batch }) => {
  const [disc, text, logo] = await Promise.all([
    loadTexture("disc.png"), loadTexture("text_texture.png"), loadTexture("logo_texture.png"),
  ]);
  const system = new ParticleSystem({
    duration: 8,
    looping: true,
    startLife: new ConstantValue(7.8),
    startSpeed: new ConstantValue(0),
    startSize: new IntervalValue(0.05, 0.2),
    startColor: new RandomColor(new Vector4(0, 1, 1, 1), new Vector4(1, 0, 1, 1)),
    worldSpace: false,
    emissionOverTime: new ConstantValue(0),
    emissionBursts: [{ time: 0, count: new ConstantValue(1500), cycle: 1, interval: 1, probability: 1 }],
    shape: new GridEmitter({ width: 15, height: 15, column: 50, row: 50 }),
    material: new MeshBasicMaterial({ map: disc, transparent: true }),
    renderMode: RenderMode.BillBoard,
  });
  const wordmark = new TextureSequencer(0.08, 0.08, new Vector3(-8, 1, 0));
  wordmark.fromImage(text.image, 0.5);
  const symbol = new TextureSequencer(0.08, 0.08, new Vector3(-4, 0, 0));
  symbol.fromImage(logo.image, 0.3);
  const sequence = new ApplySequences(0.001);
  sequence.appendSequencer(new IntervalValue(1, 2), wordmark);
  sequence.appendSequencer(new IntervalValue(5, 6), symbol);
  system.addBehavior(sequence);
  scene.add(system.emitter);
  batch.addSystem(system);
});
