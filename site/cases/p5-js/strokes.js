import { arrowPoint, canvasPoint, labelCanvas } from "./canvas-input.js";

// Canvas coordinates stay in the upstream sketch's coordinate system at any display size.
export function bindStrokes(canvas, start, move) {
  let activePointer = null;
  let keyPosition = { x: canvas.width / 2, y: canvas.height / 2 };
  let keyboardStroke = false;

  canvas.addEventListener("pointerdown", event => {
    if (activePointer !== null || event.button !== 0) return;
    activePointer = event.pointerId;
    keyboardStroke = false;
    canvas.setPointerCapture(event.pointerId);
    keyPosition = canvasPoint(canvas, event);
    start(keyPosition);
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== activePointer) return;
    keyPosition = canvasPoint(canvas, event);
    move(keyPosition);
  });
  canvas.addEventListener("lostpointercapture", () => { activePointer = null; });

  // Space lifts or lowers the pen. Arrow keys can draw without a pointing device.
  canvas.addEventListener("keydown", event => {
    if (event.code === "Space") {
      event.preventDefault();
      if (event.repeat) return;
      keyboardStroke = !keyboardStroke;
      if (keyboardStroke) start(keyPosition);
      return;
    }
    const next = arrowPoint(canvas, keyPosition, event);
    if (!next) return;
    keyPosition = next;
    if (keyboardStroke) move(keyPosition);
  });
  canvas.addEventListener("blur", () => { keyboardStroke = false; });
}

export function localizeCanvas(canvas, chinese, english) {
  labelCanvas(canvas,
    chinese + "。拖动绘制，或按空格落笔、抬笔，用方向键移动。",
    english + " Drag to draw, or use Space to lower or lift the pen and arrow keys to move.");
}
