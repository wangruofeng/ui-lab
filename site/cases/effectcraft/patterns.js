// Independent, seekable Canvas studies. Time is in seconds on a 1920 × 1080 stage.
const W = 1920, H = 1080;
const { sin, cos, PI, sqrt, floor, abs, min, max } = Math;
const clamp = value => max(0, min(1, value));
const smooth = t => t * t * (3 - 2 * t);
const mix = (a, b, p) => a + (b - a) * p;
const rgb = (a, b, p) => `rgb(${a.map((v, i) => mix(v, b[i], p)).join(",")})`;

function fill(c, color) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}

function gradient(g, a, b) {
  g.addColorStop(0, a);
  g.addColorStop(1, b);
  return g;
}

function pattern(draw) {
  return art => {
    const c = art.querySelector("canvas").getContext("2d");
    return frame => {
      c.save();
      draw(c, frame / 30);
      c.restore();
    };
  };
}

function grid(c, t) {
  fill(c, "#0b3d91");
  for (const [step, speed, width, color] of [[16, 8, 1, "#9fd4ff2e"], [80, 16, 1.5, "#d8efff73"]]) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    for (let x = t * speed % step; x < W; x += step) {
      c.moveTo(x, 0);
      c.lineTo(x, H);
      c.moveTo(0, x);
      c.lineTo(W, x);
    }
    c.stroke();
  }
}

function checker(c, t) {
  fill(c, "#1c1f3a");
  c.fillStyle = "#2d3363";
  const shift = t * 45 % 180;
  for (let y = -2; y < 12; y++) {
    for (let x = -2 + (y & 1); x < 22; x += 2) c.fillRect(90 * x + shift, 90 * y + shift, 90, 90);
  }
}

function rings(c, t) {
  fill(c, "#06142b");
  c.shadowBlur = 4;
  c.shadowColor = c.strokeStyle = "#7fe7ff";
  c.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    const p = (t + i) % 3 / 3;
    c.globalAlpha = (1 - p) ** 1.5;
    c.beginPath();
    c.arc(W / 2, H / 2, W * .7 * p, 0, PI * 2);
    c.stroke();
  }
}

function sweep(c, t) {
  fill(c, gradient(c.createLinearGradient(0, 0, 0, H), "#12161f", "#252b3a"));
  const x = W * (t % 3 / 3 * 1.6 - .3);
  const shine = gradient(c.createLinearGradient(x - 52, 510, x + 52, 570), "#fff0", "#fff0");
  shine.addColorStop(.5, "#ffffffb3");
  fill(c, shine);
}

function wash(c, t) {
  fill(c, gradient(c.createLinearGradient(192, 108, 1728, 972), "#e8d5c4", "#8b6f8f"));
  let seed = Math.round(t * 30) + 1;
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  c.fillStyle = "#17052424";
  for (let i = 0; i < 38000; i++) c.fillRect(random() * W, random() * H, 1.4, 1.4);
  fill(c, gradient(c.createRadialGradient(960, 540, 360, 960, 540, 1100), "#0000", "#0004"));
}

function fourColors(c, t) {
  fill(c, "#322558");
  for (const [x, y, color] of [
    [.15 + .1 * sin(.7 * t), .2 + .1 * cos(.5 * t), "#1d2b64"],
    [.85 + .08 * cos(.6 * t), .15 + .1 * sin(.8 * t), "#2a9d8f"],
    [.2 + .1 * sin(.9 * t + 1), .85 + .08 * cos(.4 * t), "#7b2d8f"],
    [.8 + .1 * cos(.5 * t + 2), .8 + .1 * sin(.7 * t + 1), "#f4a261"],
  ]) {
    fill(c, gradient(c.createRadialGradient(x * W, y * H, 0, x * W, y * H, 1280), color, color + "00"));
  }
}

// A repeatable value field replaces the upstream engine's fractal noise.
const values = Float32Array.from({ length: 65536 }, (_, i) => {
  const n = sin(i * 87.743) * 47582;
  return n - floor(n);
});
const sample = (x, y) => values[(x & 255) + ((y & 255) << 8)];
function noise(x, y) {
  const a = floor(x), b = floor(y), dx = smooth(x - a);
  return mix(mix(sample(a, b), sample(a + 1, b), dx),
    mix(sample(a, b + 1), sample(a + 1, b + 1), dx), smooth(y - b));
}

function cloud(x, y, time) {
  let sum = 0;
  for (let i = 0, weight = .52; i < 6; i++, weight *= .5) {
    sum += noise(x + time, y - time) * weight;
    [x, y] = [1.6 * x - 1.2 * y, 1.2 * x + 1.6 * y];
  }
  return sum;
}

