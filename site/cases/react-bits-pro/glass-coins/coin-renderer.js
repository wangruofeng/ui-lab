const vertexSource = `
attribute vec2 a_corner;
uniform vec2 u_center;
uniform vec2 u_view;
uniform float u_radius;
varying vec2 v_point;

void main() {
  v_point = a_corner * 1.45;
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
uniform float u_ior;
uniform float u_dispersion;
uniform float u_density;
uniform float u_frost;
uniform float u_intensity;
uniform mat2 u_lightRotation;
uniform vec3 u_background;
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

// Three rectangular studio lights produce continuous reflections across the cut edges.
float studio(vec3 ray, vec2 location) {
  ray.xy = u_lightRotation * ray.xy;
  float soft = 0.025 + u_frost * 0.16;
  vec2 uv = ray.xy + location * 0.18;
  float ceiling = smoothstep(0.12 - soft, 0.12 + soft, uv.y + 0.24 * uv.x);
  float strip = 1.0 - smoothstep(0.12, 0.12 + soft, abs(uv.x + uv.y * 0.4 - 0.37));
  float bounce = smoothstep(0.48, 0.48 + soft, -uv.x - uv.y * 0.4);
  return 0.52 * ceiling + strip * 0.85 + bounce * 0.46;
}

vec3 toView(vec3 local) {
  return vec3(dot(u_rotation[0], local), dot(u_rotation[1], local), dot(u_rotation[2], local));
}

// A ray inside this convex solid crosses exactly one exit surface.
vec3 exitPoint(vec3 entry, vec3 ray) {
  float low = 0.0, high = 2.6;
  for (int step = 0; step < 10; step++) {
    float middle = (low + high) * 0.5;
    if (coinDistance(entry + ray * middle) < 0.0) low = middle;
    else high = middle;
  }
  return entry + ray * ((low + high) * 0.5);
}

void main() {
  vec3 start = u_rotation * vec3(v_point, 1.65);
  vec3 direction = -u_rotation[2];
  float distance = 0.0, nearest = 1.0, gap = 1.0;
  vec3 point = start;
  for (int step = 0; step < 40; step++) {
    point = start + direction * distance;
    gap = coinDistance(point);
    nearest = min(nearest, gap);
    if (gap < 0.0007 || distance > 3.35) break;
    distance += gap;
  }
  if (gap >= 0.0007) {
    float halo = (0.23 * exp(-nearest * 9.0) + 0.30 * exp(-nearest * 44.0)) * u_glow;
    if (halo < 0.002) discard;
    vec3 bloom = mix(u_glass, u_light, 0.46) * u_intensity;
    gl_FragColor = vec4(bloom, min(0.78, halo) * u_opacity);
    return;
  }

  vec3 normal = surfaceNormal(point);
  vec3 reflected = toView(reflect(direction, normal));
  vec3 inside = refract(direction, normal, 1.0 / u_ior);
  vec3 back = exitPoint(point + inside * 0.004, inside);
  vec3 rearNormal = surfaceNormal(back);
  vec3 transmitted = refract(inside, -rearNormal, u_ior);
  if (dot(transmitted, transmitted) < 0.001) transmitted = reflect(inside, rearNormal);
  float path = length(back - point);
  float wall = 1.0 - abs(normal.z);
  float rear = 1.0 - abs(rearNormal.z);
  float bevel = clamp((1.0 - abs(abs(normal.z) - 0.7071) / 0.23), 0.0, 1.0);
  float incidence = clamp(dot(-direction, normal), 0.0, 1.0);
  float fresnel = pow(1.0 - incidence, 3.0);
  float frontLight = studio(reflected, v_point);
  float backLight = studio(toView(transmitted), v_point);
  float innerLine = 1.0 - smoothstep(0.001, 0.017, abs(length(back.xy) - (1.0 - u_bevel)));
  float outerLine = 1.0 - smoothstep(0.002, 0.015, abs(length(point.xy) - (1.0 - u_bevel)));

  vec3 tint = mix(pow(u_glass, vec3(0.72)), u_light, 0.22);
  vec3 lamp = mix(u_light, vec3(1.0), 0.35);
  // A softbox seen in the flat face has a broad reflection with a soft cutoff.
  // Its position moves across the glass as the coin rocks past the camera.
  vec2 reflectedXY = u_lightRotation * reflected.xy;
  vec2 screen = u_lightRotation * v_point;
  float softbox = smoothstep(-0.15 - u_frost * 0.16, 0.08 + u_frost * 0.16,
    screen.y * 0.68 + screen.x * 0.22 + reflectedXY.y * 0.8 - reflectedXY.x * 0.65);
  float absorption = exp(-u_density * path * 1.6);
  float lighting = 0.06 + 0.35 * frontLight + 0.13 * backLight;
  vec3 face = mix(u_background, tint * (0.47 + softbox * 0.25), absorption);
  face += u_light * (lighting + softbox * (0.18 + 0.09 * frontLight)) * absorption;
  float keyLight = smoothstep(-0.48, 0.64, reflectedXY.x + 0.44 * reflectedXY.y + 0.22 * screen.x);
  face += lamp * pow(incidence, 2.0) * (0.09 + 0.46 * keyLight) * absorption;
  // Light crossing the cylindrical wall meets the far bevel again. Two bright
  // lips enclose the darker, visibly thick belt between front and back.
  float axial = abs(point.z) / u_halfDepth;
  float belt = smoothstep(0.42, 0.88, axial);
  float segment = smoothstep(0.18, 0.82, cos(atan(point.y, point.x) * 18.0));
  float edgeFlash = smoothstep(0.05, 0.96, dot(normalize(reflected + 0.0001), normalize(vec3(-0.35, 0.72, 0.42))));
  vec3 edge = mix(tint, lamp, 0.47) * (0.60 + 0.34 * frontLight + 0.22 * backLight);
  edge += lamp * (0.035 * segment + 0.24 * belt + 0.44 * pow(frontLight * 0.72, 3.0) + 0.22 * edgeFlash);
  float wallMix = clamp(wall * 1.5 + bevel * 0.72, 0.0, 1.0);
  vec3 color = mix(face, edge, wallMix);
  color = mix(color, tint * 0.32 + lamp * (0.08 + 0.65 * backLight), rear * (1.0 - wallMix) * 0.95);
  float glint = bevel * (0.03 + frontLight * 0.37 + 0.42 * edgeFlash) + fresnel * (0.10 + 0.30 * frontLight);
  color += vec3(1.0, 0.96, 1.0) * glint;
  color += lamp * (outerLine * (0.12 + 0.23 * frontLight) + innerLine * 0.11);
  // Shorter wavelengths refract more. Sample the two shifted exits along
  // the optical path to separate colors at the rear bevel.
  vec3 redExit = back + path * (refract(direction, normal, 1.0 / (u_ior - u_dispersion * 0.014)) - inside);
  vec3 blueExit = back + path * (refract(direction, normal, 1.0 / (u_ior + u_dispersion * 0.020)) - inside);
  color.rb += vec2(abs(rearNormal.z) - abs(surfaceNormal(redExit).z),
                   abs(rearNormal.z) - abs(surfaceNormal(blueExit).z)) * 0.28;
  color = mix(color, lamp, u_frost * 0.12);
  gl_FragColor = vec4(color * u_intensity, mix(0.87, 1.0, max(wallMix, rear)) * u_opacity);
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
  for (const name of ["center", "view", "radius", "rotation", "glass", "light", "glow", "halfDepth", "bevel", "opacity", "ior", "dispersion", "density", "frost", "intensity", "lightRotation", "background"]) {
    uniforms[name] = gl.getUniformLocation(program, `u_${name}`);
  }
  gl.clearColor(0.043, 0.043, 0.043, 1);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  return {
    resize(width, height, quality) {
      const resolution = Math.min(Math.max(devicePixelRatio, 1), 1.5, 1500 / width) * quality;
      canvas.width = Math.max(1, Math.round(width * resolution));
      canvas.height = Math.max(1, Math.round(height * resolution));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    setMaterial(settings) {
      const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
      const background = rgb(settings.background);
      gl.clearColor(...background, 1);
      gl.uniform3fv(uniforms.background, background);
      gl.uniform3fv(uniforms.glass, rgb(settings.glass));
      gl.uniform3fv(uniforms.light, rgb(settings.light));
      for (const name of ["ior", "dispersion", "density", "frost", "intensity", "glow"]) {
        gl.uniform1f(uniforms[name], settings[name]);
      }
      gl.uniform1f(uniforms.halfDepth, settings.thickness);
      gl.uniform1f(uniforms.bevel, settings.thickness * settings.bevel * 2);
      const angle = settings.lightAngle * Math.PI / 180;
      gl.uniformMatrix2fv(uniforms.lightRotation, false, [Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle)]);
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
