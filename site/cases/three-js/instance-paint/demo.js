// three.js webgl_instancing_raycast (MIT)
import {
  Color, HemisphereLight, IcosahedronGeometry, InstancedMesh, Matrix4,
  MeshPhongMaterial, Raycaster, Vector2,
} from "../webgl-vendor.js";
import { sceneView } from "../scene-view.js";

const { scene, camera, canvas, controls, reduced, range, refresh, run } =
  sceneView(60, 0.1, 100, [10, 10, 10], true);
const balls = new InstancedMesh(new IcosahedronGeometry(0.5, 3), new MeshPhongMaterial(), 1000);
const matrix = new Matrix4();
const white = new Color(0xffffff);
for (let i = 0; i < 1000; i++) {
  balls.setMatrixAt(i, matrix.setPosition(4.5 - Math.floor(i / 100), 4.5 - Math.floor(i / 10) % 10, 4.5 - i % 10));
  balls.setColorAt(i, white);
}
scene.add(balls, new HemisphereLight(0xffffff, 0x888888, 3));
range("count", "数量", "Count", 1000, 1000, value => { balls.count = value; });

const ray = new Raycaster();
const pointer = new Vector2();
const color = new Color();
let inside = false;
let changed = false;
function move(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.set(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
  inside = changed = true;
}
canvas.addEventListener("pointerdown", move);
canvas.addEventListener("pointermove", move);
canvas.addEventListener("pointerleave", () => { inside = false; });
controls.addEventListener("change", () => { changed = true; });
run(() => {
  controls.enableDamping = !reduced.matches;
  controls.update();
  if (!inside || !changed) return;
  changed = false;
  camera.updateMatrixWorld();
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObject(balls)[0];
  if (!hit) return;
  balls.getColorAt(hit.instanceId, color);
  if (!color.equals(white)) return;
  balls.setColorAt(hit.instanceId, color.setHex(Math.random() * 0xffffff));
  balls.instanceColor.needsUpdate = true;
  refresh();
});
