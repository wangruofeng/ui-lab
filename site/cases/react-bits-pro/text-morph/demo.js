import "../demo-locale.js";

const controls = document.querySelector(".morph-controls");
const stage = document.querySelector(".morph-stage");
const target = document.querySelector(".morph-target");
const canvas = stage.querySelector("canvas");
const context = canvas.getContext("2d");
const filter = document.querySelector("feGaussianBlur");
const currentWord = document.querySelector("#current-word");
const nextButton = document.querySelector("#next");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const ranges = Array.from(controls.querySelectorAll("input[type=range]"));
const presets = {
  liquid: ["liquid", "start", "#5227ff", .3, 1.1, .25, .04],
  bloom: ["liquid", "center", "#ff9ffc", .3, 1.2, .4, .04],
  shuffle: ["liquid", "random", "#b19eef", .3, 1.3, .55, .04],
  focus: ["blur", "start", "#8b5cf6", 0, 1.2, .3, .02],
  plain: ["liquid", "start", "#8b5cf6", 0, .9, 0, .02],
};
const fontFamilies = {
  inherit: '"Inter Variable", system-ui, sans-serif',
  sans: "Arial, sans-serif",
  serif: "Georgia, serif",
  mono: '"Roboto Mono", monospace',
};
const clamp = (value) => Math.max(0, Math.min(value, 1));
const lerp = (from, to, progress) => from + (to - from) * progress;
const smooth = (progress) => progress * progress * (3 - 2 * progress);
const rgb = (hex) => hex.slice(1).match(/../g).map((part) => Number.parseInt(part, 16));

let options;
let words = [];
let layouts;
let fontSize;
let width;
let height;
let baseline;
let index = 0;
let timer;
let frame;
let animation;
let inView = false;
let introPending = true;
let hovering = false;
let lastStart = 0;

function measure() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2) * options.quality;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  fontSize = Math.min(options.size, height * .59);
  const setFont = () => {
    context.font = `${options.weight} ${fontSize}px ${fontFamilies[options.family]}`;
  };
  const measureWords = () => words.map((word) => {
    const glyphs = Array.from(segmenter.segment(word), ({ segment }) => segment);
    let advance = 0;
    const letters = glyphs.map((letter, i) => {
      const w = context.measureText(letter).width;
      const next = glyphs[i + 1];
      const x = advance + w / 2;
      advance += next
        ? context.measureText(letter + next).width - context.measureText(next).width + options.spacing * fontSize
        : w;
      return { letter, x };
    });
    return { width: advance, letters };
  });

  setFont();
  let metrics = measureWords();
  let longest = Math.max(...metrics.map((word) => word.width));
  if (longest > width * .89 && width > 0) {
    fontSize *= width * .89 / longest;
    setFont();
    metrics = measureWords();
    longest = Math.max(...metrics.map((word) => word.width));
  }
  context.textAlign = "center";
  const { actualBoundingBoxAscent, actualBoundingBoxDescent } = context.measureText("Hg");
  baseline = height / 2 + (actualBoundingBoxAscent - actualBoundingBoxDescent) / 2;
  const align = { left: 0, center: .5, right: 1 }[options.align];
  const left = (width - longest) / 2;
  layouts = metrics.map((word) => word.letters.map(({ letter, x }) => ({
    letter, x: left + (longest - word.width) * align + x,
  })));
  target.style.width = `${Math.max(44, longest)}px`;
  target.style.height = `${Math.max(44, fontSize * 1.08)}px`;
}

