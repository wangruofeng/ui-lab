// Adapted from three.js examples/webgl_interactive_buffergeometry.html (MIT).
import {
  AmbientLight, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide,
  Fog, Line, LineBasicMaterial, Mesh, MeshPhongMaterial,
} from "../webgl-vendor.js";
import { pickStage } from "../pick-stage.js";

const positions = new Float32Array(5000 * 9);
const colors = new Float32Array(positions.length);
for (let i = 0; i < positions.length; i += 9) {
  const center = [Math.random(), Math.random(), Math.random()];
  for (let j = 0; j < 9; j++) {
    const value = center[j % 3];
    positions[i + j] = (value - 0.5) * 800 + (Math.random() - 0.5) * 120;
    colors[i + j] = value;
  }
}
const geometry = new BufferGeometry();
geometry.setAttribute("position", new BufferAttribute(positions, 3));
geometry.setAttribute("color", new BufferAttribute(colors, 3));
geometry.computeVertexNormals();
const mesh = new Mesh(geometry, new MeshPhongMaterial({
  color: 0xaaaaaa, specular: 0xffffff, shininess: 250, side: DoubleSide, vertexColors: true,
}));
const path = new BufferAttribute(new Float32Array(12), 3);
const outline = new Line(new BufferGeometry().setAttribute("position", path),
  new LineBasicMaterial({ color: 0xffffff, depthTest: false }));
outline.frustumCulled = false;
outline.renderOrder = 1;
const scene = pickStage({
  object: mesh, fov: 27, distance: 2750, speed: [0.15, 0.25],
  labels: ["移动指针描出三角面", "Move the pointer to outline a triangle"],
  highlight(hit) {
    outline.visible = Boolean(hit);
    if (!hit) return;
    const { a, b, c } = hit.face;
    [a, b, c, a].forEach((index, i) => path.copyAt(i, geometry.attributes.position, index));
    path.needsUpdate = true;
    outline.quaternion.copy(mesh.quaternion);
  },
});
scene.background = new Color(0x050505);
scene.fog = new Fog(0x050505, 2000, 3500);
const key = new DirectionalLight(0xffffff, 1.5);
key.position.set(1, 1, 1);
const fill = new DirectionalLight(0xffffff, 4.5);
fill.position.set(0, -1, 0);
scene.add(outline, key, fill, new AmbientLight(0x444444, 3));
