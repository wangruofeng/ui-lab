import draggable from "./upstream/DraggableApp.ts";
import handle from "./upstream/DragHandleApp.ts";
import droppable from "./upstream/DroppableApp.ts";
import multiple from "./upstream/MultipleDroppableApp.ts";
import vertical from "./upstream/SortableApp.ts";
import horizontal from "./upstream/HorizontalSortableApp.ts";
import grid from "./upstream/GridSortableApp.ts";
import "./upstream/styles.css";
import "./frame.css";

const examples = new Map([
  ["free-drag", draggable], ["drag-handle", handle],
  ["drop-zone", droppable], ["multiple-targets", multiple],
  ["vertical-list", vertical], ["horizontal-list", horizontal], ["sortable-grid", grid],
]);
const params = new URLSearchParams(location.search);
const id = params.get("case");
const english = params.get("lang") === "en";
const render = examples.get(id);
if (render) {
  document.documentElement.lang = english ? "en" : "zh-CN";
  const stage = document.querySelector("main");
  stage.dataset.example = id;
  const example = render();
  stage.append(example);
  const button = example.querySelector(".btn");
  if (button && !english) button.firstChild.textContent = "拖动我";
  example.querySelector(".handle")?.setAttribute("aria-label", english ? "Drag handle" : "拖动手柄");
}
