import { createRoot } from "react-dom/client";
import RainbowButton from "./rainbow-button-demo";
import ShimmerButton from "./shimmer-button-demo";
import RippleButton from "./ripple-button-demo";
import PulsatingButton from "./pulsating-button-demo";
import InteractiveHoverButton from "./interactive-hover-button-demo";
import AuroraText from "./aurora-text-demo";
import RetroGrid from "./retro-grid-demo";
import HyperText from "./hyper-text-demo";
import Text3DFlip from "./text-3d-flip-demo";
import WordRotate from "./word-rotate-demo";
import SpinningText from "./spinning-text-demo";
import InteractiveGridPattern from "./interactive-grid-pattern-demo";
import AnimatedGridPattern from "./animated-grid-pattern-demo";
import GridPattern from "./grid-pattern-demo";

const demos = {
  "rainbow-button": RainbowButton,
  "shimmer-button": ShimmerButton,
  "ripple-button": RippleButton,
  "pulsating-button": PulsatingButton,
  "interactive-hover-button": InteractiveHoverButton,
  "aurora-text": AuroraText,
  "retro-grid": RetroGrid,
  "hyper-text": HyperText,
  "text-3d-flip": Text3DFlip,
  "word-rotate": WordRotate,
  "spinning-text": SpinningText,
  "interactive-grid-pattern": InteractiveGridPattern,
  "animated-grid-pattern": AnimatedGridPattern,
  "grid-pattern": GridPattern,
};
// The official examples respond to the documentation viewport, even when
// their preview column is narrower than the active breakpoint.
const viewport = window.frameElement ? window.parent : window;
for (const [className, query] of [
  ["sm-viewport", "(min-width: 40rem)"],
  ["md-viewport", "(min-width: 48rem)"],
  ["lg-viewport", "(min-width: 64rem)"],
  ["dark", "(prefers-color-scheme: dark)"],
]) {
  const media = viewport.matchMedia(query);
  const sync = () => document.documentElement.classList.toggle(className, media.matches);
  sync();
  media.addEventListener("change", sync);
}

const root = document.getElementById("root")!;
const Demo = demos[root.dataset.demo as keyof typeof demos];
createRoot(root).render(<Demo />);
