// three.js webgl_points_waves (MIT)
import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2 } from "../webgl-vendor.js";
import { sceneView } from "../scene-view.js";

const { scene, camera, canvas, reduced, refresh, run } = sceneView(75, 1, 10000, [0, 0, 1000]);
const grid = new BufferGeometry();
const positions = new BufferAttribute(new Float32Array(2500 * 3), 3);
const sizes = new BufferAttribute(new Float32Array(2500), 1);
for (let i = 0; i < sizes.count; i++) {
  positions.setXYZ(i, Math.floor(i / 50) * 100 - 2500, 0, i % 50 * 100 - 2500);
}
grid.setAttribute("position", positions);
grid.setAttribute("scale", sizes);
const material = new ShaderMaterial({
  uniforms: { pointScale: { value: 300 } },
  vertexShader: `
    uniform float pointScale;
    attribute float scale;
    void main() {
      vec4 eye = modelViewMatrix * vec4(position, 1.);
      gl_Position = projectionMatrix * eye;
      gl_PointSize = scale * pointScale / -eye.z;
    }`,
  fragmentShader: `
    void main() {
      if (distance(gl_PointCoord, vec2(.5)) > .475) discard;
      gl_FragColor = vec4(1.);
    }`,
});
scene.add(new Points(grid, material));
const offset = new Vector2();
function move(event) {
  offset.set(event.clientX - innerWidth / 2, innerHeight / 2 - event.clientY);
  refresh();
}
canvas.addEventListener("pointermove", move);
canvas.addEventListener("pointerdown", move);
let phase = 0;
let ready = false;
run(dt => {
  // Scale the reference point size down in short preview frames.
  material.uniforms.pointScale.value = Math.min(300, canvas.height * 0.4);
  const rate = reduced.matches ? 1 : 1 - Math.pow(0.95, dt * 60);
  camera.position.x += (offset.x - camera.position.x) * rate;
  camera.position.y += (offset.y - camera.position.y) * rate;
  camera.lookAt(scene.position);
  if (ready && reduced.matches) return false;
  ready = true;
  phase += dt * 6;
  for (let i = 0; i < sizes.count; i++) {
    const wave = Math.sin((Math.floor(i / 50) + phase) * 0.3) + Math.sin((i % 50 + phase) * 0.5);
    positions.setY(i, wave * 50);
    sizes.setX(i, (wave + 2) * 20);
  }
  positions.needsUpdate = sizes.needsUpdate = true;
  return true;
});
