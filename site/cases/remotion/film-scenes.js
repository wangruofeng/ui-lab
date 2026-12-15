import { maskScene } from "../effectcraft/transitions.js";

// Shared 1920 × 1080 stage. Each frame is independent so seeking never re-rolls a scene.
const W = 1920, H = 1080;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => (x = clamp(x), x < 0.5 ? 4 * x ** 3 : 1 - 4 * (1 - x) ** 3);
const seed = i => {
  const n = Math.sin(i * 63.739 + 1) * 43993;
  return n - Math.floor(n);
};

function scene(draw, photos = false) {
  return (art, frames) => {
    const canvas = art.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    let current = 0;
    const images = photos ? ["blue", "pink"].map(name => {
      const image = new Image();
      image.src = new URL(`./${name}.jpg`, import.meta.url);
      return image;
    }) : [];
    let ready = !photos;
    function render(frame) {
      current = frame;
      if (!ready) return;
      ctx.save();
      ctx.clearRect(0, 0, W, H);
      draw(ctx, frame, frames, ...images);
      ctx.restore();
    }
    if (photos) Promise.all(images.map(image => image.decode())).then(() => {
      ready = true;
      render(current);
    }).catch(() => {
      art.closest("section").querySelector(".player-status").textContent =
        document.documentElement.lang === "en" ? "Image unavailable" : "图片加载失败";
    });
    return render;
  };
}

function fill(c, color) {
  c.fillStyle = color;
  c.fillRect(0, 0, W, H);
}

function shot(c, image, label, x = 0) {
  c.drawImage(image, x, 0, W, H);
  c.fillStyle = "white";
  c.font = "bold 530px Arial";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(label, x + W / 2, H / 2 + 15);
}

function transition(mask, duration = 30, reversePreset) {
  return scene((c, frame, frames, blue, pink) => {
    const elapsed = clamp((frame - 12) / duration);
    const p = reversePreset && document.querySelector("#preset")?.value === reversePreset ? 1 - elapsed : elapsed;
    if (p === 1) return shot(c, pink, "B");
    shot(c, blue, "A");
    if (!p) return;
    c.beginPath();
    mask(c, ease(p), p);
    c.clip();
    shot(c, pink, "B");
  }, true);
}

function layeredTransition(id) {
  return (art, frames) => {
    let drawMask;
    const render = scene((c, frame, count, blue, pink) => {
      drawMask ??= maskScene(shot, blue, pink);
      drawMask(c, frame, document.querySelector("#preset")?.value ?? id);
    }, true)(art, frames);
    return render;
  };
}

const transitions = {
  "fade-in": layeredTransition("fadeIn"),
  "wipe-in-from-left": layeredTransition("wipeInFromLeft"),
  "diagonal-sweep-in": layeredTransition("diagonalSweepIn"),
  "clock-reveal": layeredTransition("clockReveal"),
  "slats-down": layeredTransition("slatsDown"),
  "mosaic-fade-in": layeredTransition("mosaicFadeIn"),
  "card-flip-in": layeredTransition("cardFlipIn"),
  "line-sweep-in": layeredTransition("lineSweepIn"),
  "fan-open": transition((c, p) => {
    c.moveTo(960, 540);
    c.arc(960, 540, 1110, -Math.PI * (0.5 + p), Math.PI * (p - 0.5));
  }),
  "blinds-open": transition((c, p) => {
    for (let x = 0; x < W; x += 60) c.rect(x, 0, 60 * p, H);
  }, 27, "blindsClose"),
  "grid-doors": transition((c, p) => {
    for (let y = 0; y < H; y += 160) {
      for (let x = 0; x < W; x += 160) {
        const half = 80 * p;
        c.rect(x + 80 - half, y + 80 - half, half * 2, half * 2);
      }
    }
  }),
  "jaws-close": transition((c, p) => {
    for (const sign of [1, -1]) {
      const edge = sign === 1 ? 0 : H;
      c.moveTo(0, edge);
      for (let x = 0; x <= W; x += 20) {
        c.lineTo(x, edge + sign * (p * 570 - (x % 40 ? 30 : 0)));
      }
      c.lineTo(W, edge);
      c.closePath();
    }
  }),
  "pixel-dissolve": transition((c, p, linear) => {
    for (let i = 0; i < 320 * 180; i++) {
      if (seed(i) < linear) c.rect(i % 320 * 6, Math.floor(i / 320) * 6, 6, 6);
    }
  }, 36, "pixelDissolveOut"),
  "lens-pop": scene((c, frame, frames, blue, pink) => {
    const p = ease((frame - 12) / 30);
    if (p === 1) return shot(c, pink, "B");
    shot(c, blue, "A");
    if (!p) return;
    c.translate(960, 540);
    c.beginPath();
    c.arc(0, 0, 1110 * p, 0, Math.PI * 2);
    c.clip();
    c.scale(2 - p, 2 - p);
    c.translate(-960, -540);
    shot(c, pink, "B");
  }, true),
};

