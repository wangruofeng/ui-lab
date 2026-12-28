import { sourceEn as picksSourceEn } from "../cases/x-picks/cases.js";
import { sourceEn as sourceMgStyles15Source } from "../cases/mg-styles-15/cases.js";
import { sourceEn as sourceHyperframesSource } from "../cases/hyperframes/cases.js";
import { sourceEn as sourceHuashuMotionSource } from "../cases/huashu-motion/cases.js";
import { sourceEn as glassSourceEn } from "../cases/liquid-glass/cases.js";
import { sourceEn as mapcnSourceEn } from "../cases/mapcn/cases.js";
import { sourceEn as microkitSourceEn } from "../cases/microkit/cases.js";
import { sourceEn as threeDIconsSourceEn } from "../cases/3dicons/cases.js";
import { sourceEn as beautifulUiSourceEn } from "../cases/beautiful-ui/cases.js";
import { sourceEn as pixijsSourceEn } from "../cases/pixijs/cases.js";
import { sourceEn as lottieWebSourceEn } from "../cases/lottie-web/cases.js";
import { sourceEn as zdogSourceEn } from "../cases/zdog/cases.js";
import { sourceEn as konvaSourceEn } from "../cases/konva/cases.js";
import { sourceEn as twoJsSourceEn } from "../cases/two-js/cases.js";
import { sourceEn as matterSourceEn } from "../cases/matter-js/cases.js";
import { sourceEn as kineticsSourceEn } from "../cases/kinetics/cases.js";
import { sourceEn as animateiconsSourceEn } from "../cases/animateicons/cases.js";
import { sourceEn as benchoSourceEn } from "../cases/bencho/cases.js";
import { sourceEn as sixtyFpsSourceEn } from "../cases/60fps/cases.js";
import { iconGroups as lucideIconGroups } from "../cases/lucide/icon-catalog.js";
import { sourceEn as manimSourceEn } from "../cases/manim/cases.js";
import { sourceEn as kubaiSourceEn } from "../cases/kubai-icons/cases.js";
import { sourceEn as phosphorSourceEn } from "../cases/phosphor-icons/cases.js";
import { sourceEn as onetakeSourceEn } from "../cases/onetake/cases.js";
import { sourceEn as lemoopuscarSourceEn } from "../cases/lemo-opuscar/cases.js";
import { sourceEn as theatreSourceEn } from "../cases/theatre/cases.js";
import { sourceEn as motionCanvasSourceEn } from "../cases/motion-canvas/cases.js";
import { sourceEn as effectCraftSourceEn } from "../cases/effectcraft/cases.js";
import { sourceEn as remotionSourceEn } from "../cases/remotion/cases.js";
import { sourceEn as threeSourceEn } from "../cases/three-js/cases.js";
import { sourceEn as p5SourceEn } from "../cases/p5-js/cases.js";
import { sourceEn as quarksSourceEn } from "../cases/three-quarks/cases.js";
import { groups as gsapGroups } from "../cases/gsap/catalog.js";
import {storyGroups} from "../cases/dnd-kit/story-catalog.js";
import { caseCopyBooksEn } from "./case-copy-books-en.js";
import { caseCopyExamplesEn } from "./case-copy-examples-en.js";
import { caseCopyUiEn } from "./case-copy-ui-en.js";
import { refactoringTips } from "./refactoring-en.js";

