import { bindControl } from "../controls.js";

const svg = document.querySelector("svg");
const dragArea = svg.querySelector(".drag-area");
const radiusLine = svg.querySelector(".radius");
const projection = svg.querySelector(".projection");
const trace = svg.querySelector(".trace");
const handle = svg.querySelector("#handle");
const end = svg.querySelector("#end");
const slider = document.querySelector("#angle");
const centerX = 94;
const centerY = 96;
const radius = 66;
const graphStart = 207;
const graphWidth = 288;
const fullTurn = 360;
const radians = degrees => degrees * Math.PI / 180;
const heightAt = degrees => centerY - radius * Math.sin(radians(degrees));
const graphX = degrees => graphStart + graphWidth * degrees / fullTurn;

function draw(degrees) {
  const x = centerX + radius * Math.cos(radians(degrees));
  const y = heightAt(degrees);
  const curveX = graphX(degrees);
  const points = [`M${graphStart} ${centerY}`];
  for (let sample = 2; sample < degrees; sample += 2) {
    points.push(`L${graphX(sample)} ${heightAt(sample)}`);
  }
  points.push(`L${curveX} ${y}`);
  trace.setAttribute("d", points.join(" "));

  radiusLine.setAttribute("x2", x);
  radiusLine.setAttribute("y2", y);
  projection.setAttribute("x1", x);
  projection.setAttribute("x2", curveX);
  projection.setAttribute("y1", y);
  projection.setAttribute("y2", y);
  handle.setAttribute("cx", x);
  handle.setAttribute("cy", y);
  end.setAttribute("cx", curveX);
  end.setAttribute("cy", y);
  return `${degrees}°`;
}

function pointerAngle(event) {
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  return Math.atan2(centerY - point.y, point.x - centerX) * 180 / Math.PI;
}

const pause = bindControl(draw, [fullTurn]);

function dragTo(degrees) {
  slider.value = Math.round(degrees);
  slider.dispatchEvent(new Event("input"));
}
let drag;

dragArea.addEventListener("pointerdown", event => {
  if (drag || event.button !== 0) return;
  pause();
  const angle = pointerAngle(event);
  const onHandle = Math.abs((angle - slider.valueAsNumber + 540) % fullTurn - 180) < 12;
  const degrees = onHandle ? slider.valueAsNumber : (angle + fullTurn) % fullTurn;
  drag = { id: event.pointerId, angle, degrees };
  dragArea.setPointerCapture(event.pointerId);
  dragTo(degrees);
});

dragArea.addEventListener("pointermove", event => {
  if (event.pointerId !== drag?.id) return;
  const angle = pointerAngle(event);
  const delta = (angle - drag.angle + 540) % fullTurn - 180;
  drag.angle = angle;
  drag.degrees = Math.max(0, Math.min(fullTurn, drag.degrees + delta));
  dragTo(drag.degrees);
});

dragArea.addEventListener("lostpointercapture", event => {
  if (event.pointerId === drag?.id) drag = undefined;
});
