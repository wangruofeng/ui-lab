import { SocialHighlightCards } from "./social-highlight-cards/component";
import { SocialIconButtons } from "./social-icon-buttons/component";

export function SocialNeighborsStudy() {
  return (
    <div className="button-study">
      <div data-sample="social-highlight-cards"><SocialHighlightCards /></div>
      <div data-sample="social-icon-buttons"><SocialIconButtons /></div>
    </div>
  );
}
