import { ContactUnderlineButton } from "./contact-underline-button/component";
import { GradientUnderlineButton } from "./gradient-underline-button/component";
import { OutlineWipeButton } from "./outline-wipe-button/component";
import { WhatsNewGlowButton } from "./whats-new-glow-button/component";

export function UnderlineWipeStudy() {
  return (
    <div className="button-study">
      <div data-sample="contact-underline-button"><ContactUnderlineButton /></div>
      <div data-sample="gradient-underline-button"><GradientUnderlineButton /></div>
      <div data-sample="outline-wipe-button"><OutlineWipeButton /></div>
      <div data-sample="whats-new-glow-button"><WhatsNewGlowButton /></div>
    </div>
  );
}
