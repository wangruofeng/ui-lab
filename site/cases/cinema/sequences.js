// Independent six-second studies, using the same 960 × 540 stage as camera.js.
import {
  shot,
  rect,
  disk,
  poly,
  sky,
  label,
  rand,
  ease,
  tau,
} from "./camera.js";
const { sin, cos, abs, floor, exp } = Math;
function line(c, color, width, ...points) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.stroke();
}
function titles(c, t) {
  const black = "#14131c",
    cream = "#fff0cc",
    orange = "#f05131",
    blue = "#639f9a";
  const cut = floor(t * 6);
  rect(c, [cream, blue, orange, cream][Math.min(3, cut)], 0, 0, 960, 540);
  const u = ease((t - 0.48) * 3);
  for (let i = 0; i < 8; i++) {
    const x = i * 132 + 70;
    rect(c, i % 2 ? orange : black, x, -360 + 360 * u, 12, 360 * (1 - u));
    rect(c, i % 2 ? black : blue, x, 540 - 195 * (1 - u), 12, 300);
  }
  const y = 345 + 123 * u;
  rect(c, black, 0, y, 960, 10);
  if (t < 0.5) {
    const [role, name] = [
      ["A FILM BY", "MIRA WEST"],
      ["MUSIC BY", "RAY LANE"],
      ["STARRING", "EVE NORTH"],
    ][cut];
    label(c, role, 480, 188, 25, black);
    label(c, name, 480, 295, 93, black);
  } else {
    Array.from("OFF GRID").forEach((letter, i) => {
      const v = ease((t - 0.45 - i * 0.025) * 5);
      label(
        c,
        letter,
        104 + i * 106,
        338 + (i % 2 ? 1 : -1) * (1 - v) * 530,
        143,
        i < 3 ? orange : black,
      );
    });
  }
  c.translate(40 + 890 * t, y);
  const a = sin(t * 52);
  disk(c, black, 3, -112, 13);
  rect(c, black, -21, -123, 51, 4);
  rect(c, black, -10, -137, 26, 16);
  poly(c, black, [
    [-11, -98],
    [12, -98],
    [18, -43],
    [-23, -43],
  ]);
  for (const d of [-1, 1]) {
    line(
      c,
      black,
      10,
      [0, -48],
      [d * a * 22 + 6, -23],
      [d * a * 36 - 6, -4],
      [d * a * 36 + 5, -4],
    );
    line(c, black, 8, [0, -90], [-d * a * 22, -70], [-d * a * 25 + 12, -57]);
  }
}
function fields(c, t) {
  const u = ease((t - 0.04) * 2.25) - ease((t - 0.68) * 3.2),
    s = 0.52 * exp(1.94 * u);
  c.save();
  c.translate(480, 270);
  c.scale(s, s);
  c.translate(255 * (1 - u), -173 * (1 - u));
  rect(c, "#67655a", -1600, -1100, 3200, 2200);
  for (let j = -6; j <= 6; j++)
    for (let i = -9; i <= 9; i++) {
      const x = i * 150,
        y = j * 150,
        n = i + j * 31;
      if (
        abs(x + 255 * (1 - u)) * s > 480 + 80 * s ||
        abs(y - 173 * (1 - u)) * s > 270 + 80 * s
      )
        continue;
      const shade = rand(n);
      rect(
        c,
        "hsl(47 9% " + (31 + 31 * shade) + "%)",
        x - 73,
        y - 73,
        146,
        146,
      );
      for (let k = -70; k < 72; k += 4)
        rect(c, "#10180b20", x + k, y - 72, 1, 144);
      if (shade > 0.34 || n === 0) {
        for (let k = 65; k > 0; k -= 3)
          disk(
            c,
            "hsl(83 13% " + (18 + shade * 16 + rand(n + k) * 8) + "%)",
            x,
            y,
            k,
          );
        line(c, "#c6c8af80", 0.8, [x, y], [x + 65 * cos(n), y + 65 * sin(n)]);
      }
    }
  c.restore();
  for (let i = 0; i < 3200; i++)
    rect(c, "#ffffff13", rand(i) * 960, rand(i + 300) * 540, 2, 1);
  const x = 480 + 255 * (1 - u) * s,
    y = 270 - 173 * (1 - u) * s,
    r = 65 * s;
  c.strokeStyle = "#fff";
  c.lineWidth = 1.8;
  c.setLineDash([6, 5]);
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.stroke();
  c.setLineDash([]);
  line(
    c,
    "white",
    2,
    [x - r, y - 10],
    [x - r, y + 10],
    [x - r, y],
    [x + r, y],
    [x + r, y - 10],
    [x + r, y + 10],
  );
  rect(c, "#111c", x - 54, y - 44, 108, 36);
  label(c, "800 m", x, y - 17, 24, "white");
  rect(c, "#101414cc", 23, 23, 184, 41);
  label(c, "SIM  /  " + s.toFixed(2) + "×", 115, 52, 24, "white");
}
function neon(c, t) {
  sky(c, "#120e25", "#311639");
  for (let j = 0; j < 11; j++)
    for (let i = -1; i < 10; i++)
      rect(c, "#07081977", i * 119 + (j % 2) * 59, j * 36, 116, 33);
  const wing = [-69, -18, 46, -18][floor(t * 18) % 4];
  function sign() {
    c.lineCap = "round";
    c.lineJoin = "round";
    function tube(color, delay, ...points) {
      const on = t > delay && !(t < delay + 0.09 && sin(t * 160) < -0.4);
      for (const [w, ink] of [
        [34, color + "16"],
        [17, color + "44"],
        [8, color],
        [3, "#fff5ef"],
      ]) {
        if (!on && w !== 8) continue;
        line(c, on ? ink : "#483e56", w, ...points);
      }
    }
    tube(
      "#ff3183",
      0.025,
      [676, 89],
      [773, 89],
      [773, 310],
      [187, 310],
      [187, 89],
      [286, 89],
    );
    tube(
      "#38faff",
      0.07,
      [288, 215],
      [350, 185],
      [412, 213 + wing],
      [489, 190],
      [556, 213 + wing],
      [639, 162],
      [593, 211],
      [528, 231],
      [478, 248],
      [450, 241],
      [399, 275],
      [415, 233],
      [350, 213],
      [288, 215],
    );
    tube(
      "#ffce54",
      0.16,
      ...Array.from({ length: 61 }, (_, i) => [
        480 + 84 * cos((i * tau) / 60),
        124 + 84 * sin((i * tau) / 60),
      ]),
    );
  }
  sign();
  // Reflect the current sign only, sampling separate strips above the waterline.
  rect(c, "#070a18", 0, 375, 960, 165);
  c.globalAlpha = 0.57;
  for (let y = 0; y < 165; y += 3) {
    const dx = (5 + y * 0.05) * sin(y * 0.43 + t * 30) + rand(y) * 8;
    c.drawImage(
      c.canvas,
      0,
      (367 - 2 * y) * 1.5,
      1440,
      9,
      dx,
      375 + y,
      960,
      2.7,
    );
  }
  for (let i = 0; i < 230; i++) {
    const x = rand(i) * 960,
      y = (rand(i + 412) * 540 + t * 1630) % 540;
    line(c, "#b0cef688", 1, [x, y], [x - 4, y + 15]);
  }
}
// Low-resolution simulated thermal image. The meter samples the same grid as the palette.
const palette = [
  [9, 7, 34],
  [46, 19, 105],
  [142, 26, 129],
  [224, 54, 62],
  [255, 150, 23],
  [255, 236, 104],
  [255, 255, 244],
];
function iron(v) {
  const n = Math.min(5.999, Math.max(0, ((v - 5) * 6) / 40)),
    i = floor(n);
  return palette[i].map((x, j) => x + (palette[i + 1][j] - x) * (n - i));
}
function thermal(art, frames) {
  const raster = document.createElement("canvas");
  raster.width = 240;
  raster.height = 135;
  const ctx = raster.getContext("2d"),
    data = ctx.createImageData(240, 135);
  return shot((c, t) => {
    const split = 240 * ease(t * 1.9);
    let peak = -Infinity,
      px,
      py;
    for (let y = 0; y < 135; y++)
      for (let x = 0; x < 240; x++) {
        const wall = x > 28 && x < 210 && y > 42 && y < 115;
        const roof = y > 13 + abs(x - 119) * 0.27 && y <= 42;
        const windowLit =
          wall && x % 34 > 10 && x % 34 < 26 && y % 32 > 15 && y < 100;
        const base = windowLit ? 24 : roof ? 12 : wall ? 16 : y >= 115 ? 10 : 6;
        const dx = x - 49 - 132 * t,
          dy = y - 105;
        const heat = exp((-dx * dx) / 44 - (dy * dy) / 17);
        const v =
          base +
          heat * (25 + 3 * sin(t * 16)) +
          rand(x + y * 240 + floor(t * 70)) * 0.8;
        if (x < split && v > peak) {
          peak = v;
          px = x * 4;
          py = y * 4;
        }
        const rgb =
          x < split
            ? iron(v)
            : windowLit
              ? [255, 195, 115]
              : [
                  base * 2 + heat * 130,
                  base * 3 + heat * 92,
                  base * 5 + heat * 42,
                ];
        const k = (y * 240 + x) * 4;
        data.data[k] = rgb[0];
        data.data[k + 1] = rgb[1];
        data.data[k + 2] = rgb[2];
        data.data[k + 3] = 255;
      }
    ctx.putImageData(data, 0, 0);
    c.imageSmoothingEnabled = false;
    c.drawImage(raster, 0, 0, 960, 540);
    if (split < 240) rect(c, "white", split * 4, 0, 2, 540);
    if (peak > 30) {
      c.strokeStyle = "white";
      c.lineWidth = 2;
      c.strokeRect(px - 36, py - 24, 72, 48);
      rect(c, "#080820dd", px - 63, py - 70, 126, 37);
      label(c, peak.toFixed(1) + " °C", px, py - 43, 24, "white");
    }
    for (let i = 0; i <= 240; i++)
      rect(c, "rgb(" + iron(45 - i / 6).join(",") + ")", 892, 140 + i, 20, 1);
    label(c, "45°", 902, 125, 22, "white");
    label(c, "5°", 902, 408, 22, "white");
    label(c, "SIM   /   IR", 90, 48, 22, "white");
  })(art, frames);
}
function book(c, t) {
  sky(c, "#542d22", "#ba7350");
  for (let i = 0; i < 120; i++)
    rect(c, "#59261142", 0, rand(i) * 540, 960, rand(i) * 3);
  poly(c, "#32232a", [
    [121, 219],
    [839, 219],
    [929, 497],
    [31, 497],
  ]);
  for (let i = 12; i >= 0; i -= 3)
    for (const side of [-1, 1]) {
      c.save();
      c.translate(480, 0);
      c.scale(side, 1);
      poly(c, i ? "#d6b889" : side === 1 ? "#ffefcc" : "#fff7db", [
        [0, 240 + i],
        [348, 207 + i],
        [426, 464 + i],
        [0, 486 + i],
      ]);
      c.restore();
    }
  for (let i = 0; i < 3; i++) {
    const a =
      ((ease((t - i * 0.105) * 3) - ease((t - 0.75 + i * 0.07) * 4)) *
        Math.PI) /
      2;
    c.save();
    c.translate(480, 287 + i * 67);
    c.transform(1, 0, 0.18 * cos(a), sin(a) + 0.22 * cos(a), 0, 0);
    c.strokeStyle = "#fffaf1";
    c.lineWidth = 10;
    c.lineJoin = "round";
    if (!i) {
      poly(c, "#558aa0", [
        [-318, 0],
        [-190, -157],
        [-134, -101],
        [-32, -230],
        [62, -110],
        [131, -182],
        [320, 0],
      ]);
      c.closePath();
      c.stroke();
      poly(c, "#fffbef", [
        [-96, -150],
        [-32, -230],
        [27, -154],
        [-22, -175],
        [-45, -146],
        [-65, -170],
      ]);
    } else
      for (let j = -3; j <= 3; j++) {
        const x = j * 94 + 33 * (i - 1),
          h = 80 + 97 * rand(j + i * 21);
        poly(c, i === 1 ? "#23796b" : "#123f42", [
          [x - 52, 0],
          [x - 25, -h * 0.4],
          [x - 39, -h * 0.4],
          [x, -h],
          [x + 39, -h * 0.4],
          [x + 25, -h * 0.4],
          [x + 52, 0],
        ]);
        c.closePath();
        c.stroke();
      }
    c.restore();
  }
}
// EffectCraft bokehDrift, backgrounds.json (MIT), approximated feather profile.
function bokeh(c, t) {
  rect(c, "#14102a", 0, 0, 960, 540);
  c.globalCompositeOperation = "lighter";
  const colors = [
    "#ff9ecb",
    "#8fd3ff",
    "#ffd88a",
    "#b69cff",
    "#8affc1",
    "#ff9e7a",
  ];
  colors.forEach((color, i) => {
    const x =
      960 * (0.12 + i * 0.15 + 0.05 * sin(6 * t * (0.3 + 0.11 * i) + i));
    const y =
      540 *
      ([0.25, 0.6, 0.45, 0.3, 0.65, 0.5][i] +
        0.07 * cos(6 * t * (0.25 + 0.07 * i) + 2 * i));
    const r = 110 + 9 * i,
      g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color + "52");
    g.addColorStop(0.48, color + "45");
    g.addColorStop(1, color + "00");
    rect(c, g, x - r, y - r, 2 * r, 2 * r);
  });
}
export const sequences = {
  "spy-titles": shot(titles),
  "satellite-briefing": shot(fields),
  "neon-tubes": shot(neon),
  "thermal-camera": thermal,
  "paper-popup": shot(book),
  "bokeh-drift": shot(bokeh),
};
