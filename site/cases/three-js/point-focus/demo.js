// Adapted from three.js examples/webgl_interactive_points.html (MIT).
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, Points, ShaderMaterial } from "../webgl-vendor.js";
import { pickStage } from "../pick-stage.js";

// Adjacent box faces share edge vertices. Keep one selectable point per location.
const box = new BoxGeometry(200, 200, 200, 16, 16, 16);
const vertices = new Map();
const source = box.attributes.position;
for (const i of box.index.array) {
  const xyz = [source.getX(i), source.getY(i), source.getZ(i)];
  vertices.set(xyz.join(","), xyz);
}
box.dispose();
const geometry = new BufferGeometry();
geometry.setAttribute("position", new BufferAttribute(new Float32Array([...vertices.values()].flat()), 3));
const colors = new Float32Array(vertices.size * 3);
const color = new Color();
for (let i = 0; i < vertices.size; i++) {
  color.setHSL(0.01 + 0.1 * i / vertices.size, 1, 0.5).toArray(colors, i * 3);
}
geometry.setAttribute("customColor", new BufferAttribute(colors, 3));
const sizes = new BufferAttribute(new Float32Array(vertices.size).fill(10), 1);
geometry.setAttribute("size", sizes);
const material = new ShaderMaterial({
  uniforms: { density: { value: 1 } },
  vertexShader: `
    attribute float size;
    attribute vec3 customColor;
    uniform float density;
    varying vec3 tint;
    void main() {
      tint = customColor;
      vec4 eye = modelViewMatrix * vec4(position, 1.);
      gl_PointSize = size * density * 300. / -eye.z;
      gl_Position = projectionMatrix * eye;
    }`,
  fragmentShader: `
    varying vec3 tint;
    void main() {
      if (distance(gl_PointCoord, vec2(.5)) > .5) discard;
      gl_FragColor = vec4(tint, 1.);
    }`,
});
let previous;
pickStage({
  object: new Points(geometry, material), fov: 45, distance: 250, speed: [0.03, 0.06],
  labels: ["移动指针放大圆点", "Move the pointer to enlarge a point"],
  highlight(hit, scene, density) {
    material.uniforms.density.value = density;
    if (previous === hit?.index) return;
    if (previous !== undefined) sizes.setX(previous, 10);
    previous = hit?.index;
    if (hit) sizes.setX(previous, 25);
    sizes.needsUpdate = true;
  },
});
