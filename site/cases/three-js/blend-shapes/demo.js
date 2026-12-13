// three.js webgl_morphtargets (MIT)
import {
  AmbientLight, BoxGeometry, BufferAttribute, Color, Mesh, MeshPhongMaterial, PointLight, Vector3,
} from "../webgl-vendor.js";
import { sceneView } from "../scene-view.js";

const { scene, camera, range, run } = sceneView(45, 1, 20, [0, 0, 10], true);
scene.background = new Color(0x8fbcd4);
scene.add(camera, new AmbientLight(0x8fbcd4, 1.5));
camera.add(new PointLight(0xffffff, 200));
const box = new BoxGeometry(2, 2, 2, 32, 32, 32);
const source = box.attributes.position;
const sphere = new Float32Array(source.array.length);
const twist = new Float32Array(source.array.length);
const vertex = new Vector3();
const axis = new Vector3(1, 0, 0);
function project(x, y, z) {
  return x * Math.sqrt(1 - y*y/2 - z*z/2 + y*y*z*z/3);
}
for (let i = 0; i < source.count; i++) {
  const { x, y, z } = vertex.fromBufferAttribute(source, i);
  sphere.set([project(x, y, z), project(y, z, x), project(z, x, y)], 3 * i);
  vertex.set(2 * x, y, z).applyAxisAngle(axis, Math.PI * x / 2).toArray(twist, 3 * i);
}
box.morphAttributes.position = [new BufferAttribute(sphere, 3), new BufferAttribute(twist, 3)];
const mesh = new Mesh(box, new MeshPhongMaterial({ color: 0xff0000, flatShading: true }));
scene.add(mesh);
range("sphere", "球化", "Spherify", 100, 0, v => { mesh.morphTargetInfluences[0] = v / 100; });
range("twist", "扭转", "Twist", 100, 0, v => { mesh.morphTargetInfluences[1] = v / 100; });
run();
