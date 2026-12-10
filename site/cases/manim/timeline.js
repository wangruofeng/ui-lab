import { bindControl } from "./controls.js";

export function phase(time, start, end) {
  return Math.max(0, Math.min(1, (time - start) / (end - start)));
}

export function playTimeline(draw) {
  bindControl(percent => {
    draw(percent / 100);
    return `${percent}%`;
  }, [100], { timeline: true });
}
