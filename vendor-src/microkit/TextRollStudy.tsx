import { ProjectTextSwapButton } from "./project-text-swap-button/component";
import { ViewMoreTextSwap } from "./view-more-text-swap/component";
import { StaggeredLetterGlowButton } from "./staggered-letter-glow-button/component";
import { NextRevealButton } from "./next-reveal-button/component";

export function TextRollStudy() {
  return (
    <div className="button-study">
      <div data-sample="project-text-swap-button"><ProjectTextSwapButton /></div>
      <div data-sample="view-more-text-swap"><ViewMoreTextSwap /></div>
      <div data-sample="staggered-letter-glow-button"><StaggeredLetterGlowButton /></div>
      <div data-sample="next-reveal-button"><NextRevealButton /></div>
    </div>
  );
}
