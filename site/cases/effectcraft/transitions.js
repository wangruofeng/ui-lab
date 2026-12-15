// Canvas interpretations of EffectCraft's masks. The timeline includes a 12-frame lead-in.
const W = 1920, H = 1080;
const clamp = n => Math.max(0, Math.min(1, n));
const ease = p => p < .5 ? 4 * p ** 3 : 1 - 4 * (1 - p) ** 3;

function feather(c, progress, x, y, width) {
  const length = Math.hypot(x, y);
  const at = (progress * (W * Math.abs(x) + H * Math.abs(y) + width * length) - width * length);
  const dx = x / length, dy = y / length;
  const startX = (x < 0 ? W : 0) + at / length * dx;
  const startY = (y < 0 ? H : 0) + at / length * dy;
  const fill = c.createLinearGradient(startX, startY, startX + width * dx, startY + width * dy);
  fill.addColorStop(0, "black");
  fill.addColorStop(1, "transparent");
  c.fillStyle = fill;
  c.fillRect(0, 0, W, H);
}

function tiles(c, p) {
  for (let row = 0; row < 23; row++) {
    for (let col = 0; col < 40; col++) {
      const seed = Math.sin((row * 40 + col + 1) * 17.71) * 43993;
      c.globalAlpha = clamp(4 * p - 3 * (seed - Math.floor(seed)));
      c.fillRect(col * 48, row * 48, 48, 48);
    }
  }
}

function cards(c, p, front, back) {
  c.fillStyle = "#18202c";
  c.fillRect(0, 0, W, H);
  for (let col = 0; col < 8; col++) {
    const angle = Math.PI * clamp((p * 1.7 - col / 7) / .7);
    const scale = Math.abs(Math.cos(angle));
    const x = col * 240;
    for (let y = 0; y < H; y += 270) {
      const left = x + 120 * (1 - scale);
      c.drawImage(angle < Math.PI / 2 ? front : back, x, y, 240, 270, left, y, 240 * scale, 270);
      c.fillStyle = `rgba(0,0,0,${.55 * Math.sin(angle)})`;
      c.fillRect(left, y, scale * 240, 270);
    }
  }
}

const masks = {
  fadeIn: [15, (c, p) => { c.globalAlpha = p; c.fillRect(0, 0, W, H); }],
  wipeInFromLeft: [30, (c, p) => feather(c, p, 1, 0, 40)],
  wipeInFromRight: [30, (c, p) => feather(c, p, -1, 0, 40)],
  wipeInFromTop: [27, (c, p) => feather(c, p, 0, 1, 30)],
  wipeInFromBottom: [27, (c, p) => feather(c, p, 0, -1, 30)],
  diagonalSweepIn: [36, (c, p) => feather(c, p, 1, -1, 160)],
  clockReveal: [36, (c, p) => {
    c.beginPath();
    c.moveTo(W / 2, H / 2);
    c.arc(W / 2, H / 2, 1110, -Math.PI / 2, (2 * p - .5) * Math.PI);
    c.fill();
  }],
  slatsDown: [24, (c, p) => {
    for (let y = 0; y < H; y += 36) c.fillRect(0, y, W, 36 * p);
  }],
  mosaicFadeIn: [36, tiles],
  cardFlipIn: [42, cards],
  lineSweepIn: [30, (c, p) => {
    const slope = Math.tan(Math.PI / 6);
    for (let y = 0; y < H; y += 30) {
      c.fillRect(0, H - y - 30, Math.max(0, p * (W + H * slope) - y * slope), 30);
    }
  }],
};
const reverse = {
  fadeOut: "fadeIn", wipeOutToRight: "wipeInFromRight", clockWipeOut: "clockReveal", cardFlipOut: "cardFlipIn",
};

function layer() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  return canvas.getContext("2d");
}

export function maskScene(shot, blue, pink) {
  const front = layer(), back = layer(), overlay = layer();
  shot(front, blue, "A");
  shot(back, pink, "B");
  return (c, frame, id) => {
    const [duration, draw] = masks[reverse[id] ?? id];
    let p = ease(clamp((frame - 12) / duration));
    if (reverse[id]) p = 1 - p;
    c.drawImage(front.canvas, 0, 0);
    if (!p) return;
    if (p === 1) return c.drawImage(back.canvas, 0, 0);
    if (draw === cards) return cards(c, p, front.canvas, back.canvas);
    overlay.clearRect(0, 0, W, H);
    overlay.save();
    draw(overlay, p);
    overlay.globalAlpha = 1;
    overlay.globalCompositeOperation = "source-in";
    overlay.drawImage(back.canvas, 0, 0);
    overlay.restore();
    c.drawImage(overlay.canvas, 0, 0);
  };
}