function makeTracks(from, to) {
  const tracks = [];
  const available = new Set(to.map((_, i) => i));
  from.forEach(({ letter }, i) => {
    const matches = Array.from(available).filter((j) => to[j].letter === letter);
    const match = matches.sort((a, b) => Math.abs(to[a].x - from[i].x) - Math.abs(to[b].x - from[i].x))[0];
    available.delete(match);
    tracks.push({ from: i, to: match });
  });
  for (const i of available) tracks.push({ to: i });
  const rank = tracks.map((track) => {
    const position = track.to ?? track.from;
    const length = track.to === undefined ? from.length : to.length;
    const fraction = position / Math.max(1, length - 1);
    switch (options.staggerFrom) {
      case "end": return 1 - fraction;
      case "center": return 2 * Math.abs(fraction - .5);
      case "edges": return 2 * Math.min(fraction, 1 - fraction);
      case "random": return Math.random();
      default: return fraction;
    }
  });
  const min = Math.min(...rank);
  const spread = Math.max(...rank) - min || 1;
  return tracks.map((track, i) => ({ ...track, delay: options.stagger * (rank[i] - min) / spread }));
}

function draw(time = performance.now()) {
  context.clearRect(0, 0, width, height);
  const liquid = Boolean(animation && options.morph === "liquid");
  canvas.classList.toggle("is-liquid", liquid);
  if (!animation) {
    context.fillStyle = options.color;
    for (const { letter, x } of layouts[index]) context.fillText(letter, x, baseline);
    return;
  }

  const progress = clamp((time - animation.start) / animation.duration);
  const from = layouts[animation.from] ?? [];
  const to = layouts[index];
  const base = rgb(options.color);
  const tint = rgb(options.morphColor);
  if (liquid) {
    filter.setAttribute("stdDeviation", String(fontSize * options.goo * options.softness * .25 * Math.sin(progress * Math.PI)));
  }
  for (const track of animation.tracks) {
    const leaving = from[track.from];
    const arriving = to[track.to];
    const step = smooth(clamp((progress - track.delay) / (1 - animation.stagger)));
    const shared = leaving && arriving;
    let x = lerp(leaving?.x ?? arriving.x, arriving?.x ?? leaving.x, step);
    let alpha = 1;
    let scale = 1;
    if (!shared) {
      const layer = leaving ? to : from;
      const relative = leaving ? track.from / Math.max(1, from.length - 1) : track.to / Math.max(1, to.length - 1);
      const neighbor = layer[Math.round(relative * (layer.length - 1))];
      const visibility = leaving ? 1 - step : step;
      const drift = leaving ? step : 1 - step;
      if (neighbor) x = lerp(x, neighbor.x, options.travel * drift);
      alpha = liquid ? visibility ** .9 : visibility;
      scale += (leaving ? options.scale : -options.scale) * drift;
      if (liquid) scale *= .6 + .4 * visibility;
    }
    if (alpha <= 0) continue;
    const wave = Math.sin(step * Math.PI);
    const ink = base.map((value, channel) => Math.round(lerp(value, tint[channel], wave * options.tint)));
    context.save();
    context.translate(x, baseline - fontSize * .34);
    context.scale(scale, scale);
    context.globalAlpha = alpha;
    context.fillStyle = `rgb(${ink.join(" ")})`;
    if (!liquid && !shared && options.softness) context.filter = `blur(${(1 - alpha) * options.softness * fontSize * .095}px)`;
    const letter = (arriving ?? leaving).letter;
    const y = fontSize * .34;
    if (liquid && options.swell && wave > 0) {
      context.lineJoin = "round";
      context.lineWidth = fontSize * options.swell * wave;
      context.strokeStyle = context.fillStyle;
      context.strokeText(letter, 0, y);
    }
    context.fillText(letter, 0, y);
    context.restore();
  }
}

function play(time) {
  if (time >= animation.start + animation.duration) {
    animation = null;
    currentWord.textContent = words[index];
    draw();
    schedule();
    return;
  }
  draw(time);
  frame = requestAnimationFrame(play);
}

function show(next, intro = false) {
  clearTimeout(timer);
  lastStart = performance.now();
  const from = intro ? -1 : index;
  index = next;
  if (motion.matches) {
    currentWord.textContent = words[index];
    draw();
    return;
  }
  animation = {
    from, start: lastStart, duration: options.duration * 1000, stagger: options.stagger,
    tracks: makeTracks(layouts[from] ?? [], layouts[index]),
  };
  frame = requestAnimationFrame(play);
}

