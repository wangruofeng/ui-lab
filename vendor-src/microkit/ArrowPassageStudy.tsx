import { SlidingArrowLabel } from "./sliding-arrow-label/component";
import { PricingSlideLink } from "./pricing-slide-link/component";
import { ProjectsArrowButton } from "./projects-arrow-button/component";
import { ReadMoreSwap } from "./read-more-swap/component";
import { SeeMoreSwapButton } from "./see-more-swap-button/component";

export function ArrowPassageStudy() {
  return (
    <div className="button-study">
      <div data-sample="sliding-arrow-label"><SlidingArrowLabel /></div>
      <div data-sample="pricing-slide-link"><PricingSlideLink /></div>
      <div data-sample="projects-arrow-button"><ProjectsArrowButton /></div>
      <div data-sample="read-more-swap"><ReadMoreSwap /></div>
      <div data-sample="see-more-swap-button"><SeeMoreSwapButton /></div>
    </div>
  );
}
