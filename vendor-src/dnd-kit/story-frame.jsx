import {createRoot} from "react-dom/client";
import "@dnd-kit/stories-shared/register";
import {stories} from "./story-entries.js";
import "./story-frame.css";

const params = new URLSearchParams(location.search);
const storyId = params.get("story");
const [meta, story] = stories.get(storyId);
const Example = story.render ?? meta.component;
const root = document.getElementById("root");
root.dataset.story = storyId;
document.documentElement.lang = params.get("lang") === "en" ? "en" : "zh-CN";
// The embedded official demos retain their English labels.
root.lang = "en";
createRoot(root).render(<Example {...meta.args} {...story.args} />);
