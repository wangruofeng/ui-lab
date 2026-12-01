import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Liquid } from "liquid-gooey";
type EffectType = "morph" | "move" | "bend" | "melt";
const EASES: Record<string, string> = {
  Bouncy: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  Smooth: "cubic-bezier(0.3, 1.05, 0.4, 1)",
  Snappy: "cubic-bezier(0.22, 1, 0.36, 1)",
};
const EASE_OPTIONS = [
  { value: "Bouncy", label: "Bouncy" },
  { value: "Smooth", label: "Smooth" },
  { value: "Snappy", label: "Snappy" },
] as const;
type EaseName = (typeof EASE_OPTIONS)[number]["value"];

/* Use the site slider color for the liquid thumb in both themes. */
type GooeyTheme = "dark" | "light";
const SURFACE_DEFAULT = "default";
const FILLS: Record<GooeyTheme, Record<EffectType, string>> = {
  dark: { morph: "#202020", move: "var(--range-fill)", bend: "#202020", melt: "#ffffff" },
  light: { morph: "#ffffff", move: "var(--range-fill)", bend: "#ffffff", melt: "#ffffff" },
};
/* The liquid surface shadows, verbatim from the live page's theme.ts
   ("Figma soft"): the dark Logram dropdown spec, and light's prototype
   Figma elevation. */
const LIQUID_SHADOW: Record<GooeyTheme, string> = {
  dark:
    "0 0 0 1px rgba(255, 255, 255, 0.04) inset, 0 1px 0 0 rgba(255, 255, 255, 0.03) inset, " +
    "0 0 0 1px rgba(0, 0, 0, 0.06), 0 2px 6px 0 rgba(0, 0, 0, 0.05), 0 4px 42px 0 rgba(0, 0, 0, 0.24)",
  light:
    "0 0 0 1px rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.05), 0 4px 42px rgba(0, 0, 0, 0.06)",
};

/* Content ink flips with the liquid's luminance so icons stay legible on
   both the dark surface defaults and the light/colored fills. */
function inkFor(fill: string): string {
  const m = fill.match(/^#([0-9a-f]{6})$/i);
  if (!m) return "#fbfbfb";
  const n = parseInt(m[1], 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 140 ? "#17181c" : "#fbfbfb";
}

interface GroupTuning {
  blur: number;
  contrast: number;
  fill: string; // SURFACE_DEFAULT or a hex override
  waviness: number;
}

function fillFor(group: GroupTuning, effect: EffectType, theme: GooeyTheme): string {
  return group.fill === SURFACE_DEFAULT ? FILLS[theme][effect] : group.fill;
}

/* ── Morph demo: the live PlusMenu, verbatim ──────────────────── */

const SATELLITES = [
  {
    label: "New file",
    x: -54,
    y: -34,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 1.5H4A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V6z" />
        <path d="M9 1.5V6h4.5" />
      </svg>
    ),
  },
  {
    label: "Add image",
    x: 0,
    y: -64,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1.5" y="1.5" width="13" height="13" rx="2" />
        <circle cx="5.5" cy="5.5" r="1.25" />
        <path d="M14.5 10.5L11 7l-7.5 7.5" />
      </svg>
    ),
  },
  {
    label: "New folder",
    x: 54,
    y: -34,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 12.5A1.5 1.5 0 0 1 13 14H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h3L7.5 4H13a1.5 1.5 0 0 1 1.5 1.5z" />
      </svg>
    ),
  },
];

/* Live PlusMenu defaults (DEFAULTS in demos/PlusMenu.tsx). */
interface MorphKnobs {
  openDur: number;
  /** The live menu closes faster than it opens; both are tunable here. */
  closeDur: number;
  openEase: EaseName;
  openStagger: number;
  closeStagger: number;
  spread: number;
  anticipDist: number;
  anticipDur: number;
  iconDur: number;
  iconDelay: number;
}
/* The live playground's PRO panel defaults (sites/gooey/playground/demos/
   PlusMenu.tsx DEFAULTS) — the Studio now exposes the same surface. */