const sources = {
  "mapcn": mapcnSourceEn,
  "microkit": microkitSourceEn,
  "3dicons": threeDIconsSourceEn,
  "beautiful-ui": beautifulUiSourceEn,
  "pixijs": pixijsSourceEn,
  "lottie-web": lottieWebSourceEn,
  "zdog": zdogSourceEn,
  "konva": konvaSourceEn,
  "two-js": twoJsSourceEn,
  "matter-js": matterSourceEn,
  "kinetics": kineticsSourceEn,
  "animateicons": animateiconsSourceEn,
  "x-picks": picksSourceEn,
  "bencho": benchoSourceEn,
  "liquid-glass": glassSourceEn,
  "60fps": sixtyFpsSourceEn,
  "kubai-icons": kubaiSourceEn,
  manim: manimSourceEn,
  "mg-styles-15": sourceMgStyles15Source,
  "hyperframes": sourceHyperframesSource,
  "huashu-motion": sourceHuashuMotionSource,
  "phosphor-icons": phosphorSourceEn,
  "onetake": onetakeSourceEn,
  "lemo-opuscar": lemoopuscarSourceEn,
  "theatre": theatreSourceEn,
  "motion-canvas": motionCanvasSourceEn,
  "effectcraft": effectCraftSourceEn,
  "remotion": remotionSourceEn,
  "three-js": threeSourceEn,
  "p5-js": p5SourceEn,
  "three-quarks": quarksSourceEn,
  "libraries-dev": ["Libraries.dev", "Interactive motion components for glowing borders, voice-reactive rings, wave transitions, and more.", ["Border Beam", "Thinking Orbs", "Voice Ring", "Distortion Waves", "Metal", "Gooey", "Image"]],
  "react-bits-pro": ["React Bits Pro", "Explore text morphing, curved navigation, instrument dials, waveform seeking, pen replay, glass effects, and tactile interactions.", ["Text effects", "Backgrounds · Glass & Chrome", "Interface components", "Image interactions", "3D & Tactile"]],
  motion: ["Motion", "Drag shapes, switch tabs and scroll cards to see how gestures, layout and scroll position drive animation.", ["Drag and pointer feedback", "Layout, entrances and exits", "Scroll progress"]],
  animejs: ["Anime.js", "Open planet descriptions, take over a carousel, scroll through a deck and follow the timing of text, charts and grid animations.", ["Spring easing", "Layout changes", "Pointer and drag", "Timeline controls", "Scroll choreography", "Animation timing"]],
  gsap: ["GSAP", "Filter cards, expand gallery photos and swipe between sections to explore layout transitions and pointer feedback.", gsapGroups.map(([, , name]) => name)],
  "dnd-kit": ["dnd kit", "Explore pointer and keyboard dragging in lists, tables, trees and across iframes.", [storyGroups[0].english, "Drop targets", ...storyGroups.slice(1).map(group => group.english)]],
  "magic-ui": ["Magic UI", "Explore button feedback, animated lettering and grid backgrounds in official demos.", ["Button feedback", "Text animation", "Background patterns"]],
  recharts: ["Recharts", "Select a range, link charts and drill into a treemap to explore the underlying values.", ["Range selection and synchronization", "Comparing multiple measures", "Proportions and hierarchies", "Reading values and adapting layouts"]],
  "embla-carousel": ["Embla Carousel", "Explore every official predefined carousel, from basic navigation to plugins, tweens and time pickers.", ["Basic Examples", "Plugin Examples", "Tween Examples", "Miscellaneous Examples"]],
  lucide: ["Lucide", "Browse 160 common icons by use, adjust their size and stroke, and explore pixel alignment, composition and ratings.", ["Outline icon design", "Paths and pixel grids", "Composition and ratings", "Using and exporting icons", ...lucideIconGroups.map(group => group.titleEn)]],
  "radix-primitives": ["Radix Primitives", "Explore keyboard navigation, overlays and form states in official Radix examples.", ["Keyboard navigation", "Overlays and feedback", "Form states", "Browsing content"]],
  "utopia": ["Utopia", "Explore fluid type, spacing, grids and CSS lengths at different viewport widths.", ["Fluid typography"]],
  "cubic-bezier": ["cubic-bezier.com", "Edit a timing curve and compare it with a preset over the same duration.", ["Motion timing"]],
  "aceternity-ui": ["Aceternity UI", "Compare and magnify images, explore directional hover, and watch currency digits roll.", ["Image interaction", "Inline text interaction", "Brand showcases", "Calls to action", "Team showcases"]],
  "refactoring-ui": ["Refactoring UI", "Practice visual hierarchy, typography, color, and interface details by chapter.", [
    "Starting from Scratch", "Hierarchy Is Everything", "Layout and Spacing", "Designing Text", "Working with Color", "Creating Depth", "Working with Images", "Finishing Touches", "Leveling Up",
  ]],
  "non-designers-design-book": ["The Non-Designer's Design Book", "Practice proximity, alignment, repetition, and contrast with editable examples in color, print, and typography.", [
    "The Four Principles", "Color Exercises", "Print and Branding", "Typography and Layout",
  ], "4th edition · Page references use the Chinese edition (ISBN 978-7-115-40440-4)"],
  "design-for-hackers": ["Design for Hackers", "Practice typography, composition, hierarchy, and color with a product goal in mind.", [
    "Design Purpose and Medium", "Type and Typography", "Proportion and Composition", "Visual Hierarchy", "Color Science and Data", "Color in Context",
  ], "Design for Hackers: Reverse Engineering Beauty"],
  "ui-skills": ["UI Skills Playbook", "Interactive examples of layout, typography, color, accessibility, and motion.", [
    "Layout and Containers", "Typography and Copy", "Color, Icons, and Depth", "Accessibility and Feedback", "Motion and State Changes",
  ]],
  "kill-ai-slop": ["Kill AI Slop", "Compare examples to spot formulaic color, typography, copy, layout, and motion.", [
    "Color", "Typography", "Copy", "Components", "Motion", "Layout", "Emerging Visual Patterns",
  ]],
  "loading-dev": ["loading.dev", "Explore adjustable loading indicators, from spinning arcs and staggered dots to grid trails and pixel motion.", [
    "Rings and Rotation", "Dots and Staggering", "Scanning and Pulsing", "Grids and Waves", "Morphing and Paths", "Grid Trails", "Pixel Motion",
  ]],
  "transitions-dev": ["Transitions.dev", "See how motion communicates state changes in forms, cards, and notifications.", [
    "Form Feedback", "Content States", "Action Feedback", "Text and Numbers", "Disclosure and Navigation", "Pointer and Spatial Effects", "Feedback and Loading",
  ]],
  "shadcn-ui": ["shadcn/ui", "Explore official examples of tables, date ranges, command menus, chat scrolling, and resizable panels.", [
    "Content Tools", "Data and Filtering", "Input and Selection", "Commands and Workflows", "Space and Layout",
  ]],
  "motion-primitives": ["Motion Primitives", "Compare motion for overlays, transitions, text, scrolling, and pointer feedback.", [
    "Disclosure and Overlays", "Transitions and Sequencing", "Numbers and Text", "Scrolling and Media", "Pointer and Visual Feedback",
  ]],
  "break-ui": ["Break UI", "Stress-test profiles, lists, dates, progress indicators, long content, and failed requests.", [
    "Stress Testing", "Profiles", "Counts and Lists", "Dates and Progress", "Files and Tags", "Request Feedback",
  ]],
  "make-interfaces-feel-better": ["Details that make interfaces feel better", "Compare text wrapping, button padding, nested radii, entrance motion, status icons, and shadows.", [
    "Typography and Alignment", "Motion and Depth",
  ]],
  "stageshow": ["Stageshow", "Explore product composition, linked charts, collaboration, and gesture feedback through official demos.", [
    "Composition and Storytelling", "Data and Collaboration", "States and Feedback", "Gestures and Direct Manipulation",
  ]],
};

