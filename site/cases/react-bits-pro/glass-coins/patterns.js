const tau = Math.PI * 2;
const rad = Math.PI / 180;
const wrap = (v, length) => v - Math.floor(v / length) * length;

export function coinPose(s, index, loops, width, height) {
  const slot = wrap(index + loops * s.drift, s.count);
  const centered = slot - s.count / 2;
  const phase = tau * slot / s.count;
  const beat = tau * loops;
  let r = s.size / 2;
  let x = 0, y = 0, z = 0, axis = 0, localTurn = 0, opacity = 1;
  let rockingSlot = index;
  switch (s.pattern) {
    case "stream": {
      rockingSlot = centered;
      x = centered * .29 * s.spacing;
      y = -.57 * x + .075 * s.sway * Math.sin(3.7 * x);
      z = centered * .090;
      axis = Math.min(0, x) * .96 + .12 * Math.sin(x * 3.5);
      if (s.count > 1) opacity = Math.min(1, slot / .4, (s.count - slot) / .4);
      break;
    }
    case "ring": {
      const radius = Math.min(.5 - r, s.count * s.size * s.spacing / tau);
      x = Math.sin(phase) * radius;
      y = Math.cos(phase) * radius;
      z = .2 * Math.sin(phase);
      axis = -phase;
      break;
    }
    case "helix": {
      rockingSlot = slot;
      const helix = centered * .59;
      x = centered * .117 * s.spacing;
      y = Math.sin(helix) * .285 * s.sway;
      z = Math.cos(helix) * .2;
      axis = Math.PI / 2;
      localTurn = helix;
      break;
    }
    case "wave": {
      const gap = Math.min(s.size * s.spacing, width / (s.count + .9));
      r = Math.min(r, gap * .50);
      x = (index - (s.count - 1) / 2) * gap;
      const crest = tau * (index * s.ripple - loops * s.drift);
      y = Math.sin(crest) * .14 * s.sway;
      z = Math.cos(crest) * .035;
      axis = -.22 * Math.cos(crest);
      break;
    }
    case "grid": {
      const cols = Math.min(s.count, Math.ceil(Math.sqrt(s.count * width / height)));
      const rows = Math.ceil(s.count / cols);
      const gap = Math.min(s.size * s.spacing, width / (cols + .3), height / (rows + .3));
      const row = Math.floor(index / cols);
      x = (index % cols - (Math.min(cols, s.count - row * cols) - 1) / 2) * gap;
      y = ((rows - 1) / 2 - row) * gap;
      r = Math.min(r, gap * .48);
      axis = Math.PI / 4;
      rockingSlot = index % cols + row * .65;
      break;
    }
    case "vortex": {
      rockingSlot = slot;
      const distance = slot / s.count;
      const spokes = Math.ceil(s.count / 2);
      const spoke = index * tau / spokes + .30 + beat * s.drift / s.count + .18 * s.sway * distance;
      const spread = (.16 + distance * .33) * s.spacing;
      x = Math.cos(spoke) * spread;
      y = Math.sin(spoke) * spread;
      z = distance * .43 - .16;
      r *= .62 + distance * 1.00;
      axis = spoke - Math.PI / 2 + .25 * Math.sin(spoke) * s.sway;
      opacity = s.count === 1 ? 1 : Math.min(1, slot * 2, (s.count - slot) * 2);
      break;
    }
    case "float": {
      // Stagger the columns so even the closest coins have room to turn.
      const cols = Math.ceil(Math.sqrt(s.count * width / height));
      const rows = Math.ceil(s.count / cols);
      const col = index % cols, row = Math.floor(index / cols);
      const rowCount = Math.min(cols, s.count - row * cols);
      const bob = beat * s.drift + index * 2.4;
      x = ((col + .5) / rowCount - .5) * width * .91 * s.spacing + .037 * Math.cos(bob) * s.sway;
      y = (.5 - (row + .5) / rows) * height * .96 * s.spacing +
        Math.sin(col * 2.3 + row * 1.7) * .085 + .035 * Math.sin(bob) * s.sway;
      r = Math.min(r, width / (cols + .3) * .47, height / (rows + .4) * .47);
      z = .16 * Math.sin(bob);
      axis = Math.sin(index * 2.4 + .55) * .88;
      break;
    }
  }
  if (s.count === 1 && ["helix", "stream", "vortex"].includes(s.pattern)) x = y = z = 0;
  z *= s.depth;
  const yaw = s.yaw * rad, pitch = s.pitch * rad, angle = s.angle * rad;
  const across = x * Math.cos(yaw) + z * Math.sin(yaw);
  const away = z * Math.cos(yaw) - x * Math.sin(yaw);
  const up = y * Math.cos(pitch) - away * Math.sin(pitch);
  const depth = away * Math.cos(pitch) + y * Math.sin(pitch);
  const perspective = 1 / Math.max(.42, 1 - depth);
  const turn = (s.turn + s.rock * Math.sin(beat + rockingSlot * s.ripple * tau)) * rad
    + Math.PI * (loops * s.spin + rockingSlot * s.twist) + localTurn;
  return {
    x: (across * Math.cos(angle) - up * Math.sin(angle)) * perspective + s.centerX * width / 2,
    y: (across * Math.sin(angle) + up * Math.cos(angle)) * perspective - s.centerY * height / 2,
    radius: r * perspective, axis: axis + angle - s.tilt * rad, turn, depth, opacity,
  };
}