const explainer = {
  random: scene((c, frame) => {
    fill(c, "#17191f");
    c.translate(960, 540);
    c.scale(2, 2);
    const seconds = frame / 30;
    const pass = Math.floor(seconds / 2.56);
    for (let i = 0; i < 40; i++) {
      const pulse = ease(1 - Math.abs(2 * (seconds - pass * 2.56 - i * 0.04) - 1));
      const h = 10 + (90 + Math.floor(seed(pass * 40 + i) * 100)) * pulse;
      c.fillStyle = `rgb(${225 + pulse * 5} ${50 + pulse * 117} ${56 - pulse * 56})`;
      c.beginPath();
      c.roundRect(i * 20 - 395, -h / 2, 10, h, 5);
      c.fill();
    }
  }),
  positioning: scene((c, frame) => {
    fill(c, "#17191f");
    const t = frame / 24;
    const x = 200 * (ease(t) - ease(t - 3)) - 100;
    const angle = (ease(t - 1) - ease(t - 4)) * Math.PI / 6;
    const scale = 1 + ease(t - 2) - ease(t - 4);
    c.translate(960 + 2 * x, 540);
    c.rotate(angle);
    c.scale(2, 2);
    c.strokeStyle = "#444";
    c.beginPath();
    for (let i = -14; i <= 14; i++) {
      const d = i * 60 * scale;
      c.moveTo(d, -900); c.lineTo(d, 900);
      c.moveTo(-900, d); c.lineTo(900, d);
    }
    c.stroke();
    c.strokeStyle = "#68abdf";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(0, 0, scale * 60, 110 * Math.PI / 180, 340 * Math.PI / 180);
    c.stroke();
    for (const color of ["#ff6470", "#99c47a"]) {
      const end = 70 * scale;
      c.fillStyle = color;
      c.fillRect(0, -2, end - 9, 4);
      c.beginPath();
      c.moveTo(end, 0); c.lineTo(end - 10, -6); c.lineTo(end - 10, 6);
      c.fill();
      c.rotate(-Math.PI / 2);
    }
    c.fillStyle = "white";
    c.beginPath(); c.arc(0, 0, 10, 0, Math.PI * 2); c.fill();
  }),
  "tweening-save-restore": scene((c, frame) => {
    fill(c, "#17191f");
    const t = 3 - Math.abs(3 - frame / 30);
    const x = -300 + 300 * (ease(t) + ease(t - 2));
    const y = -300 + 300 * ease(t - 1);
    const size = 1 + 0.5 * ease(t) - ease(t - 1) + 0.5 * ease(t - 2);
    c.fillStyle = "#e13238";
    c.beginPath(); c.arc(960 + x, 540 + y, 75 * size, 0, Math.PI * 2); c.fill();
  }),
};

function cylinder(c, frame) {
  fill(c, "#f5f6f7");
  const text = "ALWAYS IN MOTION • ".repeat(2);
  c.font = "bold 88px Arial";
  const widths = Array.from(text, letter => c.measureText(letter).width);
  const length = widths.reduce((a, b) => a + b);
  const tilt = 52 * Math.PI / 180;
  const r = H * 0.42;
  let cursor = 0;
  c.translate(960, 540);
  c.rotate(-Math.PI / 10);
  c.textAlign = "center";
  c.textBaseline = "middle";
  for (let i = 0; i < text.length; i++) {
    const a = Math.PI * 2 * ((cursor + widths[i] / 2) / length + frame / 180);
    cursor += widths[i];
    const depth = Math.cos(a);
    c.save();
    c.translate(r * Math.sin(a), -r * depth * Math.sin(tilt));
    const stretch = 2 * Math.PI * r / length;
    c.transform(depth * stretch, Math.sin(a) * Math.sin(tilt) * stretch, 0, Math.cos(tilt), 0, 0);
    c.fillStyle = "#182033";
    c.globalAlpha = 0.65 + 0.35 * depth;
    c.fillText(text[i], 0, 0);
    c.restore();
  }
}

