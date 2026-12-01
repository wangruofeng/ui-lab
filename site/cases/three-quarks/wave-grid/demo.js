import { loadTexture, startScene } from "../player.js";
import {
  AdditiveBlending, ConstantColor, ConstantValue, GridEmitter, MeshBasicMaterial,
  ParticleSystem, RenderMode, Vector4,
} from "../vendor.js";

startScene({ stillTime: 0.75 }, async ({ scene, batch }) => {
  const atlas = await loadTexture("texture1.png");
  const grid = new ParticleSystem({
    duration: 10000,
    looping: false,
    startLife: new ConstantValue(10000),
    startSpeed: new ConstantValue(0),
    startSize: new ConstantValue(0.1),
    startColor: new ConstantColor(new Vector4(1, 1, 1, 1)),
    emissionOverTime: new ConstantValue(0),
    emissionBursts: [{ time: 0, count: new ConstantValue(2500), cycle: 1, interval: 1, probability: 1 }],
    shape: new GridEmitter({ width: 15, height: 15, column: 50, row: 50 }),
    material: new MeshBasicMaterial({ map: atlas, blending: AdditiveBlending, transparent: true }),
    renderMode: RenderMode.BillBoard,
    uTileCount: 10,
    vTileCount: 10,
  });
  let time = 0;
  grid.addBehavior({
    type: "SinWave",
    initialize() {},
    reset() { time = 0; },
    frameUpdate(seconds) { time += seconds; },
    update({ position }) {
      position.z = 5 * Math.sin(time * 2 + (position.x + position.y) / 5) - 2.5;
    },
  });
  grid.emitter.scale.setScalar(0.8);
  scene.add(grid.emitter);
  batch.addSystem(grid);
});
