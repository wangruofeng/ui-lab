// Original motion studies. All geometry and particles are evaluated at seek time.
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
const { sin, cos, abs, PI } = Math;
function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  rect(c, g, x - r, y - r, 2 * r, 2 * r);
}
function hud(c, t) {
  sky(c, "#020d19", "#073044");
  const cyan = "#62fff4";
  for (let i = 0; i < 960; i += 32) {
    rect(c, "#67dfff14", i, 0, 1, 540);
    rect(c, "#67dfff14", 0, i, 960, 1);
  }
  glow(c, 415, 280, 300, "#00dbfc42");
  const scan = 470 - 460 * ease(t * 2.3),
    lift = ease((t - 0.4) * 4);
  c.save();
  c.beginPath();
  c.rect(0, scan, 960, 540);
  c.clip();
  for (let i = 0; i < 3; i++) {
    const y = 370 - i * 83 - (i === 2 ? 70 * lift : 0),
      r = [159, 130, 108][i];
    c.strokeStyle = cyan;
    c.lineWidth = 1.3;
    for (let j = 0; j < 48; j++) {
      const a = (j * tau) / 48 + t * 2;
      c.globalAlpha = 0.24 + (0.65 * (1 + sin(a))) / 2;
      rect(c, 408 + r * cos(a), y + r * 0.32 * sin(a) - 56, 1.4, 56);
    }
    c.globalAlpha = 1;
    for (const h of [0, 5, 53, 56]) {
      c.beginPath();
      c.ellipse(408, y - h, r, r * 0.32, 0, 0, tau);
      c.fillStyle = "#0ad8ff16";
      c.fill();
      c.stroke();
    }
  }
  c.restore();
  if (scan > 30) {
    rect(c, cyan, 202, scan, 413, 2);
    glow(c, 408, scan, 140, "#42f9ff44");
  }
  c.strokeStyle = cyan;
  c.setLineDash([3, 8]);
  c.beginPath();
  c.ellipse(408, 383, 214, 75, 0, 0, tau);
  c.stroke();
  c.setLineDash([]);
  if (lift) {
    c.globalAlpha = lift;
    c.strokeRect(283, 39, 250, 147);
    const u = ease((t - 0.52) * 5);
    c.beginPath();
    c.moveTo(533, 115);
    c.lineTo(533 + 95 * u, 115 + 80 * u);
    c.lineTo(533 + 298 * u, 115 + 80 * u);
    c.stroke();
    c.globalAlpha = u;
    label(
      c,
      (t < 0.78 ? Math.floor(100 + rand(Math.floor(t * 90)) * 899) : 216) +
        " mm",
      732,
      177,
      34,
      cyan,
    );
  }
  c.globalAlpha = 1;
  label(c, "AX  /  03", 115, 69, 21, cyan);
  for (let i = 0; i < 45; i++)
    rect(c, cyan, 79, 112 + i * 8, i % 5 ? 6 : 19, 1);
}
function fireflies(c, t) {
  rect(c, "#030911", 0, 0, 960, 540);
  const u = ease((t - 0.16) / 0.62),
    flight = sin(PI * u);
  glow(c, 480, 270, 300, "#0b655546");
  c.globalCompositeOperation = "lighter";
  for (let i = 1; i <= 4200; i++) {
    const a = rand(i) * tau,
      r = Math.sqrt(rand(i + 4433)),
      b = rand(i + 8888) * PI;
    const wing = Math.exp(cos(b)) - 2 * cos(4 * b) + sin(b / 12) ** 5;
    const k = (i % 3 ? r : 1) * wing * 67;
    const x =
      480 +
      154 * r * cos(a) * (1 - u) +
      u * (i % 2 ? 1 : -1) * sin(b) * k * (0.82 + 0.18 * cos(t * tau * 5)) +
      flight * 710 * (rand(i + 33) - 0.5);
    const y =
      270 +
      154 * r * sin(a) * (1 - u) -
      u * k * cos(b) +
      flight * 470 * (rand(i + 333) - 0.5) +
      3 * sin(i + t * 14);
    c.globalAlpha = 0.58 + 0.39 * sin(i + t * 11);
    const color = i % 4 ? "#ffdf86" : "#42faff";
    if (i % 5 === 0) disk(c, color + "25", x, y, 5);
    disk(c, color, x, y, 0.7 + rand(i + 42) * 1.35);
  }
}
function harbor(c, t) {
  sky(c, "#aebcc0", "#fff8eb");
  disk(c, "#fffcf0", 705, 126, 74);
  for (let i = 0; i < 135; i++)
    rect(
      c,
      "#61747533",
      ((rand(i) * 1160 + t * 140) % 1160) - 160,
      380 + 160 * rand(i + 5),
      rand(i + 2) * 160,
      2,
    );
  c.translate(45 + 125 * t, 12 * sin(t * tau));
  const whale = new Path2D(
    "M 161 290 Q 114 294 91 249 Q 57 185 0 180 Q 7 244 59 274 Q 17 288 7 346 Q 77 338 102 308 C 253 304 285 426 469 402 Q 414 461 351 465 Q 452 484 540 395 C 738 366 783 202 669 155 C 498 89 255 279 161 290 Z",
  );
  c.clip(whale);
  sky(c, "#0e1923", "#78848a");
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 50; i++) {
      const x = i * 24 - (125 + 80 * j) * t,
        y = 144 + j * 73 + rand(i + j * 100) * 99;
      rect(c, ["#475155", "#242e34", "#0b151a"][j], x, y, 25, 400);
      for (let h = y + 8; h < 420; h += 11)
        if (rand(h + i) > 0.52) rect(c, "#ffcf7e", x + 4, h, 12, 3);
    }
  glow(c, 630 - 260 * t, 291, 96, "#ffb14b77");
}
function glass(c, t) {
  sky(c, "#090917", "#201939");
  glow(c, 480, 285, 325, "#514dc295");
  const gap = 38 + 84 * (ease(t * 1.55) - ease((t - 0.7) * 9));
  c.translate(480, 270);
  c.scale(1, 0.46);
  c.rotate(0.48 + 0.46 * t);
  for (let j = 1; j >= -1; j--) {
    c.save();
    c.translate(
      (j * gap * sin(0.48 + 0.46 * t)) / 0.46,
      (j * gap * cos(0.48 + 0.46 * t)) / 0.46,
    );
    const g = c.createLinearGradient(-220, -120, 210, 120);
    for (const [n, color] of [
      [0, "#69ebff"],
      [0.11, "#c5ecff79"],
      [0.4, "#251d58b0"],
      [0.8, "#a67eff99"],
      [1, "#ffe8f8"],
    ])
      g.addColorStop(n, color);
    for (let i = 24; i >= 0; i -= 4) {
      c.beginPath();
      c.roundRect(-179 + i * 0.7, -169 + i, 358, 338, 48);
      c.fillStyle = i ? "#464284" : g;
      c.fill();
      c.strokeStyle = i ? (i === 24 ? "#75ceff" : "#aaa3ff6b") : "#fff";
      c.lineWidth = 2;
      c.stroke();
    }
    c.clip();
    if (j === 0)
      for (let r = 46; r <= 120; r += 7) {
        c.beginPath();
        c.arc(0, 0, r, 0, tau);
        c.strokeStyle = "#a4edff";
        c.stroke();
      }
    const x = 640 * sin(t * 6 - 2 + j * 0.25),
      light = c.createLinearGradient(x - 86, 0, x + 86, 0);
    light.addColorStop(0, "#ffffff00");
    light.addColorStop(0.5, "#ffffffb0");
    light.addColorStop(1, "#ffffff00");
    rect(c, light, -200, -200, 400, 400);
    c.restore();
  }
}
function montage(c, t) {
  const ink = "#18181a",
    red = "#df3222",
    paper = "#efe6cc",
    beat = Math.floor(t * 8);
  rect(c, paper, 0, 0, 960, 540);
  function wheel(x) {
    c.save();
    c.translate(x, 275);
    c.rotate(12 * t);
    disk(c, ink, 0, 0, 227);
    disk(c, paper, 0, 0, 189);
    for (let i = 0; i < 16; i++) {
      c.rotate(tau / 16);
      rect(c, ink, -12, -248, 24, 250);
    }
    disk(c, red, 0, 0, 78);
    disk(c, ink, 0, 0, 36);
    c.restore();
  }
  function city(x) {
    for (let i = 0; i < 4; i++) {
      const h = 108 + i * 49;
      rect(c, ink, x + i * 98, h, 46, 490);
      rect(c, paper, x + i * 98, h + 14, 46, 9);
      for (let j = 0; j < 13; j++)
        disk(
          c,
          ink,
          x + i * 98 + 23 + j * 10,
          h - 18 - j * 7 + 6 * sin(t * 23 + j),
          9 + j * 1.6,
        );
    }
    rect(c, ink, x - 32, 368, 550, 172);
    for (let i = 0; i < 20; i++) rect(c, paper, x - 10 + i * 25, 395, 13, 68);
  }
  if (beat >= 5) {
    wheel(221);
    city(565);
    poly(c, red, [
      [535, 0],
      [609, 0],
      [422, 540],
      [348, 540],
    ]);
  } else if (beat % 2) city(366 - t * 160);
  else wheel(470 + t * 100);
  c.translate(120, 400);
  c.rotate(-0.32);
  rect(c, red, -110, -69, 246, 96);
  label(c, "0" + Math.min(8, beat + 1), 11, 6, 84, paper);
  for (let i = 0; i < 3200; i++)
    rect(
      c,
      i % 2 ? "#fff3" : "#0002",
      rand(i) * 1200 - 200,
      rand(i + 10) * 900 - 440,
      2,
      2,
    );
}
// EffectCraft backgrounds.json — independent Canvas interpretations.
function silk(c, t) {
  rect(c, "#2b0a1e", 0, 0, 960, 540);
  for (const side of [-1, 1]) {
    c.save();
    c.translate(480, 0);
    c.scale(side, 1);
    for (let j = 0; j < 7; j++) {
      const phase = j * 1.3 + t * 4;
      const x = 230 + 144 * sin(t * 2.4) + 210 * cos(phase);
      const g = c.createLinearGradient(0, -160, 0, 700);
      for (let i = 0; i <= 80; i++) {
        const a = i / 80,
          n = 0.5 + 0.5 * cos(a * 17 + phase);
        g.addColorStop(a, "rgba(255,194,217," + (0.07 + 0.87 * n ** 5) + ")");
      }
      c.beginPath();
      c.moveTo(0, 80 * j - 220);
      c.bezierCurveTo(
        180,
        30 + j * 95 + 160 * cos(phase),
        x,
        450 * sin(phase) + 230,
        482,
        120 * j - 110,
      );
      c.lineTo(482, 120 * j + 128);
      c.bezierCurveTo(
        x,
        450 * sin(phase) + 435,
        180,
        200 + j * 95 + 160 * cos(phase),
        0,
        80 * j + 34,
      );
      c.fillStyle = g;
      c.fill();
    }
    c.restore();
  }
}
function crystal(c, t) {
  rect(c, "#1a0b2e", 0, 0, 960, 540);
  const point = (i, j) => [
    110 * i + 62 * rand(i + j * 28),
    99 * j + 57 * rand(i * 27 - j),
  ];
  for (let j = -1; j < 6; j++)
    for (let i = -1; i < 9; i++) {
      const a = point(i, j),
        b = point(i + 1, j),
        d = point(i, j + 1),
        e = point(i + 1, j + 1);
      for (const [k, p] of [
        [0, [a, b, d]],
        [1, [e, b, d]],
      ]) {
        const n =
          (0.5 +
            0.5 *
              sin(
                t * tau - i * 0.85 + j * 0.59 + rand(i * 32 + j + k * 520) * 3,
              )) **
          2;
        poly(
          c,
          "rgb(" +
            (26 + 198 * n) +
            "," +
            (11 + 152 * n) +
            "," +
            (46 + 209 * n) +
            ")",
          p,
        );
      }
    }
}
export const studies = {
  "hologram-hud": shot(hud),
  "firefly-pointillism": shot(fireflies),
  "double-exposure": shot(harbor),
  "glass-product": shot(glass),
  "kino-montage": shot(montage),
  "mirrored-silk": shot(silk),
  "crystal-facets": shot(crystal),
};