function split(c, frame, frames, blue, pink) {
  const p = ease((frame - 20) / 32) - ease((frame - 98) / 32);
  const shift = (W * 0.4 + 15) * p;
  c.drawImage(blue, -shift / 2, 0, W, H);
  c.fillStyle = "white";
  c.fillRect(W - shift, 0, 15, H);
  c.drawImage(pink, 0.3 * pink.width, 0, 0.4 * pink.width, pink.height, W - shift + 15, 0, W * 0.4, H);
}

function inset(c, frame, frames, blue, pink) {
  const t = clamp((frame - 15) / 35);
  const p = (1 - (1 + 7 * t) * Math.exp(-7 * t)) / (1 - 8 * Math.exp(-7));
  c.drawImage(pink, 0, 0, W, H);
  c.translate(1363 * p, 23 * p);
  c.scale(1 - 0.62 * p, 1 - 0.62 * p);
  c.beginPath();
  c.roundRect(0, 0, W * (1 - 0.604 * p), H * (1 - 0.12 * p), 48 * p);
  c.clip();
  c.drawImage(blue, -W * 0.302 * p, -H * 0.06 * p, W, H);
}

function lowerThird(c, frame, frames, blue) {
  c.drawImage(blue, 0, 0, W, H);
  const rows = [["Alex Morgan", "#2563eb"], ["Creative Developer", "#18181b"]];
  c.translate(112, 715);
  c.scale(2, 2);
  rows.forEach(([text, color], i) => {
    const offset = 4 * i;
    const width = ease((frame - offset) / 20) - ease((frame - frames + 24 + offset) / 20);
    c.font = "bold 34px Arial";
    c.fillStyle = color;
    c.save();
    c.beginPath();
    c.rect(0, 66 * i, (c.measureText(text).width + 48) * width, 66);
    c.clip();
    c.fillRect(0, 66 * i, 534, 66);
    c.fillStyle = "white";
    c.fillText(text, 24, 66 * i + 45);
    c.restore();
  });
}

function contours(art, frames) {
  const canvas = art.querySelector("canvas");
  canvas.width = 768;
  canvas.height = 432;
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(canvas.width, canvas.height);
  const pixels = new Uint32Array(image.data.buffer);
  const xWave = new Float32Array(canvas.width);
  return frame => {
    const phase = Math.PI * 2 * (3.23 + frame / frames);
    for (let x = 0; x < canvas.width; x++) xWave[x] = Math.sin(x / 82 + phase);
    for (let y = 0; y < canvas.height; y++) {
      const bend = 53 * Math.cos(y / 59 - phase);
      const level = Math.sin(y / 71 + 2 * phase);
      for (let x = 0; x < canvas.width; x++) {
        const field = xWave[x] + level + Math.cos((x + bend + y) / 86 - phase);
        pixels[y * canvas.width + x] = Math.floor(field * 3) % 2 ? 0xfffff4df : 0xffffc67c;
      }
    }
    ctx.putImageData(image, 0, 0);
  };
}

function zigzags(c, frame, frames) {
  fill(c, "#dff4ff");
  c.lineWidth = 40 / Math.sqrt(2);
  c.strokeStyle = "#7cc6ff";
  c.beginPath();
  for (let y = -80; y < H + 560; y += 80) {
    const top = y - frame / frames * 480;
    c.moveTo(0, top);
    for (let x = 80; x <= W; x += 80) c.lineTo(x, top + (x % 160 ? 80 : 0));
  }
  c.stroke();
}

export const filmScenes = {
  ...transitions, ...explainer,
  "cylinder-text": scene(cylinder),
  "slide-to-split-screen": scene(split, true),
  "picture-in-picture-transition": scene(inset, true),
  "name-lower-third": scene(lowerThird, true),
  "moving-zigzags": scene(zigzags),
  "liquid-contours": contours,
};