function field(palette, scale, speed, dx, dy, shade) {
  const colors = Uint32Array.from({ length: 256 }, (_, i) => {
    const p = i / 255 * (palette.length - 1);
    const j = min(floor(p), palette.length - 2);
    const [r, g, b] = palette[j].map((v, k) => Math.round(mix(v, palette[j + 1][k], p - j)));
    return 0xff000000 | b << 16 | g << 8 | r;
  });
  return art => {
    const canvas = art.querySelector("canvas");
    canvas.width = 384;
    canvas.height = 216;
    const c = canvas.getContext("2d"), image = c.createImageData(384, 216);
    const pixels = new Uint32Array(image.data.buffer);
    return frame => {
      const t = frame / 30;
      for (let i = 0; i < pixels.length; i++) {
        const x = ((i % 384) * 5 - t * dx) / scale;
        const y = (floor(i / 384) * 5 - t * dy) / scale;
        const n = cloud(x, y, t * speed / 360);
        pixels[i] = colors[Math.round(255 * clamp(shade(n, t)))];
      }
      c.putImageData(image, 0, 0);
    };
  };
}

function hexes(c, t) {
  fill(c, "#0a0f3d");
  for (let col = 0; col < 30; col++) {
    for (let row = -1; row < 15; row++) {
      const x = col * 67.5, y = (row + (col % 2) / 2) * 45 * sqrt(3);
      const n = cloud((x - t * 20) / 300, y / 300, t / 18);
      c.fillStyle = rgb([10, 15, 61], [82, 209, 255], smooth(n));
      c.beginPath();
      for (let i = 0; i < 6; i++) c.lineTo(x + 45 * cos(i * PI / 3), y + 45 * sin(i * PI / 3));
      c.fill();
    }
  }
}

function cells(c, t) {
  fill(c, "#04202b");
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < 320; i++) {
    const x = (i % 22) * 90 + 36 * sin(t * .7 + i * 52);
    const y = floor(i / 22) * 90 + 36 * cos(t * .7 + i * 73);
    const r = 55 + 20 * sin(t + i * 85);
    const light = gradient(c.createRadialGradient(x, y, 0, x, y, r), "#0e6755", "#5fe3c800");
    light.addColorStop(.72, "#5fe3c89c");
    c.fillStyle = light;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

export const patterns = {
  "blueprint-grid": pattern(grid),
  "checker-scroll": pattern(checker),
  "scrolling-stripes": pattern((c, t) => {
    fill(c, "#f2e8cf");
    c.fillStyle = "#386641";
    for (let x = t * 60 % 422.4 - 422.4; x < W; x += 422.4) c.fillRect(x, 0, 211.2, H);
  }),
  "pulse-rings": pattern(rings),
  "sweeping-light": pattern(sweep),
  "grainy-wash": pattern(wash),
  "soft-gradient-drift": pattern(fourColors),
  "spotlight-floor": pattern((c, t) => {
    const r = W * (.55 + .04 * sin(t * 1.3));
    fill(c, gradient(c.createRadialGradient(960, 486, 0, 960, 486, r), "#4a5c85", "#05070d"));
    fill(c, gradient(c.createRadialGradient(960, 540, 380, 960, 540, 1100), "#0000", "#0006"));
  }),
  "dawn-sky": pattern((c, t) => {
    const p = smooth(clamp(t / 6));
    fill(c, gradient(c.createLinearGradient(0, 0, 0, H),
      rgb([31, 58, 138], [91, 134, 214], p), rgb([3, 4, 12], [255, 179, 107], p)));
  }),
  "hex-mosaic": pattern(hexes),
  "cell-drift": pattern(cells),
  "slow-fog": field([[15, 24, 34], [159, 180, 198]], 320, 14, 25, 0, n => n - .05),
  "cloud-bank": field([[47, 111, 179], [255, 255, 255]], 240, 10, 40, 0, n => smooth(clamp(2 * n - .42))),
  "dark-smoke": field([[0, 0, 0], [106, 106, 116]], 200, 45, 0, -70, n => (n - .35) * 1.4),
  "ember-haze": field([[13, 2, 0], [160, 40, 0], [255, 179, 71]], 180, 30, 0, -40, n => 1 - abs(2 * n - 1)),
  "ice-flow": field([[16, 49, 115], [86, 177, 226], [242, 253, 255]], 300, 12, 0, 0,
    (n, t) => 1 - Math.pow(abs(n * 2 - 1 + sin(t * .4) * .22), .45)),
  "pastel-plasma": field([[248, 180, 218], [176, 182, 250], [156, 238, 230], [255, 230, 173], [248, 180, 218]],
    300, 16, 0, 0, (n, t) => (n * 1.7 + t * 25 / 360) % 1),
};
