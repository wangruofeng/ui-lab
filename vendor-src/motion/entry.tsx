import { MotionConfig } from "motion/react";
import { createRoot } from "react-dom/client";
import { english } from "./locale";
import DragConstraints from "./examples/drag-constraints";
import DragLockDirection from "./examples/drag-lock-direction";
import UseTransform from "./examples/use-transform";
import FollowPointer from "./examples/follow-pointer-with-spring";
import WildcardKeyframes from "./examples/keyframes-wildcards";
import LayoutAnimation from "./examples/layout-animation";
import SharedLayoutAnimation from "./examples/shared-layout-animation";
import PresenceModes from "./examples/animate-presence-modes";
import ScrollContainer from "./examples/scroll-container";
import TrackElement from "./examples/scroll-track-element-in-viewport";

const examples = new Map([
  ["drag-constraints", DragConstraints],
  ["drag-lock-direction", DragLockDirection],
  ["use-transform", UseTransform],
  ["follow-pointer-with-spring", FollowPointer],
  ["keyframes-wildcards", WildcardKeyframes],
  ["layout-animation", LayoutAnimation],
  ["shared-layout-animation", SharedLayoutAnimation],
  ["animate-presence-modes", PresenceModes],
  ["scroll-container", ScrollContainer],
  ["scroll-track-element-in-viewport", TrackElement],
]);

const id = new URLSearchParams(location.search).get("case");
const Example = examples.get(id);
const stage = document.getElementById("stage");
document.documentElement.lang = english ? "en" : "zh-CN";
if (Example) {
  stage.dataset.example = id;
  createRoot(stage).render(<MotionConfig reducedMotion="user"><Example /></MotionConfig>);
} else {
  stage.textContent = english ? "Example not found" : "未找到演示";
}