const sourceArtwork = {
  "non-designers-design-book": {
    kind: "cover",
    src: "./assets/source-art/non-designers-design-book-en.webp",
    width: 648,
    height: 929,
  },
};

const caseCopy = { ...caseCopyBooksEn, ...caseCopyExamplesEn, ...caseCopyUiEn };

const refactoringTitles = {
  feature: "Start with a Feature",
  detail: "Leave the Details for Later",
  scope: "Design Only What You Need",
  voice: "Choose a Personality",
  tokens: "Limit Your Choices",
  priority: "Give Elements Different Priorities",
  weight: "Size Is Only One Factor",
  oncolor: "Choose Secondary Text Colors for Colored Backgrounds",
  quiet: "Emphasize by De-emphasizing",
  labels: "Use Labels Only Where Needed",
  semantic: "Separate Visual Hierarchy from Document Hierarchy",
  balance: "Balance Weight and Contrast",
  actions: "Give Actions a Hierarchy",
  air: "Start with More White Space",
  spacing: "Establish a Spacing System",
  measure: "Use Only the Space You Need",
  grid: "Use Grids Where They Help",
  relative: "Choose Sizes for Each Context",
  group: "Use Spacing to Show Relationships",
  scale: "Establish a Type Scale",
  font: "Choose Readable Fonts",
  line: "Keep Line Length Readable",
  baseline: "Align to the Baseline",
  leading: "Set Line Height for the Context",
  link: "Style Links for Their Context",
  align: "Align Text for Easy Reading",
  tracking: "Fine-Tune Letter Spacing",
  hsl: "Work with HSL",
  roles: "Define Color Roles",
  ramp: "Define Your Shades Up Front",
  saturation: "Adjust Saturation for Light and Dark Shades",
  tint: "Give Neutrals a Subtle Tint",
  contrast: "Check Color Contrast",
  colorcue: "Pair Color with Other Cues",
  light: "Choose a Consistent Light Source",
  height: "Use Shadows to Show Elevation",
  layershadow: "Layer Your Shadows",
  flat: "Show Depth in Flat Designs",
  overlap: "Overlap Elements for Depth",
  photo: "Choose Good Photos",
  scrim: "Protect Text Contrast over Images",
  asset: "Use Assets at the Right Size",
  upload: "Handle User-Uploaded Images",
  native: "Style Native Controls",
  borderaccent: "Add Accent Borders",
  ornament: "Decorate the Background",
  empty: "Design Empty States",
  borders: "Use Fewer Borders",
  rethink: "Try a Different Layout",
  practice: "Practice with Focused Comparisons",
};

