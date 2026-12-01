// Migrated from TrailDemo at three.quarks 9d0445c. See three-quarks-LICENSE.txt.
import {
  MeshBasicMaterial, Vector3, AdditiveBlending, Bezier, ColorRange, ConstantValue,
  IntervalValue, PiecewiseBezier, ColorOverLife, RenderMode, SizeOverLife,
  ParticleSystem, RandomColorBetweenGradient, ConeEmitter, ApplyForce, ApplyCollision,
  Gradient, Vector4,
} from "../vendor.js";

export function addTrails(scene, batch, texture) {
  const beam = new ParticleSystem({
      duration: 5,
      looping: false,
      startLife: new IntervalValue(3.8, 4.4),
      startSpeed: new IntervalValue(10, 15),
      startSize: new ConstantValue(0.2),
      startColor: new ColorRange(new Vector4(1, 1, 1, 1), new Vector4(1, 1, 1, 1)),
      worldSpace: true,

      maxParticle: 10,
      emissionOverTime: new ConstantValue(0),
      emissionBursts: [
          {
              time: 0,
              count: new ConstantValue(100),
              cycle: 1,
              interval: 0.01,
              probability: 1,
          },
      ],

      shape: new ConeEmitter({radius: 0.1, angle: 1}),
      material: new MeshBasicMaterial({
          map: texture,
          blending: AdditiveBlending,
          transparent: true,
      }),
      renderMode: RenderMode.Trail,
      rendererEmitterSettings: {
          startLength: new ConstantValue(20),
      },
      startTileIndex: new ConstantValue(0),
      uTileCount: 1,
      vTileCount: 1,
      renderOrder: 0,
  });
  beam.emitter.name = 'beam';
  beam.addBehavior(new SizeOverLife(new PiecewiseBezier([[new Bezier(1, 0.95, 0.75, 0), 0]])));
  beam.addBehavior(
      new ColorOverLife(
          new RandomColorBetweenGradient(
              new Gradient(
                  [
                      [new Vector3(1, 0, 0), 0],
                      [new Vector3(1, 0, 0), 0],
                  ],
                  [
                      [1, 0],
                      [1, 1],
                  ]
              ),
              new Gradient(
                  [
                      [new Vector3(0, 1, 0), 0],
                      [new Vector3(0, 1, 0), 1],
                  ],
                  [
                      [1, 0],
                      [1, 1],
                  ]
              )
          )
      )
  );
  beam.addBehavior(new ApplyForce(new Vector3(0, -1, 0), new ConstantValue(20)));
  beam.addBehavior(
      new ApplyCollision(
          {
              resolve(pos, normal) {
                  if (pos.y <= -6) {
                      normal.set(0, 1, 0);
                      return true;
                  } else {
                      return false;
                  }
              },
          },
          0.6
      )
  );
  beam.emitter.rotation.x = -Math.PI / 2;
  scene.add(beam.emitter);
  batch.addSystem(beam);
  return beam;
}
