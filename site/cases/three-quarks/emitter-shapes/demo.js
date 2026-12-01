import { loadTexture, startScene } from "../player.js";
import { cyclePresets } from "../presets.js";
import {
  AdditiveBlending, CircleEmitter, ConeEmitter, ConstantValue, DonutEmitter, DoubleSide, EmitterMode,
  FontLoader, GridEmitter, HemisphereEmitter, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  ParticleSystem, PointEmitter, RandomColor, RectangleEmitter, RenderMode, SphereEmitter, TextGeometry, Vector4,
} from "../vendor.js";

startScene({ stillTime: 1 }, async ({ scene, batch }) => {
  const [atlas, font] = await Promise.all([
    loadTexture("texture1.png"),
    new FontLoader().loadAsync(new URL("./helvetiker_regular.typeface.json", import.meta.url).href),
  ]);
  const particleMaterial = new MeshBasicMaterial({
    map: atlas, blending: AdditiveBlending, transparent: true, side: DoubleSide,
  });
  const labelMaterial = new MeshLambertMaterial({ color: 0x999999 });
  const labelSettings = {
    font, size: 0.4, depth: 0.02, curveSegments: 8,
    bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelOffset: 0, bevelSegments: 2,
  };
  const shell = { radius: 1, thickness: 0.2, arc: 2 * Math.PI };
  const shapes = [
    ["Point", -5, -5, new PointEmitter()],
    ["Sphere", -5, 0, new SphereEmitter(shell)],
    ["Hemisphere", -5, 5, new HemisphereEmitter(shell), -Math.PI / 2],
    ["Cone", 0, -5, new ConeEmitter({ ...shell, thickness: 1, angle: Math.PI / 4 })],
    ["Circle", 0, 0, new CircleEmitter(shell)],
    ["Donut", 0, 5, new DonutEmitter({ ...shell, radius: 2, thickness: 1, donutRadius: 0.2 })],
    ["Rectangle", 5, -5, new RectangleEmitter({
      width: 2, height: 2, thickness: 0.2, mode: EmitterMode.Loop, spread: 0, speed: new ConstantValue(1),
    })],
    ["Grid", 5, 0, new GridEmitter({ width: 2, height: 2, row: 10, column: 10 })],
  ];
  const emitters = shapes.map(([name, x, y, shape, rotationX = 0]) => {
    const system = new ParticleSystem({
      duration: 5,
      looping: true,
      startLife: new ConstantValue(1),
      startSpeed: new ConstantValue(1),
      startSize: new ConstantValue(0.1),
      startColor: new RandomColor(new Vector4(1, 0.91, 0.51, 1), new Vector4(1, 0.44, 0.16, 1)),
      worldSpace: true,
      emissionOverTime: new ConstantValue(1000),
      shape,
      material: particleMaterial,
      renderMode: RenderMode.BillBoard,
      uTileCount: 10,
      vTileCount: 10,
      renderOrder: 1,
    });
    system.emitter.name = name;
    system.emitter.position.set(x, y, 2);
    system.emitter.rotation.x = rotationX;
    const label = new Mesh(new TextGeometry(name, labelSettings), labelMaterial);
    label.position.set(x, y - 2, 2);
    scene.add(label);
    return system.emitter;
  });
  return cyclePresets(scene, batch, emitters, 10 / emitters.length);
});