function canAdvance() {
  return words.length > 1 && (options.loop || index < words.length - 1);
}

function advance() {
  if (!animation && canAdvance()) show((index + 1) % words.length);
  updateTargets();
}

function updateTargets() {
  const manual = options.trigger !== "auto" && canAdvance();
  target.tabIndex = manual ? 0 : -1;
  if (manual) target.removeAttribute("aria-hidden");
  else target.setAttribute("aria-hidden", "true");
  nextButton.disabled = !canAdvance();
}

function schedule() {
  clearTimeout(timer);
  if (!inView || motion.matches || animation || !canAdvance() || options.trigger !== "auto"
      || options.paused || (options.pauseOnHover && hovering)) return;
  const elapsed = performance.now() - lastStart;
  timer = setTimeout(advance, Math.max(0, options.interval * 1000 - elapsed));
}

function startInView() {
  if (introPending && inView) {
    introPending = false;
    if (options.intro && !options.paused && !motion.matches) show(index, true);
  }
  schedule();
}

function update(reset = false) {
  options = Object.fromEntries(Array.from(controls.elements).filter((el) => el.name).map((el) => [
    el.name, el.type === "checkbox" ? el.checked : el.type === "range" ? el.valueAsNumber : el.value,
  ]));
  for (const input of ranges) {
    const output = input.nextElementSibling;
    const unit = output.dataset.unit ?? "";
    const digits = { size: 0, weight: 0, interval: 1, spacing: 3, swell: 3 }[input.name] ?? 2;
    output.textContent = `${input.valueAsNumber.toFixed(digits)}${unit}`;
  }
  const list = options.words.split(/[,，、]/).map((word) => word.trim()).filter(Boolean);
  const usable = list.length ? list : words.length ? words : ["Imagine"];
  if (reset || usable.join() !== words.join()) {
    cancelAnimationFrame(frame);
    animation = null;
    words = usable;
    index = 0;
    lastStart = performance.now();
    currentWord.textContent = words[index];
    introPending = reset;
  }
  measure();
  draw();
  updateTargets();
  startInView();
}

controls.addEventListener("submit", (event) => event.preventDefault());
controls.addEventListener("input", (event) => {
  const { name, value } = event.target;
  if (name === "preset") {
    const settings = ["morph", "staggerFrom", "morphColor", "tint", "duration", "stagger", "scale"];
    settings.forEach((key, i) => { controls.elements[key].value = presets[value][i]; });
  } else if (["morph", "staggerFrom", "morphColor", "tint", "duration", "stagger", "scale"].includes(name)) {
    controls.elements.preset.value = "custom";
  }
  if (name === "paused" && !event.target.checked) lastStart = performance.now();
  update();
});

document.querySelector("#reset-settings").addEventListener("click", () => {
  controls.reset();
  update(true);
});
nextButton.addEventListener("click", advance);
target.addEventListener("click", (event) => {
  if (options.trigger === "click" || (options.trigger === "hover" && (!hovering || event.detail === 0))) advance();
});
target.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "touch") return;
  hovering = true;
  if (options.trigger === "hover") advance();
  schedule();
});
target.addEventListener("pointerleave", () => {
  if (hovering && options.pauseOnHover) lastStart = performance.now();
  hovering = false;
  schedule();
});
motion.addEventListener("change", () => {
  if (motion.matches) {
    cancelAnimationFrame(frame);
    animation = null;
    currentWord.textContent = words[index];
    draw();
  }
  lastStart = performance.now();
  schedule();
});
update(true);
new ResizeObserver(() => {
  measure();
  draw();
}).observe(canvas);
Promise.all(Object.values(fontFamilies).filter((font) => font.startsWith('"')).map((font) =>
  document.fonts.load(`700 132px ${font}`)
)).then(() => {
  measure();
  draw();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  startInView();
}).observe(stage);
