const cycle = Math.PI * 2;

function wrap(value) {
  return value - Math.floor(value);
}

function fadeAtWrap(progress, width) {
  return Math.min(1, progress / width, (1 - progress) / width);
}

export function coinPose(pattern, index, count, travel, width, height) {
  const offset = index / count;
  const progress = wrap(offset + travel);
  const phase = progress * cycle;
  const baseRock = Math.sin(phase * 4 - travel * cycle);
  const horizontal = offset - 0.5;

  switch (pattern) {
    case "ring": {
      const y = Math.sin(phase) * 0.36;
      return { x: Math.cos(phase) * 0.37, y, radius: 0.112, axis: phase + Math.PI / 2, rock: baseRock, depth: -y };
    }
    case "helix": {
      const angle = progress * cycle * 1.15 + 1;
      const depth = Math.cos(angle);
      return {
        x: (progress - 0.5) * width * 0.65 + depth * 0.05,
        y: Math.sin(angle) * 0.34,
        radius: 0.106 + depth * 0.028,
        axis: -0.40 + Math.cos(angle) * 1.15,
        rock: 0.30 + Math.sin(angle + phase * 2) * 1.25,
        depth,
        opacity: fadeAtWrap(progress, 0.075),
      };
    }
    case "wave": {
      const x = (offset + 0.5 / count - 0.5) * width * 0.91;
      const wave = (offset * 2.2 - travel) * cycle;
      return {
        x,
        y: Math.sin(wave) * 0.19,
        radius: Math.min(0.104, width / count * 0.61) * (1 + Math.cos(wave) * 0.12),
        axis: -0.10 + Math.cos(wave) * 0.18,
        rock: Math.sin(wave + 0.9),
        depth: Math.cos(wave),
      };
    }
    case "grid": {
      const columns = Math.ceil(Math.sqrt(count * Math.min(2.25, width / height * 1.35)));
      const rows = Math.ceil(count / columns);
      const row = Math.floor(index / columns);
      const rowCount = Math.min(columns, count - row * columns);
      const gap = Math.min(width / (columns + 0.65), height / (rows + 0.65));
      return {
        x: (index % columns - (rowCount - 1) / 2) * gap,
        y: ((rows - 1) / 2 - row) * gap,
        radius: gap * 0.47,
        axis: 0.76 + Math.sin(phase + index) * 0.18,
        rock: Math.sin(phase + row * 0.8) * 1.82,
        depth: row,
      };
    }
    case "vortex": {
      const angle = progress * cycle * 1.52 + travel * cycle;
      const spread = 0.09 + 0.74 * progress ** 1.2;
      return {
        x: Math.cos(angle) * spread * Math.min(width, 1.55),
        y: Math.sin(angle) * spread * Math.min(height, 1.2),
        radius: 0.059 + 0.39 * progress ** 2,
        axis: angle + Math.PI / 2 + Math.sin(phase * 2) * 0.55,
        rock: baseRock * 1.36,
        depth: progress,
        opacity: fadeAtWrap(progress, 0.08),
      };
    }
    case "float": {
      const angle = (wrap(index * 0.618034) + travel) * cycle;
      const depth = Math.sin(angle + 0.9);
      return {
        x: (horizontal + 0.5 / count) * width * 0.76 + Math.sin(angle) * 0.075,
        y: (wrap(index * 0.381966 + 0.3) - 0.5) * height * 0.65 + Math.cos(angle) * 0.07,
        radius: 0.156 + depth * 0.051,
        axis: Math.cos(angle) * 1.55,
        rock: Math.sin(angle * 2 + index) * 1.7,
        depth,
      };
    }
    default: {
      const x = (progress - 0.5) * Math.max(3.18, width + 1.25);
      return {
        x,
        y: -x * 0.62 + Math.sin(x * 4) * 0.055,
        radius: 0.175 * Math.max(0.55, 1 + x * 0.48),
        axis: -0.24 + Math.min(0, x) * 0.85 + 0.15 * Math.sin(x * 3.5),
        rock: baseRock,
        depth: progress,
      };
    }
  }
}