const MORPH_DEFAULTS: MorphKnobs = {
  openDur: 550,
  closeDur: 250,
  openEase: "Bouncy",
  openStagger: 40,
  closeStagger: 0,
  spread: 1,
  anticipDist: 5,
  anticipDur: 700,
  iconDur: 180,
  iconDelay: 120,
};


export function MorphDemo({ group, knobs, theme = "dark", filter }: { group: GroupTuning; knobs: MorphKnobs; theme?: GooeyTheme; filter?: string }) {
  const [open, setOpen] = useState(false);
  const [anticipating, setAnticipating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const toggle = () => {
    /* Closing plays the anticipation nudge: the whole liquid layer (and the
       main button riding it) dips toward the returning satellites' momentum
       and settles back. Side effects stay OUT of the state updater —
       StrictMode double-invokes updaters. */
    if (open && knobs.anticipDist > 0) {
      if (timer.current) clearTimeout(timer.current);
      setAnticipating(false);
      requestAnimationFrame(() => setAnticipating(true));
      timer.current = setTimeout(() => setAnticipating(false), knobs.anticipDur);
    }
    setOpen((o) => !o);
  };

  const fill = fillFor(group, "morph", theme);
  const vars = {
    "--pm-anticip": `${knobs.anticipDist}px`,
    "--pm-anticip-dur": `${knobs.anticipDur}ms`,
    "--pm-icon-dur": `${knobs.iconDur}ms`,
    "--gd-ink": inkFor(fill),
  } as CSSProperties;

  const phase = open
    ? { dur: knobs.openDur, ease: EASES[knobs.openEase], stagger: knobs.openStagger }
    : { dur: knobs.closeDur, ease: EASES.Snappy, stagger: knobs.closeStagger };

  return (
    <Liquid
      filter={filter}
      blur={group.blur}
      contrast={group.contrast}
      fill={fill}
      shadow={LIQUID_SHADOW[theme]}
      waviness={group.waviness}
      className={`pm ${open ? "pm-open" : ""} ${anticipating ? "pm-anticipating" : ""}`}
      style={vars}
    >
      {SATELLITES.map((s, i) => (
        <Liquid.Item
          key={s.label}
          className="pm-slot"
          x={open ? s.x * knobs.spread : 0}
          y={open ? s.y * knobs.spread : 0}
          transition={{ duration: phase.dur, ease: phase.ease }}
          delay={i * phase.stagger}
        >
          <button
            type="button"
            className="pm-btn pm-sat"
            aria-label={s.label}
            tabIndex={open ? 0 : -1}
            onClick={toggle}
          >
            <span
              className="pm-sat-icon"
              style={{ transitionDelay: open ? `${knobs.iconDelay + i * phase.stagger}ms` : "0ms" }}
            >
              {s.icon}
            </span>
          </button>
        </Liquid.Item>
      ))}
      <Liquid.Item className="pm-slot">
        <button
          type="button"
          className="pm-btn pm-main"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={toggle}
        >
          <span className="pm-plus">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M10 4V16M4 10H16" />
            </svg>
          </span>
        </button>
      </Liquid.Item>
    </Liquid>
  );
}

/* The thumb travels across the 212px track, inset by its radius at each end. */
const THUMB_MAX = 200;

/* Live Slider defaults (demos/Slider.tsx). Wobble is the library default. */
interface MoveKnobs {
  springiness: number;
  wobble: number;
  stretch: number;
  trail: number;
}
const MOVE_DEFAULTS: MoveKnobs = { springiness: 0.5, wobble: 0.5, stretch: 0.6, trail: 0.35 };

export function MoveDemo({ group, knobs, theme = "dark", filter }: { group: GroupTuning; knobs: MoveKnobs; theme?: GooeyTheme; filter?: string }) {
  const [x, setX] = useState(84);
  const drag = useRef<number | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic events have no active pointer */
    }
    drag.current = e.clientX - x;
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current == null) return;
    setX(Math.min(THUMB_MAX, Math.max(0, e.clientX - drag.current)));
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <Liquid
      filter={filter}
      blur={group.blur}
      contrast={group.contrast}
      fill={fillFor(group, "move", theme)}
      shadow={LIQUID_SHADOW[theme]}
      waviness={group.waviness}
      className="sl"
    >
      <div className="sl-track" aria-hidden="true" style={{ "--offset": `${x}px` } as CSSProperties} />
      <Liquid.Item effect="move" move={knobs}>
        <div
          className="sl-thumb"
          role="slider"
          aria-label="Demo slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round((x / THUMB_MAX) * 100)}
          tabIndex={0}
          style={{ transform: `translateX(${x}px)` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={event => {
            const step = THUMB_MAX / 100;
            const next = { ArrowLeft: x - step, ArrowDown: x - step, ArrowRight: x + step, ArrowUp: x + step, Home: 0, End: THUMB_MAX };
            if (!Object.hasOwn(next, event.key)) return;
            event.preventDefault();
            setX(Math.min(THUMB_MAX, Math.max(0, next[event.key as keyof typeof next])));
          }}
        />
      </Liquid.Item>
    </Liquid>
  );
}

