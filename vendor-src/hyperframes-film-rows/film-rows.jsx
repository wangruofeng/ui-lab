import React, {useState, useEffect, useRef} from "react";
import {createRoot} from "react-dom/client";
const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
/**
 * The homepage's showcase on a docs page: two rows of films made with HyperFrames, drifting in opposite directions.
 * As on the homepage (web-marketing HyperFramesShowcase), a row can be dragged, swiped sideways on a trackpad or moved
 * with shift+wheel, and keyboard focus brings a card into view. The card nearest the middle plays its 720p copy, the
 * others show their poster; a click opens the full film with sound. Reduced motion holds the rows still on their
 * posters and lets them scroll natively.
 */
export const FilmRows = () => {
  // Keep data inside the component: Mintlify compiles only the named export.
  const rows = [[["product-turntable", "产品旋转台", "Product turntable"], ["split-flap-board", "机械翻页字牌", "Split-flap board"], ["world-map", "世界地图", "World map"]], [["aurora", "极光", "Aurora"], ["sdf-iris", "虹膜转场", "Iris wipe"], ["flowchart", "流程图", "Flowchart"]]].map(row => row.map(([id, zh, english]) => ({
    src: "../catalog/demo.html?case=" + id + "&lang=" + (en ? "en" : "zh-CN"),
    poster: "./" + id + ".jpg", name: en ? english : zh, kind: "HyperFrames", ar: 16 / 9,
  })));
  const rootRef = useRef(null);
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  // Known on the first render, so nothing loads or moves before the preference is read.
  const [still, setStill] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const follow = (event) => setStill(event.matches);
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  const [activeCard, setActiveCard] = useState(null);
  useEffect(() => {
    if (still || paused || open) {
      setActiveCard(null);
      return;
    }
    const cards = rootRef.current.querySelectorAll(".hf-film-card");
    const pick = () => {
      let nearest = null;
      let distance = Infinity;
      for (const card of cards) {
        const box = card.getBoundingClientRect();
        if (box.right <= 0 || box.left >= window.innerWidth || box.bottom <= 0 || box.top >= window.innerHeight) continue;
        const offset = Math.abs(box.left + box.width / 2 - window.innerWidth / 2);
        if (offset < distance) {
          nearest = card.dataset.card;
          distance = offset;
        }
      }
      setActiveCard(nearest);
    };
    pick();
    const timer = setInterval(pick, 1000);
    return () => clearInterval(timer);
  }, [still, paused, open]);

  // Each row drifts by a transform the script moves (seconds per loop: 90 and 105), so a hand can move it too.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || still) return;
    const ac = new AbortController();
    const on = { signal: ac.signal };
    const stops = [...root.querySelectorAll(".hf-film-track")].map((row, r) => {
      const dir = r ? 1 : -1;
      const seconds = r ? 105 : 90;
      let x = 0;
      let fling = 0;
      let last = 0;
      let raf = 0;
      let moved = 0;
      let focused = false;
      let drag = null;
      // one loop = from a card to its twin in the second copy, gap included
      const period = () => {
        const cards = row.children;
        return cards[cards.length / 2].offsetLeft - cards[0].offsetLeft;
      };
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const loop = period();
        if (!drag?.on) {
          x += fling;
          fling = Math.abs(fling) < 0.05 ? 0 : fling * 0.86;
          if (!pausedRef.current && !focused) x += (loop / seconds) * dt;
        }
        x = ((x % loop) + loop) % loop;
        row.parentElement.scrollLeft = 0; // focus may scroll the clipped row; the transform alone places it
        row.style.transform = `translateX(${(dir < 0 ? -x : x - loop).toFixed(1)}px)`;
        raf = requestAnimationFrame(tick);
      };
      // only animates on screen
      const seen = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(raf);
        if (entry.isIntersecting) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      });
      seen.observe(row);
      // a keyboard-focused card holds the row still, centred
      row.addEventListener("focusin", (e) => {
        if (!e.target.matches(":focus-visible")) return;
        focused = true;
        const into = (row.parentElement.clientWidth - e.target.offsetWidth) / 2;
        const shift = Math.max(0.5, e.target.offsetLeft - into);
        x = dir < 0 ? shift : period() - shift;
      }, on);
      row.addEventListener("focusout", () => (focused = false), on);
      // a press is a click until it moves 6px; then the row takes the pointer and becomes a drag
      row.addEventListener("pointerdown", (e) => {
        drag = { x: e.clientX, x0: x, id: e.pointerId, on: false };
        moved = 0;
        fling = 0;
      }, on);
      row.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        moved = Math.max(moved, Math.abs(dx));
        if (!drag.on && moved > 6) {
          drag.on = true;
          row.setPointerCapture(drag.id);
          row.classList.add("is-dragging");
        }
        if (drag.on) x = drag.x0 + dx * dir;
      }, on);
      const end = () => {
        drag = null;
        row.classList.remove("is-dragging");
      };
      window.addEventListener("pointerup", end, on);
      window.addEventListener("pointercancel", end, on);
      row.addEventListener("lostpointercapture", end, on);
      // the click that ends a drag doesn't open a film; Enter and Space (detail 0) always do
      row.addEventListener("click", (e) => {
        if (e.detail > 0 && moved > 6) {
          e.stopPropagation();
          e.preventDefault();
        }
        moved = 0;
      }, { capture: true, signal: ac.signal });
      // a sideways swipe or shift+wheel moves the row; a plain vertical wheel still scrolls the page
      row.addEventListener("wheel", (e) => {
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!d) return;
        e.preventDefault();
        fling += d * -dir;
      }, { passive: false, signal: ac.signal });
      return () => {
        cancelAnimationFrame(raf);
        seen.disconnect();
        row.style.transform = "";
      };
    });
    return () => {
      ac.abort();
      for (const stop of stops) stop();
    };
  }, [still]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const card = (f, i, twin) => (
    <button
      type="button"
      key={(twin ? "t" : "") + i}
      className="hf-film-card"
      data-card={f.src + twin}
      style={{ aspectRatio: String(f.ar) }}
      aria-hidden={twin ? "true" : undefined}
      tabIndex={twin ? -1 : 0}
      onClick={() => setOpen(f)}
      aria-label={`${f.kind}: ${f.name}. ${en ? "Watch film" : "查看短片"}`}
    >
      <img src={f.poster} alt="" draggable="false" />
      {activeCard === f.src + twin && !paused && !open && !still && (
        <iframe src={f.src + "&tile=1"} title={f.name} tabIndex={-1} aria-hidden="true" />
      )}
      <span className="hf-film-label"><b>{f.kind}</b> {f.name}</span>
    </button>
  );

  return (
    <div className={"hf-film-rows not-prose" + (paused ? " is-paused" : "")} ref={rootRef}>
      {rows.map((row, r) => (
        <div className={"hf-film-row" + (r ? " is-reverse" : "")} key={r}>
          <div className="hf-film-track">
            {row.map((f, i) => card(f, i, false))}
            {row.map((f, i) => card(f, i, true))}
          </div>
        </div>
      ))}
      {/* WCAG 2.2.2: rows that move on their own get a way to stop them. Reduced motion never moves them, so no button */}
      {!still && (
        <button type="button" className="demo-trigger hf-film-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? (en ? "Play" : "播放") : (en ? "Pause" : "暂停")}
        </button>
      )}
      <dialog ref={dialogRef} className="hf-film-dialog" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dialogRef.current) setOpen(null); }}>
        {open && (
          <div>
            <iframe src={open.src} title={open.name} />
            <div className="hf-film-dialog-bar">
              <span><b>{open.kind}</b> {open.name} · made with HyperFrames</span>
              <button type="button" onClick={() => setOpen(null)}>{en ? "Close" : "关闭"}</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

createRoot(document.querySelector("#films")).render(<FilmRows />);
