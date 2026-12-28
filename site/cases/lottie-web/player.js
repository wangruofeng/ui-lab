import { collection } from "./cases.js";
const params = new URLSearchParams(location.search);
const en = params.get("lang") === "en";
const id = params.get("case");
const item = collection.categories.flatMap((g) => g.items).find((i) => i.id === id);
const screen = document.querySelector("#screen"),
  toggle = document.querySelector("#toggle"),
  restart = document.querySelector("#restart"),
  slider = document.querySelector("input"),
  out = document.querySelector("output");
document.documentElement.lang = en ? "en" : "zh-CN";
restart.textContent = en ? "Replay" : "重播";
slider.setAttribute("aria-label", en ? "Progress" : "播放进度");
let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches,
  seek,
  play;
function report(v) {
  slider.value = Math.round(v * 1000);
  out.value = Math.round(v * 100) + "%";
}
function setPlaying(v) {
  playing = v;
  toggle.textContent = v ? (en ? "Pause" : "暂停") : en ? "Play" : "播放";
  play(v);
}
function connect() {
  setPlaying(playing);
  toggle.onclick = () => setPlaying(!playing);
  restart.onclick = () => {
    seek(0);
    setPlaying(true);
  };
  slider.oninput = () => {
    setPlaying(false);
    seek(slider.value / 1000);
  };
}
async function vector() {
  const lib = document.createElement("script");
  lib.src = "lottie.min.js";
  await new Promise((res, rej) => {
    lib.onload = res;
    lib.onerror = rej;
    document.head.append(lib);
  });
  screen.style.background = ["catrim", "banner"].includes(id) ? "#ccc" : "#333";
  const renderer = ["banner", "bodymovin", "gatin", "grunt", "happy2016"].includes(id) ? "html" : "svg";
  if (id === "grunt") window.lottie.setQuality(500);
  const anim = window.lottie.loadAnimation({
    container: screen,
    renderer,
    path: "data/" + id + ".json",
    loop: true,
    autoplay: false,
  });
  anim.addEventListener("DOMLoaded", () => {
    const n = anim.totalFrames - 1;
    anim.addEventListener("enterFrame", () => report(Math.min(1, anim.currentFrame / n)));
    new ResizeObserver(() => anim.resize()).observe(screen);
    play = (v) => (v ? anim.play() : anim.pause());
    seek = (v) => {
      anim.goToAndStop(v * n, true);
      report(v);
    };
    seek(playing ? 0 : 0.5);
    connect();
  });
}
async function gif() {
  const url = "gifs/" + item.gif + ".gif";
  const data = await (await fetch(url)).arrayBuffer();
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  screen.append(canvas);
  let n, render;
  if (window.ImageDecoder && (await ImageDecoder.isTypeSupported("image/gif"))) {
    const decoder = new ImageDecoder({ data, type: "image/gif" });
    await decoder.tracks.ready;
    n = decoder.tracks.selectedTrack.frameCount;
    render = async (index, current) => {
      const { image } = await decoder.decode({ frameIndex: index });
      try {
        if (current !== serial) return;
        if (canvas.width !== image.displayWidth || canvas.height !== image.displayHeight) {
          canvas.width = image.displayWidth;
          canvas.height = image.displayHeight;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0);
        return image.duration / 1000 || 50;
      } finally {
        image.close();
      }
    };
  } else {
    const { GifReader } = await import("./gif-reader.js");
    const reader = new GifReader(new Uint8Array(data));
    n = reader.numFrames();
    canvas.width = reader.width;
    canvas.height = reader.height;
    // All bundled GIFs use disposal 1. Keep previous pixels for incremental frames.
    const buffer = ctx.createImageData(reader.width, reader.height);
    let previous = -1;
    render = (index) => {
      if (index < previous) {
        buffer.data.fill(0);
        previous = -1;
      }
      while (previous < index) reader.decodeAndBlitFrameRGBA(++previous, buffer.data);
      ctx.putImageData(buffer, 0, 0);
      return reader.frameInfo(index).delay * 10 || 50;
    };
  }
  let index = playing ? 0 : Math.floor(n / 2),
    timer,
    serial = 0;
  async function draw() {
    const current = ++serial;
    clearTimeout(timer);
    const start = performance.now();
    const delay = await render(index, current);
    if (current !== serial) return;
    report(index / (n - 1));
    if (playing)
      timer = setTimeout(
        () => {
          index = (index + 1) % n;
          draw();
        },
        Math.max(0, delay - (performance.now() - start)),
      );
  }
  play = (v) => {
    clearTimeout(timer);
    if (v) draw();
  };
  seek = (v) => {
    index = Math.round(v * (n - 1));
    draw();
  };
  if (!playing) await draw();
  connect();
}
if (item.gif) await gif();
else await vector();