const sourceTypes = { "书籍": "Book", "参考项目": "Reference project", "参考网站": "Reference website" };
const acronyms = { ai: "AI", rgb: "RGB", svg: "SVG", otp: "OTP", aqua: "Aqua", "3d": "3D" };

function titleFromId(id) {
  return id.split("-").map((word) => acronyms[word] ?? word).join(" ")
    .replace(/^./, (first) => first.toUpperCase());
}

const principles = { "对齐": "Alignment", "对比": "Contrast", "亲密性": "Proximity", "重复": "Repetition" };

function caseTitle(collectionId, item) {
  if (collectionId === "refactoring-ui" && refactoringTitles[item.id]) return refactoringTitles[item.id];
  const sourceName = item.title.split(" · ", 1)[0];
  return /\p{Script=Han}/u.test(sourceName) ? titleFromId(item.id) : sourceName;
}

export function localizeCollection(collection) {
  const source = sources[collection.id];
  if (!source) return collection;
  const [title, description, chapters, edition] = source;
  return {
    ...collection,
    title,
    description,
    edition,
    artwork: sourceArtwork[collection.id] ?? collection.artwork,
    type: sourceTypes[collection.type] ?? collection.type,
    author: collection.author.replaceAll("、", ", "),
    categories: collection.categories.map((category, index) => ({
      ...category,
      title: chapters[index] ?? category.title,
      items: category.items.map((item) => ({
        ...item,
        title: caseTitle(collection.id, item),
        principle: principles[item.principle] ?? item.principle,
        ...(collection.id === "refactoring-ui" ? { tip: refactoringTips[item.id] ?? item.tip } : {}),
        ...caseCopy[collection.id]?.[item.id],
      })),
    })),
  };
}
