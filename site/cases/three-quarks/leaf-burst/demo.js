import { startScene } from "../player.js";
import {
  AxisAngleGenerator, Bezier, ConstantColor, ConstantValue, GLTFLoader, IntervalValue, ParticleSystem,
  PiecewiseBezier, PointEmitter, RandomQuatGenerator, RenderMode, Rotation3DOverLife,
  SpeedOverLife, Vector3, Vector4,
} from "../vendor.js";

startScene({ stillTime: 1.25 }, async ({ scene, batch }) => {
  const model = await new GLTFLoader().loadAsync(new URL("./leave.glb", import.meta.url).href);
  const leaf = model.scene.children[0];
  const leaves = new ParticleSystem({
    duration: 5,
    looping: true,
    instancingGeometry: leaf.geometry,
    startLife: new IntervalValue(4, 5),
    startSpeed: new ConstantValue(5),
    startSize: new IntervalValue(0.4, 0.5),
    startRotation: new RandomQuatGenerator(),
    startColor: new ConstantColor(new Vector4(1, 1, 1, 1)),
    worldSpace: false,
    emissionOverTime: new ConstantValue(0),
    emissionBursts: [{ time: 0, count: new ConstantValue(100), cycle: 1, interval: 0.01, probability: 1 }],
    shape: new PointEmitter(),
    material: leaf.material,
    renderOrder: 2,
    renderMode: RenderMode.Mesh,
  });
  leaves.addBehavior(new Rotation3DOverLife(
    new AxisAngleGenerator(new Vector3(0, 0.5, 0.2).normalize(), new ConstantValue(1)), false,
  ));
  leaves.addBehavior(new SpeedOverLife(new PiecewiseBezier([[new Bezier(1, 0.75, 0.5, 0), 0]])));
  leaves.emitter.position.x = 2;
  scene.add(leaves.emitter);
  batch.addSystem(leaves);
});
