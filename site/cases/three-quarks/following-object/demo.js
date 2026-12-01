import { loadTexture, startScene } from "../player.js";
import {
  AdditiveBlending, Bezier, BoxGeometry, ConeEmitter, ConstantColor, ConstantValue, DoubleSide,
  IntervalValue, Mesh, MeshBasicMaterial, ParticleSystem, PiecewiseBezier, RenderMode, SpeedOverLife, Vector4,
} from "../vendor.js";

startScene({ stillTime: 1, orbit: false }, async ({ scene, camera, batch }) => {
  const sprite = await loadTexture("particle_default.png");
  const cube = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ color: 0x00ff00 }));
  const stream = new ParticleSystem({
    duration: 5,
    looping: true,
    startLife: new IntervalValue(2, 3),
    startSpeed: new ConstantValue(20),
    startSize: new IntervalValue(1, 2),
    startColor: new ConstantColor(new Vector4(1, 1, 1, 1)),
    worldSpace: false,
    emissionOverTime: new ConstantValue(10),
    shape: new ConeEmitter({ radius: 0.1, angle: 0.1 }),
    material: new MeshBasicMaterial({ map: sprite, blending: AdditiveBlending, transparent: true, side: DoubleSide }),
    renderMode: RenderMode.BillBoard,
  });
  stream.addBehavior(new SpeedOverLife(new PiecewiseBezier([[new Bezier(1, 0.75, 0.5, 0), 0]])));
  cube.add(stream.emitter);
  scene.add(cube);
  batch.addSystem(stream);

  let time = 0;
  return seconds => {
    time += seconds;
    const x = 50 * Math.sin(time);
    const z = 50 * Math.cos(time);
    cube.position.set(x, 0, z);
    camera.position.set(x, 10, z + 10);
  };
});
