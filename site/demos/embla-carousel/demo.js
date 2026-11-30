// Official Vanilla sandbox helpers and core from Embla Carousel v9.0.0-rc04 (MIT).
import EmblaCarousel from "./core.js";
import { addPrevNextButtonClickHandlers } from "./EmblaCarouselArrowButtons.js";
import { addDotButtonAndClickHandlers } from "./EmblaCarouselDotButton.js";
import { setupTweenScale } from "./EmblaCarouselTweenScale.js";
import { setupProgressBar } from "./EmblaCarouselProgressBar.js";

const root = document.querySelector(".embla");
const example = root.dataset.example;
const options = {
  loop: { loop: true },
  "slides-to-scroll": { slidesToScroll: "auto" },
  scale: { loop: true },
  progress: { dragFree: true },
};
const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
const api = EmblaCarousel(root.querySelector(".embla__viewport"), options[example]);
const prev = root.querySelector(".embla__button--prev");
const next = root.querySelector(".embla__button--next");
if (english) {
  prev.ariaLabel = "Previous page";
  next.ariaLabel = "Next page";
}
addPrevNextButtonClickHandlers(api, prev, next);
if (example === "progress") {
  const update = setupProgressBar(api, root.querySelector(".embla__progress__bar"));
  update();
  api.on("reinit", update).on("scroll", update).on("slidefocus", update);
} else {
  addDotButtonAndClickHandlers(api, root.querySelector(".embla__dots"));
  const labelDots = () => root.querySelectorAll(".embla__dot").forEach((dot, i) => {
    dot.ariaLabel = english ? `Go to page ${i + 1}` : `转到第 ${i + 1} 页`;
    dot.setAttribute("aria-current", String(i === api.selectedSnap()));
  });
  labelDots();
  api.on("select", labelDots).on("reinit", labelDots);
}
if (example === "scale") setupTweenScale(api);