/* ── Bend demo: the live DragCard, verbatim ───────────────────── */

const DROP_MS = 400;
const DROP_EASE = "cubic-bezier(0.34, 1.40, 0.64, 1)";
const BEND_CLAMP_FALLBACK = { x: 70, y: 60 };

interface BendKnobs {
  vertical: number;
  horizontal: number;
  content: number;
}
const BEND_DEFAULTS: BendKnobs = { vertical: 0.6, horizontal: 0.35, content: 0.3 };

export function BendDemo({ group, knobs, theme = "dark", filter }: { group: GroupTuning; knobs: BendKnobs; theme?: GooeyTheme; filter?: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [releasing, setReleasing] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);

  /* Half the free travel in each axis: the card sits centred and moves by
     transform, so it may run to the group's edge but no further. */
  const limits = () => {
    const g = stageRef.current?.getBoundingClientRect();
    const c = cardRef.current?.getBoundingClientRect();
    if (!g || !c || !g.width || !c.width) return BEND_CLAMP_FALLBACK;
    return {
      x: Math.max(0, (g.width - c.width) / 2),
      y: Math.max(0, (g.height - c.height) / 2),
    };
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic events have no active pointer */
    }
    drag.current = { id: e.pointerId, dx: e.clientX - pos.x, dy: e.clientY - pos.y };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const lim = limits();
    setPos({
      x: Math.max(-lim.x, Math.min(lim.x, e.clientX - d.dx)),
      y: Math.max(-lim.y, Math.min(lim.y, e.clientY - d.dy)),
    });
  };
  const endDrag = () => {
    drag.current = null;
    /* Release: the card flies home on the drop animation — 400ms with the
       overshoot bezier, landing with a bounce (live DragCard). */
    setReleasing(true);
    setPos({ x: 0, y: 0 });
    window.setTimeout(() => setReleasing(false), DROP_MS);
  };

  const fill = fillFor(group, "bend", theme);
  return (
    <Liquid
      filter={filter}
      blur={group.blur}
      contrast={group.contrast}
      fill={fill}
      shadow={LIQUID_SHADOW[theme]}
      waviness={group.waviness}
      className="dgc"
      ref={stageRef}
      style={{ "--gd-ink": inkFor(fill) } as CSSProperties}
    >
      <Liquid.Item effect="bend" bend={{ vertical: knobs.vertical, horizontal: knobs.horizontal }}>
        <div
          className="dgc-card"
          ref={cardRef}
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px)`,
            transition: releasing ? `transform ${DROP_MS}ms ${DROP_EASE}` : "none",
            ["--dgc-cb" as string]: knobs.content,
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <span className="dgc-chip" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 12.5A1.5 1.5 0 0 1 13 14H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h3L7.5 4H13a1.5 1.5 0 0 1 1.5 1.5z" />
            </svg>
          </span>
          <span className="dgc-title">Gooey Project</span>
          <span className="dgc-count">45 files</span>
        </div>
      </Liquid.Item>
    </Liquid>
  );
}

/* ── Melt demo: the live MeltPair, verbatim ───────────────────── */

const MELT_CARD = 84;
const MELT_STAGE_H = 200;

interface MeltKnobs {
  blur: number;
  contrast: number;
  reach: number;
  fade: number;
  warp: number;
  mix: number;
  mixBlur: number;
  gravity: number;
  waviness: number;
}

interface Pos {
  x: number;
  y: number;
}

function MeltCard({
  src,
  pos,
  setPos,
  stageRef,
  melt,
}: {
  src: string;
  pos: Pos;
  setPos: (p: Pos) => void;
  stageRef: React.RefObject<HTMLDivElement | null>;
  melt: MeltKnobs;
}) {
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  return (
    <Liquid.Item effect="melt" melt={melt}>
      <div
        className="mp-card"
        // Size lives here, not in CSS: the melt reads the element's real
        // rect, so the constant and the painted card must not disagree.
        style={{ left: pos.x, top: pos.y, width: MELT_CARD, height: MELT_CARD }}
        onPointerDown={(e: ReactPointerEvent<HTMLDivElement>) => {
          drag.current = { id: e.pointerId, dx: e.clientX - pos.x, dy: e.clientY - pos.y };
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || e.pointerId !== d.id) return;
          // Clamp against the stage's LIVE size (narrow viewports shrink it).
          const box = stageRef.current?.getBoundingClientRect();
          const maxX = Math.max(0, (box?.width ?? MELT_CARD * 2) - MELT_CARD);
          const maxY = Math.max(0, (box?.height ?? MELT_STAGE_H) - MELT_CARD);
          setPos({
            x: Math.max(0, Math.min(maxX, e.clientX - d.dx)),
            y: Math.max(0, Math.min(maxY, e.clientY - d.dy)),
          });
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <img src={src} alt="" draggable={false} />
      </div>
    </Liquid.Item>
  );
}

export function MeltDemo({ melt, filter }: { melt: MeltKnobs; filter?: string }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [a, setA] = useState<Pos>({ x: 0, y: (MELT_STAGE_H - MELT_CARD) / 2 });
  const [b, setB] = useState<Pos>({ x: MELT_CARD + 24, y: (MELT_STAGE_H - MELT_CARD) / 2 });
  const placed = useRef(false);

  /* Lay the pair out symmetrically once the stage has a measured width —
     the two cards start a hair apart so the goo is already necking. */
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const place = () => {
      const w = el.getBoundingClientRect().width;
      if (!w) return;
      const gap = Math.min(20, Math.max(4, w - MELT_CARD * 2 - 8));
      const total = MELT_CARD * 2 + gap;
      const left = Math.max(0, (w - total) / 2);
      setA({ x: left, y: (MELT_STAGE_H - MELT_CARD) / 2 });
      setB({ x: left + MELT_CARD + gap, y: (MELT_STAGE_H - MELT_CARD) / 2 });
      placed.current = true;
    };
    place();
    const ro = new ResizeObserver(() => {
      if (!placed.current) place();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <Liquid filter={filter} className="mp" style={{ width: "min(100%, 420px)", height: MELT_STAGE_H }} ref={stageRef}>
      <MeltCard src="./melt-a.jpg" pos={a} setPos={setA} stageRef={stageRef} melt={melt} />
      <MeltCard src="./melt-b.jpg" pos={b} setPos={setB} stageRef={stageRef} melt={melt} />
    </Liquid>
  );
}
export const GOOEY_EXAMPLE_DEFAULTS = {
  group: { blur: 6, contrast: 18, fill: SURFACE_DEFAULT, waviness: 0 } as GroupTuning,
  morph: MORPH_DEFAULTS,
  move: MOVE_DEFAULTS,
  bend: BEND_DEFAULTS,
};
