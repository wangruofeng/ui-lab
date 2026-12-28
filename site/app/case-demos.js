import { createSelectControl } from "./select-control.js";
import { connectCompactConfig, connectFrameConfig } from "./demo-config.js";
import { scenarios as liquidGlassScenarios } from "../cases/liquid-glass/scenarios.js";
import { english, t } from "./locale.js";
import {dndStoryDemo} from "../cases/dnd-kit/story-demo.js";
import { connectLoadingDemo, renderLoadingDemo } from "../cases/loading-dev/loading-demo.js";
import { connectTransitionsDemo, renderTransitionsDemo } from "../cases/transitions-dev/transitions-demo.js";
import { connectShadcnDemo, renderShadcnDemo } from "../cases/shadcn-ui/shadcn-demo.js";
import { connectBreakUiDemo, renderBreakUiDemo } from "../cases/break-ui/break-ui-demo.js";
import { connectInterfaceDetails, renderInterfaceDetails } from "../cases/interface-details/interface-details-demo.js";
import { connectStageshowDemo, renderStageshowDemo } from "../cases/stageshow/stageshow-demo.js";
import { phosphorDemo } from "../cases/phosphor-icons/demo.js";
import { lucideDemo } from "../cases/lucide/demo.js";
import { animeDemo } from "../cases/animejs/demo.js";
import { memberPopoverDemo } from "../cases/ui-skills/member-popover.js";
import { gsapDemo } from "../cases/gsap/demo.js";

function connectSampleToolbar(frame, body, toolbar) {
  const controls = body.querySelector("#sample-controls");
  const scenario = liquidGlassScenarios.find(item => frame.dataset.case === "liquid-glass/" + item.id);
  if (!controls || !toolbar || !scenario) return;

  function mount() {
    if (controls.querySelector("select")) {
      connectCompactConfig(controls, "select", toolbar, { maxOptions: Infinity });
    } else {
      const radios = [...controls.querySelectorAll('input[type="radio"]')];
      if (radios.length !== scenario.samples.length) return false;
      const { control } = createSelectControl({
        label: t("示例", "Example"),
        options: radios.map(radio => new Option(radio.labels[0].textContent.trim(), radio.value, false, radio.checked)),
        onChange: value => radios.find(radio => radio.value === value).click(),
      });
      toolbar.append(control);
    }
    controls.hidden = true;
    controls.style.display = "none";
    return true;
  }
  if (mount()) return;
  const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
  observer.observe(controls, { childList: true, subtree: true });
  frame.contentWindow.addEventListener("pagehide", () => observer.disconnect(), { once: true });
}

