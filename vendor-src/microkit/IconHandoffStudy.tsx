import { GetStartedCircleSwap } from "./get-started-circle-swap/component";
import { IconSwapButton } from "./icon-swap-button/component";
import { FloatingNewsletterButton } from "./floating-newsletter-button/component";

export function IconHandoffStudy() {
  return (
    <div className="button-study">
      <div data-sample="get-started-circle-swap"><GetStartedCircleSwap /></div>
      <div data-sample="icon-swap-button"><IconSwapButton /></div>
      <div data-sample="floating-newsletter-button"><FloatingNewsletterButton /></div>
    </div>
  );
}
