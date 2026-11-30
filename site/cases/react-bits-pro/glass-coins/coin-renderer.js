const vertexSource = `
attribute vec2 a_corner;
uniform vec2 u_center;
uniform vec2 u_view;
uniform float u_radius;
varying vec2 v_point;

void main() {
  v_point = a_corner * 1.34;
  gl_Position = vec4((u_center + v_point * u_radius) * 2.0 / u_view, 0.0, 1.0);
}
`;

const fragmentSource = `
precision highp float;
varying vec2 v_point;
uniform mat3 u_rotation;
uniform vec3 u_glass;
uniform vec3 u_light;
uniform float u_glow;
uniform float u_halfDepth;
uniform float u_bevel;
uniform float u_opacity;

// Intersection of the flat faces, cylindrical wall and 45-degree bevels.
float coinDistance(vec3 p) {
  vec2 edge = vec2(length(p.xy) - 1.0, abs(p.z) - u_halfDepth);
  return max(max(edge.x, edge.y), (edge.x + edge.y + u_bevel) * 0.7071068);
}

vec3 surfaceNormal(vec3 p) {
  vec2 edge = vec2(length(p.xy) - 1.0, abs(p.z) - u_halfDepth);
  vec3 wall = vec3(normalize(p.xy + 0.00001), 0.0);
  vec3 face = vec3(0.0, 0.0, sign(p.z));
  float diagonal = (edge.x + edge.y + u_bevel) * 0.7071068;
  vec3 normal = mix(wall, face, smoothstep(-0.008, 0.008, edge.y - edge.x));
  return normalize(mix(normal, normalize(wall + face), smoothstep(-0.008, 0.008, diagonal - max(edge.x, edge.y))));
}

// Studio lights give the wall broad bands and the bevels thin glints.
float panel(vec3 ray, vec3 axis, float width, float softness) {
  return smoothstep(width, width + softness, dot(ray, axis));
}

float studio(vec3 ray) {
  return 0.96 * panel(ray, normalize(vec3(-0.8, 0.6, 0.35)), 0.49, 0.11)
       + 0.85 * panel(ray, normalize(vec3(0.85, -0.45, 0.2)), 0.62, 0.05)
       + 0.42 * panel(ray, normalize(vec3(-0.2, -0.9, -0.55)), 0.58, 0.04)
       + 0.55 * panel(ray, normalize(vec3(0.55, 0.70, -0.5)), 0.70, 0.04);
}

vec3 toView(vec3 local) {
  return vec3(dot(u_rotation[0], local), dot(u_rotation[1], local), dot(u_rotation[2], local));
}

void main() {
  vec3 start = u_rotation * vec3(v_point, 1.4);
  vec3 direction = -u_rotation[2];
  vec3 point = start;
  float distance = 0.0;
  float nearest = 1.0;
  for (int step = 0; step < 28; step++) {
    point = start + direction * distance;
    float gap = coinDistance(point);
    nearest = min(nearest, gap);
    if (gap < 0.0015 || distance > 2.8) break;
    distance += gap;
  }

  if (nearest > 0.002) {
    float halo = exp(-nearest * 18.0) * 0.25 * u_glow;
    if (halo < 0.003) discard;
    gl_FragColor = vec4(u_light * 0.76, min(halo, 0.65) * u_opacity);
    return;
  }

  vec3 normal = surfaceNormal(point);
  float incidence = max(0.0, dot(normal, -direction));
  float fresnel = 0.055 + 0.945 * pow(1.0 - incidence, 3.0);
  vec3 reflected = toView(reflect(direction, normal));
  vec3 refracted = refract(direction, normal, 1.0 / 1.45);

  // A second intersection provides the rear rim and the tint through the glass.
  // Take a small step inside first so the entry surface is not counted as an exit.
  vec3 inside = point + refracted * 0.015;
  float path = 0.015;
  for (int step = 0; step < 16; step++) {
    float gap = -coinDistance(inside);
    float stride = max(0.003, gap);
    inside += refracted * stride;
    path += stride;
    if (gap < 0.001) break;
  }
  vec3 exitNormal = surfaceNormal(inside);
  vec3 transmitted = refract(refracted, -exitNormal, 1.45);
  float internalReflection = 1.0 - step(0.01, dot(transmitted, transmitted));
  vec3 innerRay = mix(transmitted, reflect(refracted, exitNormal), internalReflection);

  float wall = 1.0 - abs(normal.z);
  float rearRim = 1.0 - abs(exitNormal.z);
  float radial = length(point.xy);
  float reflections = studio(reflected);
  float transmission = studio(toView(innerRay));
  float facet = smoothstep(0.18, 0.78, sin(atan(point.y, point.x) * 22.0));
  float bands = wall * (0.10 + 0.09 * facet + 0.69 * reflections);
  float contour = rearRim * (0.20 + 0.34 * transmission + 0.16 * internalReflection);
  float sparkle = pow(fresnel, 1.5) * (0.34 + reflections * 0.62);

  // A softbox viewed through the disk makes an offset light band across the face.
  // The amount that reaches the viewer changes with the angle of the disk.
  float lightPosition = dot(v_point, vec2(-0.62, 0.78)) + reflected.y * 0.28;
  float lightBand = smoothstep(-0.28, -0.09, lightPosition)
                  * (1.0 - smoothstep(0.21, 0.40, lightPosition));
  float faceLight = (0.055 + 0.23 * reflections) * lightBand * (1.0 - wall);
  float innerEdge = smoothstep(0.89, 0.97, radial) * (1.0 - wall);
  float bevelLight = 0.58 * (1.0 - abs(2.0 * wall - 1.0)) * (0.43 + reflections);

  vec3 tint = pow(u_glass, vec3(0.54));
  vec3 highlight = mix(u_light, vec3(0.88, 0.90, 1.0), 0.38);
  vec3 body = tint * (0.15 + 0.15 * exp(-path)) + highlight * (faceLight + 0.13 * transmission);
  vec3 color = body + highlight * (bands + contour + sparkle + bevelLight);
  color += highlight * innerEdge * (0.12 + 0.23 * reflections);
  color += vec3(0.30, 0.41, 0.84) * pow(1.0 - incidence, 4.0) * rearRim * 0.28;
  gl_FragColor = vec4(color, mix(0.88, 0.99, max(wall, rearRim)) * u_opacity);
}
`;