export const interactiveDemos = {
  motion: {
    render(variant, item) {
      return `<iframe class="sc-official-frame" height="440" title="Motion · ${item.title}" src="./demos/motion/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  "anchor-popovers-to-triggers": memberPopoverDemo,
  animejs: animeDemo,
  gsap: gsapDemo,
  lucide: lucideDemo,
  "phosphor-icons": phosphorDemo,
  "kubai-icons": {
    render(name, item) {
      return `<iframe class="embedded-case-frame kubai-preview-frame" title="${item.title} · Kubai Icons" src="./cases/kubai-icons/preview.html?icon=${name}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  recharts: {
    render(variant) {
      const height = { BubbleChart: 490, PopulationPyramid: 640, SynchronizedLineChart: 540, SunburstChartThemeColors: 480, XAxisAutoHeightExample: 600 }[variant] ?? 440;
      return `<iframe class="sc-official-frame" height="${height}" title="Recharts · ${variant}" src="./demos/recharts/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  "embedded-case": {
    render(source) {
      let sandbox = "allow-scripts allow-same-origin";
      if (["two-js/download-scene-as-svg", "three-js/surface-sculpt", "bencho/audio-trim", "x-picks/snapshot"].includes(source)) sandbox += " allow-downloads";
      if (["liquid-glass/input", "liquid-glass/dialog", "microkit/shake-error-field", "beautiful-ui/selection-actions"].includes(source)) sandbox += " allow-forms";
      if (source.startsWith("3dicons/") || source === "liquid-glass/button") sandbox += " allow-popups allow-popups-to-escape-sandbox";
      const lang = english ? "en" : "zh-CN";
      if (source.startsWith("konva/")) sandbox += " allow-downloads";
      if (source === "pixijs/two-misc_screen-shot") sandbox += " allow-downloads";
      if (source === "pixijs/three-cameras_first-person") sandbox += " allow-pointer-lock";
      if (["fabric-js/kitchensink", "fabric-js/node-export", "fabric-js/devpost-http-tabweb-pl"].includes(source)) sandbox += " allow-downloads";
      const preview = source.startsWith("fabric-js/")
        ? `./cases/fabric-js/demo.html?case=${encodeURIComponent(source.split("/")[1])}&amp;lang=${lang}`
        : source.startsWith("pixijs/")
        ? `./cases/pixijs/demo.html?scene=${encodeURIComponent(source.split("/")[1])}&amp;lang=${lang}`
        : source.startsWith("motion-canvas/projects/")
        ? `./cases/motion-canvas/demo.html?case=${encodeURIComponent(source.split("/")[2])}&amp;lang=${lang}`
        : source.startsWith("lottie-web/")
        ? `./cases/lottie-web/demo.html?case=${encodeURIComponent(source.split("/")[1])}&amp;lang=${lang}`
        : source.startsWith("konva/")
        ? `./cases/konva/demo.html?case=${encodeURIComponent(source.split("/")[1])}&amp;lang=${lang}`
        : source.startsWith("matter-js/gallery/")
        ? `./cases/matter-js/gallery.html?case=${encodeURIComponent(source.split("/")[2])}&amp;lang=${lang}`
        : source.startsWith("matter-js/")
        ? `./cases/matter-js/demo.html?case=${encodeURIComponent(source.split("/")[1])}&amp;lang=${lang}`
        : source.startsWith("hyperframes/catalog/")
        ? `./cases/hyperframes/catalog/demo.html?case=${encodeURIComponent(source.split("/").at(-1))}&amp;lang=${lang}`
        : `./cases/${source}/demo.html${english ? "?lang=en" : ""}`;
      return `<iframe class="embedded-case-frame" aria-busy="true" data-case="${source}" title="${t("交互演示", "Interactive demo")}" data-src="${preview}" sandbox="${sandbox}"${source === "mapcn/store-locator" ? " allowfullscreen" : ""}${["mapcn/popup-click", "microkit/copy-confirm-button", "beautiful-ui/code-block", "beam/playground", "orbs/playground", "voice-ring", "waves"].includes(source) ? ' allow="clipboard-write"' : ""}></iframe>`;
    },
    connect(section) {
      const frame = section.querySelector("iframe");
      frame.addEventListener("load", () => {
        frame.removeAttribute("aria-busy");
        const body = frame.contentDocument?.body;
        if (!body) return;
        body.classList.add("embedded-case-body");
        const toolbar = section.closest(".case-workspace")?.querySelector(".demo-actions");
        connectFrameConfig(frame, toolbar);
        connectSampleToolbar(frame, body, toolbar);
        const observer = new ResizeObserver(() => {
          const height = Math.ceil(body.getBoundingClientRect().height);
          if (height > 0) frame.height = String(height);
        });
        observer.observe(body);
        frame.contentWindow.addEventListener("pagehide", () => observer.disconnect(), { once: true });
      }, { once: !frame.dataset.case.startsWith("hyperframes/catalog/") });
      // Several PixiJS examples use fixed coordinates across an 800 × 600 stage.
      // Scale the frame as a whole so pointer coordinates and DOM overlays stay aligned.
      if (frame.dataset.case.startsWith("pixijs/two-")) {
        const viewport = frame.parentElement;
        const resize = new ResizeObserver(([{contentRect: {width, height}}]) => {
          if (width && height) frame.style.transform = `translate(-50%, -50%) scale(${Math.min(width / 800, height / 600)})`;
        });
        resize.observe(viewport);
        frame.addEventListener("load", () => {
          frame.contentWindow.addEventListener("pagehide", () => resize.disconnect(), {once:true});
        }, {once:true});
      }
      frame.src = frame.dataset.src;
    },
  },
  "dnd-kit-story": dndStoryDemo,
  "dnd-kit": {
    render(variant) {
      return `<iframe class="sc-official-frame" height="420" title="dnd kit · ${variant}" src="./demos/dnd-kit/?case=${variant}&amp;lang=${english ? "en" : "zh-CN"}" sandbox="allow-scripts allow-same-origin"></iframe>`;
    },
  },
  radix: {
    render(variant) {
      return `<iframe class="sc-official-frame" height="420" title="Radix Primitives · ${variant}" src="./demos/radix-primitives/${variant}.html" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>`;
    },
  },
  stageshow: { render: renderStageshowDemo, connect: connectStageshowDemo },
  "interface-details": { render: renderInterfaceDetails, connect: connectInterfaceDetails },
  "break-ui": { render: renderBreakUiDemo, connect: connectBreakUiDemo },
  loading: { render: renderLoadingDemo, connect: connectLoadingDemo },
  transitions: { render: renderTransitionsDemo, connect: connectTransitionsDemo },
  shadcn: { render: renderShadcnDemo, connect: connectShadcnDemo },
};
