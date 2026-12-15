import { ContactRevealButton } from "./contact-reveal-button/component";
import { ExpandingContactButton } from "./expanding-contact-button/component";
import { TalkArrowRevealButton } from "./talk-arrow-reveal-button/component";
import { WhiteContactOrbitButton } from "./white-contact-orbit-button/component";

export function ContactExpandStudy() {
  return (
    <div className="button-study">
      <div data-sample="contact-reveal-button"><ContactRevealButton /></div>
      <div data-sample="expanding-contact-button"><ExpandingContactButton /></div>
      <div data-sample="talk-arrow-reveal-button"><TalkArrowRevealButton /></div>
      <div data-sample="white-contact-orbit-button"><WhiteContactOrbitButton /></div>
    </div>
  );
}