function shader(gl, type, source) {
  const compiled = gl.createShader(type);
  gl.shaderSource(compiled, source);
  gl.compileShader(compiled);
  if (!gl.getShaderParameter(compiled, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(compiled));
  }
  return compiled;
}

export function createCoinRenderer(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  gl.attachShader(program, shader(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, shader(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a_corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {};
  for (const name of ["center", "view", "radius", "rotation", "glass", "light", "glow", "halfDepth", "bevel", "opacity"]) {
    uniforms[name] = gl.getUniformLocation(program, `u_${name}`);
  }
  gl.clearColor(0.043, 0.043, 0.043, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  return {
    resize(width, height) {
      const resolution = Math.min(Math.max(devicePixelRatio, 1.25), 1.5, 1160 / width);
      canvas.width = Math.max(1, Math.round(width * resolution));
      canvas.height = Math.max(1, Math.round(height * resolution));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    setMaterial({ glass, light, glow, thickness, bevel }) {
      gl.uniform3fv(uniforms.glass, glass);
      gl.uniform3fv(uniforms.light, light);
      gl.uniform1f(uniforms.glow, glow / 100);
      gl.uniform1f(uniforms.halfDepth, thickness / 100);
      gl.uniform1f(uniforms.bevel, thickness * bevel / 5000);
    },
    draw(coins, width, height) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.view, width, height);
      for (const coin of coins) {
        gl.uniform2f(uniforms.center, coin.x, coin.y);
        gl.uniform1f(uniforms.radius, coin.radius);
        gl.uniform1f(uniforms.opacity, coin.opacity);
        const c = Math.cos(coin.axis);
        const s = Math.sin(coin.axis);
        const tilt = Math.cos(coin.turn);
        const normal = Math.sin(coin.turn);
        gl.uniformMatrix3fv(uniforms.rotation, false, [
          c * tilt, -s, c * normal,
          s * tilt, c, s * normal,
          -normal, 0, tilt,
        ]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    },
  };
}
