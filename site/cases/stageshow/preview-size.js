// Stage dimensions declared by the examples in vendor-src/stageshow-src/examples.
// Each row is [design width, height, compact breakpoint, compact height, compact width].
// Most compact stages keep their design height and use a 358px canvas.
const stages = {
  "ai-cards": [640, 540, 600, 600],
  "ai-chat": [640, 420, 600, 520],
  calendar: [550, 360, 560, 380],
  "chart-scrub": [640, 400, 640],
  "close-up": [400, 300, 400],
  "corner-chip": [520, 360, 520],
  "cursor-morph": [550, 200, 540],
  "cursor-resize": [440, 300],
  "dark-hero": [760, 440, 760],
  "device-pair": [640, 400, 600],
  "fade-crop": [640, 360, 600],
  "form-error": [560, 400, 560, 420],
  "freeform-drag": [560, 340, 500],
  "hero-demo": [720, 340, 600, 400],
  loading: [600, 400, 600],
  "many-of-one": [640, 360, 600],
  "opposite-corners": [400, 400, 400, 358],
  "panel-annotation": [640, 440, 600, 600],
  "payout-flow": [640, 400, 600, 610],
  "dynamic-island": [640, 400, 560, 340],
  "phone-touch": [400, 520, 400],
  presence: [660, 420, 660],
  reorder: [520, 360, 520, 380],
  share: [480, 340, 440, 380],
  "stacked-cards": [520, 400, 520],
  "static-card": [400, 300, 400],
  story: [640, 452, 600, 610],
  subscriptions: [720, 440, 600, 460],
  swipe: [400, 480, 400],
  "table-edit": [660, 400, 660],
  "tilted-stack": [480, 360, 480, 340],
  upload: [760, 420, 560, 340, 400],
  "window-row": [720, 300, 600],
};

const staticScenes = new Set(["static-card", "device-pair", "fade-crop", "many-of-one", "tilted-stack"]);

export function previewHeight(example, width) {
  const narrow = width <= 600;
  const available = Math.min(880, width - (narrow ? 0 : 48));
  // The viewer wraps its transport controls and footer independently of the scene.
  const longFooter = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chrome = narrow ? 210 + (width < 328 ? 36 : 0) + (longFooter && width < 282 ? 15 : 0) + (width < 264 ? 28 : 0) : 214;
  let scene;
  if (example === "annotations") {
    const descriptionLines = available < 292 ? 4 : available < 480 ? 3 : 2;
    scene = (available < 520 ? 636 : 464) + 67 + Math.ceil(descriptionLines * 19.8);
  } else if (example === "choreography") {
    scene = 468;
  } else {
    const [wideWidth, wideHeight, breakpoint = 0, compactHeight = wideHeight, compactWidth = 358] = stages[example] ?? [640, 400];
    const fitWidth = Math.round(Math.min(wideWidth, available));
    const compact = fitWidth < breakpoint;
    const scale = Math.min(1, fitWidth / (compact ? compactWidth : wideWidth));
    scene = Math.ceil((compact ? compactHeight : wideHeight) * scale);
  }
  // Width-only previews have a selector (28px), canvas gap (16px) and outer padding (24px).
  const viewerChrome = staticScenes.has(example) ? 68 : chrome;
  return viewerChrome + Math.max(280, scene + (narrow ? 32 : 48));
}
