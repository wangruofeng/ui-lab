// three.js webgl_math_orientation_transform (MIT)
import {
  ConeGeometry, Matrix4, Mesh, MeshBasicMaterial, MeshNormalMaterial, Quaternion, SphereGeometry,
} from "../webgl-vendor.js";
import { sceneView } from "../scene-view.js";
import { t } from "../stage.js";

const { scene, reduced, run } = sceneView(70, 0.01, 10, [0, 0, 5]);
const cone = new Mesh(new ConeGeometry(0.1, 0.5, 8).rotateX(Math.PI / 2), new MeshNormalMaterial());
const dot = new Mesh(new SphereGeometry(0.05), new MeshBasicMaterial({ color: 0xff0000 }));
const globe = new Mesh(new SphereGeometry(2, 32, 32),
  new MeshBasicMaterial({ color: 0xcccccc, wireframe: true, transparent: true, opacity: 0.3 }));
scene.add(cone, dot, globe);
const rotation = new Quaternion();
const instant = document.querySelector("#instant");
const next = document.querySelector("button");
next.textContent = t("换目标", "New target");
document.querySelector("label span").textContent = t("瞬间转向", "Instant turn");
let elapsed = 0;
function choose() {
  elapsed = 0;
  dot.position.randomDirection().multiplyScalar(2);
  rotation.setFromRotationMatrix(new Matrix4().lookAt(dot.position, cone.position, cone.up));
}
choose();
next.addEventListener("click", choose);
run(dt => {
  if (!reduced.matches && (elapsed += dt) >= 2) choose();
  if (cone.quaternion.angleTo(rotation) < 1e-6) return false;
  if (instant.checked) cone.quaternion.copy(rotation);
  else cone.quaternion.rotateTowards(rotation, Math.PI / 2 * dt);
  return true;
});
