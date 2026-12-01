// The sample transcript is identical in both official previews. A frame is 1/30 s.
const pages = [
  {start: 0, words: ["Captions", "can"], change: 24},
  {start: 45, words: ["move", "with"], change: 69},
  {start: 93, words: ["every"]},
  {start: 120, words: ["spoken"]},
  {start: 153, words: ["word."]},
];
const endOfSpeech = 195;
const clamp = value => Math.min(1, Math.max(0, value));
const easeOut = "cubic-bezier(.16, 1, .3, 1)";

function spring(progress) {
  const t = clamp(progress) * 7;
  return progress >= 1 ? 1 : 1 - (1 + t) * Math.exp(-t);
}

function captions(stage) {
  const line = stage.querySelector(".caption-line");
  const hasPill = document.body.dataset.element === "moving-pill-captions";
  const pill = document.createElement("i");
  pill.className = "caption-pill";
  let currentPage;
  let tokens = [];
  let currentFrame = 0;
  function draw(frame) {
    currentFrame = frame;
    const index = pages.findLastIndex(page => page.start <= frame);
    const page = frame < endOfSpeech ? pages[index] : null;
    if (page !== currentPage) {
      currentPage = page;
      line.replaceChildren();
      if (!page) return;
      if (hasPill) line.append(pill);
      tokens = page.words.map((word, i) => {
        const span = document.createElement("span");
        span.textContent = word;
        if (i) line.append(" ");
        line.append(span);
        return span;
      });
    }
    if (!page) return;
    if (hasPill) {
      const first = tokens[0];
      const next = tokens[1] ?? first;
      const mix = page.change ? spring((frame - page.change + 2.5) / 5) : 0;
      pill.style.left = (first.offsetLeft + (next.offsetLeft - first.offsetLeft) * mix - 12) + "px";
      pill.style.width = (first.offsetWidth + (next.offsetWidth - first.offsetWidth) * mix + 24) + "px";
    } else {
      const active = page.change && frame >= page.change ? 1 : 0;
      const start = active ? page.change : page.start;
      const end = (!active && page.change) || pages[index + 1]?.start || endOfSpeech;
      const pop = Math.min(spring((frame - start) / 4), clamp((end - frame) / 4));
      tokens.forEach((token, i) => {
        token.style.color = i === active ? "#2563eb" : "white";
        token.style.scale = i === active ? 1 + 0.03 * pop : 1;
      });
    }
  }
  document.fonts.load("700 80px Montserrat").then(() => draw(currentFrame));
  return draw;
}

// Seek paused Web Animations directly in frames so dragging backwards reproduces the same scene.
function track(element, keys) {
  const last = keys.at(-1).frame;
  const animation = element.animate(keys.map(({frame, ...style}) => ({...style, offset: frame / last})), {
    duration: last, fill: "both",
  });
  animation.pause();
  return animation;
}

function messages(stage) {
  const starts = [2, 27, 52];
  const ends = [10, 35, 59];
  const animations = Array.from(stage.querySelectorAll(".bubble"), (bubble, i) => track(bubble, [
    {frame: 0, opacity: 0, translate: "0 32px"},
    {frame: starts[i], opacity: 0, translate: "0 32px", easing: easeOut},
    {frame: ends[i], opacity: 1, translate: "0 0"},
  ]));
  return frame => animations.forEach(animation => { animation.currentTime = frame; });
}

function polaroids(stage, frames) {
  const album = stage.querySelector(".album");
  const last = frames - 1;
  const cards = [
    {start: 8, exit: 120, from: "-620px 260px", to: "-760px -120px", tilt: [-20, -8, -18], scale: 1.08},
    {start: 20, exit: 122, from: "340px -620px", to: "280px -720px", tilt: [16, 6, 15], scale: 1.10},
    {start: 32, exit: 124, from: "680px 380px", to: "820px 240px", tilt: [15, -3, 10], scale: 1.12},
  ];
  const animations = [];
  album.querySelectorAll(".photo").forEach((photo, i) => {
    const {start, exit, from, to, tilt, scale} = cards[i];
    animations.push(track(photo, [
      {frame: 0, opacity: 0}, {frame: start, opacity: 0, easing: "ease-in-out"},
      {frame: start + 8, opacity: 1}, {frame: exit, opacity: 1, easing: "ease-in-out"}, {frame: last, opacity: 0},
    ]), track(photo, [
      {frame: 0, translate: from, rotate: tilt[0] + "deg", scale: 1},
      {frame: start, translate: from, rotate: tilt[0] + "deg", scale: 1, easing: easeOut},
      {frame: start + 26, translate: "0 0", rotate: tilt[1] + "deg", scale: 1},
      {frame: exit, translate: "0 0", rotate: tilt[1] + "deg", scale: 1, easing: easeOut},
      {frame: last, translate: to, rotate: tilt[2] + "deg", scale},
    ]));
  });
  return frame => {
    const t = clamp((frame - 58) / (frames - 32 - 58));
    const drift = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
    album.style.translate = `0 ${-18 * drift}px`;
    album.style.scale = 1.035 ** drift;
    animations.forEach(animation => { animation.currentTime = frame; });
  };
}

export const storyScenes = {
  "moving-pill-captions": captions,
  "popping-word-captions": captions,
  "on-screen-messages": messages,
  "polaroid-pictures": polaroids,
};
