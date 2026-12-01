import { loadTexture, startScene } from "../player.js";
import {
  Bezier, ConstantColor, ConstantValue, IntervalValue, MeshBasicMaterial, ParticleSystem, PiecewiseBezier,
  PointEmitter, RenderMode, SpeedOverLife, Vector4,
} from "../vendor.js";

startScene({ stillTime: 1.2 }, async ({ scene, batch }) => {
  const sprite = await loadTexture("triangle_curve.png");
  const material = new MeshBasicMaterial({ map: sprite, transparent: true });
  const layouts = [
    [-5, RenderMode.VerticalBillBoard],
    [0, RenderMode.HorizontalBillBoard],
    [5, RenderMode.StretchedBillBoard, { speedFactor: 0, lengthFactor: 2 }],
  ];
  for (const [x, renderMode, rendererEmitterSettings] of layouts) {
    const system = new ParticleSystem({
      duration: 5,
      looping: true,
      startLife: new IntervalValue(4, 5),
      startSpeed: new ConstantValue(1),
      startSize: new IntervalValue(1, 2),
      startColor: new ConstantColor(new Vector4(1, 1, 1, 1)),
      emissionOverTime: new ConstantValue(0),
      emissionBursts: [{ time: 0, count: new ConstantValue(10), cycle: 1, interval: 0.01, probability: 1 }],
      shape: new PointEmitter(),
      material, renderMode, rendererEmitterSettings,
      renderOrder: 2,
    });
    system.addBehavior(new SpeedOverLife(new PiecewiseBezier([[new Bezier(1, 0.75, 0.5, 0), 0]])));
    system.emitter.position.x = x;
    scene.add(system.emitter);
    batch.addSystem(system);
  }
});
