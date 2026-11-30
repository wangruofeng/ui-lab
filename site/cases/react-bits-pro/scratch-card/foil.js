// Tile the fine grain and horizontal milling marks independently of the moving light.
function brushedTexture() {
  const tile = document.createElement("canvas");
  tile.width = 384;
  tile.height = 224;
  const ctx = tile.getContext("2d");
  const pixels = ctx.createImageData(tile.width, tile.height);
  for (let y = 0; y < tile.height; y++) {
    const line = (Math.random() - .5) * 11;
    let streak = 0;
    for (let x = 0; x < tile.width; x++) {
      streak = .96 * streak + (Math.random() - .5) * 4;
      const grain = line + streak + (Math.random() - .5) * 28;
      const i = (y * tile.width + x) * 4;
      pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = grain > 0 ? 255 : 0;
      pixels.data[i+3] = Math.abs(grain);
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return tile;
}

const texture = brushedTexture();
export function drawFoil(ctx, settings, light, mask) {
  const { width, height, label, foil, finish } = settings;
  const start = width * (-.23 + light * .26);
  const bands = ctx.createLinearGradient(start, 0, start + width * 1.22, height * .68);
  const rgb = [1, 3, 5].map(i => parseInt(foil.slice(i, i + 2), 16));
  for (const [offset, shade] of [[0,-15],[.16,12],[.32,-13],[.44,-27],[.56,5],[.65,42],[.77,4],[.86,-4],[1,30]]) {
    bands.addColorStop(offset, `rgb(${rgb.map(v => v + shade).join(" ")})`);
  }
  ctx.fillStyle = bands;
  ctx.fillRect(0, 0, width, height);
  if (finish === "holographic") {
    const tint = ctx.createLinearGradient(start, 0, start + width, height);
    ["#81cbe585","#efbdf399","#f3de8599","#a1ebe699"].forEach((color,i) => tint.addColorStop(i / 3, color));
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.fillStyle = ctx.createPattern(texture, "repeat");
  ctx.fillRect(0, 0, width, height);
  ctx.font = '600 14px Inter, system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffffb0";
  ctx.fillText(label, width / 2, height / 2 + 1, width - 24);
  ctx.fillStyle = "#282a325e";
  ctx.fillText(label, width / 2, height / 2, width - 24);
  ctx.globalCompositeOperation = "destination-out";
  ctx.drawImage(mask, 0, 0, width, height);
  ctx.globalCompositeOperation = "source-over";
}

// Cut the partially erased foil into adjoining, irregular triangles. Each piece
// keeps its original highlight and holes while the wave reaches it.
export function makeFragments(canvas, width, height, origin, radius) {
  const source = document.createElement("canvas");
  source.width = width * 2;
  source.height = height * 2;
  const ctx = source.getContext("2d");
  ctx.scale(2, 2);
  ctx.beginPath();
  ctx.roundRect(0, 0, width, height, radius);
  ctx.clip();
  ctx.drawImage(canvas, 0, 0, width, height);
  const cols = Math.ceil(width / 31);
  const rows = Math.ceil(height / 29);
  const mesh = Array.from({length: rows + 1}, (_, y) => Array.from({length: cols + 1}, (_, x) => [
    (x + (x && x < cols ? (Math.random() - .5) * .65 : 0)) * width / cols,
    (y + (y && y < rows ? (Math.random() - .5) * .65 : 0)) * height / rows,
  ]));
  const pieces = [];
  function piece(a,b,c) {
    const x = (a[0] + b[0] + c[0]) / 3;
    const y = (a[1] + b[1] + c[1]) / 3;
    const left = Math.floor(Math.min(a[0],b[0],c[0]));
    const top = Math.floor(Math.min(a[1],b[1],c[1]));
    const patch = document.createElement("canvas");
    patch.width = 2 * (Math.ceil(Math.max(a[0],b[0],c[0])) - left);
    patch.height = 2 * (Math.ceil(Math.max(a[1],b[1],c[1])) - top);
    const g = patch.getContext("2d");
    g.setTransform(2,0,0,2,-2*left,-2*top);
    g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.closePath(); g.clip();
    g.drawImage(source, 0, 0, width, height);
    pieces.push({ patch, x, y, left, top, delay: Math.hypot(x-origin.x,y-origin.y) * .85, drift: (Math.random()-.5)*60, spin: (Math.random()-.5)*7 });
  }
  for (let y=0; y<rows; y++) for (let x=0; x<cols; x++) {
    const [a,b] = mesh[y].slice(x,x+2);
    const [c,d] = mesh[y+1].slice(x,x+2);
    piece(a,b,c); piece(b,d,c);
  }
  return pieces;
}

export function drawFragments(ctx, pieces, elapsed) {
  for (const {patch,x,y,left,top,delay,drift,spin} of pieces) {
    const t = Math.max(0, (elapsed-delay)/620);
    if (t >= 1) continue;
    ctx.save();
    ctx.translate(x+drift*t, y-14*t+138*t*t);
    ctx.rotate(spin*t);
    ctx.scale(Math.cos(t*4.4),1);
    ctx.globalAlpha = 1-t*t;
    ctx.drawImage(patch,left-x,top-y,patch.width/2,patch.height/2);
    ctx.restore();
  }
}
