export const motionCopyEn = {
  "drag-constraints": {
    title: "Elastic drag constraints",
    tip: "Pull the pink box beyond the edge of its container and release it.",
    criterion: "The box follows the pointer inside the container and resists movement beyond its edges. On release the entire box settles within the bounds.",
  },
  "drag-lock-direction": {
    title: "Locking a drag to its starting axis",
    tip: "Start dragging horizontally from the crosshair, then move up. Release and start a vertical drag.",
    criterion: "The first movement locks the axis and brightens its guide. Changing direction keeps the same axis until release, when the box springs back to the intersection.",
  },
  "use-transform": {
    title: "Drawing a check or a cross with drag distance",
    tip: "Pull the white card to the right and then to the left. Watch the strokes and background color.",
    criterion: "Pulling right draws a check. Pulling left draws a cross in two strokes. The gradient changes with distance and the card returns to the center on release.",
  },
  "follow-pointer-with-spring": {
    title: "Following the pointer with a spring",
    tip: "Move the pointer quickly across the canvas, then stop and follow the path of the dot.",
    criterion: "The dot trails the moving pointer. When the pointer stops, the dot overshoots and oscillates over a decreasing distance.",
  },
  "layout-animation": {
    title: "Sliding a switch between layout positions",
    tip: "Click the purple switch or focus it with Tab and press Space. Watch the handle settle.",
    criterion: "The round handle slides to the opposite end with a small spring bounce. Activating it again returns it to its starting position.",
  },
  "shared-layout-animation": {
    title: "Moving an underline between tabs",
    tip: "Select Tomato, Lettuce and Cheese. Compare the underline movement with the ingredient transition.",
    criterion: "The underline slides beneath the selected tab. The old ingredient fades upward before the new one fades in from below.",
  },
  "scroll-container": {
    title: "Fading the scrollable edges of a list",
    tip: "Scroll the color swatches horizontally. Watch the progress ring and the fades at each edge, then scroll back.",
    criterion: "The ring fills as the list scrolls. Only the right edge fades at the start, both fade in the middle, and only the left edge fades at the end.",
  },
  "scroll-track-element-in-viewport": {
    title: "Tracking scroll progress for each card",
    tip: "Scroll inside the demo and watch the ring beside each dotted card as it crosses the viewport.",
    criterion: "Each ring tracks its own card. It fills between bottom-edge and top-edge alignment with the viewport and unwinds when scrolling back.",
  },
};
