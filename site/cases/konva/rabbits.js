function startRabbits(canvas) {
  const ctx = canvas.getContext("2d"),
    items = [];
  const sprite = new OffscreenCanvas(36, 36),
    brush = sprite.getContext("2d");
  brush.font = "28px system-ui";
  brush.fillText("🐰", 0, 28);
  function tick() {
    ctx.clearRect(0, 0, 720, 450);
    for (const b of items) {
      b.y += b.vy;
      b.vy += 0.24;
      b.x += b.vx;
      if (b.x < 0 || b.x > 684) b.vx *= -1;
      if (b.y > 414) {
        b.y = 414;
        b.vy = -7 - Math.random() * 7;
      }
      ctx.drawImage(sprite, b.x, b.y);
    }
    requestAnimationFrame(tick);
  }
  tick();
  return (count) => {
    while (count--)
      items.push({ x: Math.random() * 684, y: Math.random() * 225, vx: Math.random() * 6 - 3, vy: 0 });
  };
}
if (typeof window === "undefined") {
  let add;
  self.onmessage = (e) => {
    if (add) add(e.data);
    else add = startRabbits(e.data);
  };
} else window.startRabbits = startRabbits;
