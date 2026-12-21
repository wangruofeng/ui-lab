// Reuse the locked React, esbuild and Tailwind versions of the shadcn demos.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { writeBundleNotices } from "./bundle-notices.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const deps = join(root, "vendor-src/shadcn-official-src");
const require = createRequire(join(deps, "package.json"));
const { build } = require("esbuild");
const { compile, optimize } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");
const output = join(root, "site/demos/component-examples");
const upstream = join(root, "vendor-src");
const entries = {
  "complete-spinner-button": ["microkit/complete-spinner-button/component.tsx", "CompleteSpinnerButton"],
  "copy-confirm-button": ["microkit/copy-confirm-button/component.tsx", "CopyConfirmButton"],
  "count-up-number": ["microkit/count-up-number/component.tsx", "CountUpStat"],
  "cursor-edge-glow-button": ["microkit/cursor-edge-glow-button/component.tsx", "CursorEdgeGlowButton"],
  "cursor-follow-share-button": ["microkit/cursor-follow-share-button/component.tsx", "CursorFollowShareButton"],
  "subscribe-shine-button": ["microkit/subscribe-shine-button/component.tsx", "SubscribeShineButton"],
  "magnetic-fill-button": ["microkit/magnetic-fill-button/component.tsx", "MagneticFillButton"],
  "staggered-letter-text-swap": ["microkit/staggered-letter-text-swap/component.tsx", "StaggeredLetterTextSwap"],
  "contact-details-reveal": ["microkit/contact-details-reveal/component.tsx", "ContactDetailsReveal"],
  "expanding-newsletter-button": ["microkit/expanding-newsletter-button/component.tsx", "ExpandingNewsletterButton"],
  "sliding-send-button": ["microkit/sliding-send-button/component.tsx", "SlidingSendButton"],
  "preview-browser-button": ["microkit/preview-browser-button/component.tsx", "PreviewInBrowserButton"],
  "glide-pill-tabs": ["microkit/glide-pill-tabs/component.tsx", "GlidePillTabs"],
  "spotlight-indicator": ["microkit/spotlight-indicator/component.tsx", "SpotlightIndicator"],
  "sliding-underline-tabs": ["microkit/sliding-underline-tabs/component.tsx", "SlidingUnderlineTabs"],
  "preview-hover-toolbar": ["microkit/preview-hover-toolbar/component.tsx", "PreviewHoverToolbar"],
  "theme-switch-trio": ["microkit/theme-switch-trio/component.tsx", "ThemeSwitchTrio"],
  "approval-expired": ["beautiful-ui/ApprovalExpired.tsx", "default"],
  "agent-ask": ["beautiful-ui/AgentAsk.tsx", "default"],
  "task-rows-plan": ["beautiful-ui/TaskRowsPlan.tsx", "default"],
  "automation-sentence": ["beautiful-ui/AutomationSentence.tsx", "default"],
  "agent-avatar": ["beautiful-ui/AgentAvatar.tsx", "default"],
  "accessibility": ["animateicons/accessibility-icon.tsx", "AccessibilityIcon"],
  "activity": ["animateicons/activity-icon.tsx", "ActivityIcon"],
  "alarm-clock": ["animateicons/alarm-clock-icon.tsx", "AlarmClockIcon"],
  "anchor": ["animateicons/anchor-icon.tsx", "AnchorIcon"],
  "angry": ["animateicons/angry-icon.tsx", "AngryIcon"],
  "archive": ["animateicons/archive-icon.tsx", "ArchiveIcon"],
  "atom": ["animateicons/atom-icon.tsx", "AtomIcon"],
  "audio-lines": ["animateicons/audio-lines-icon.tsx", "AudioLinesIcon"],
  "audio-waveform": ["animateicons/audio-waveform-icon.tsx", "AudioWaveformIcon"],
  "badge-check": ["animateicons/badge-check-icon.tsx", "BadgeCheckIcon"],
  "barcode": ["animateicons/barcode-icon.tsx", "BarcodeIcon"],
  "bike": ["animateicons/bike-icon.tsx", "BikeIcon"],
  "blend": ["animateicons/blend-icon.tsx", "BlendIcon"],
  "bluetooth": ["animateicons/bluetooth-icon.tsx", "BluetoothIcon"],
  "book-open": ["animateicons/book-open-icon.tsx", "BookOpenIcon"],
  "bot": ["animateicons/bot-icon.tsx", "BotIcon"],
  "box": ["animateicons/box-icon.tsx", "BoxIcon"],
  "brain": ["animateicons/brain-icon.tsx", "BrainIcon"],
  "bug": ["animateicons/bug-icon.tsx", "BugIcon"],
  "calculator": ["animateicons/calculator-icon.tsx", "CalculatorIcon"],
  "calendar-days": ["animateicons/calendar-days-icon.tsx", "CalendarDaysIcon"],
  "chart-pie": ["animateicons/chart-pie-icon.tsx", "ChartPieIcon"],
  "check-check": ["animateicons/check-check-icon.tsx", "CheckCheckIcon"],
  "cloud-rain": ["animateicons/cloud-rain-icon.tsx", "CloudRainIcon"],
  "compass": ["animateicons/compass-icon.tsx", "CompassIcon"],
  "copy": ["animateicons/copy-icon.tsx", "CopyIcon"],
  "cpu": ["animateicons/cpu-icon.tsx", "CpuIcon"],
  "database": ["animateicons/database-icon.tsx", "DatabaseIcon"],
  "eye": ["animateicons/eye-icon.tsx", "EyeIcon"],
  "gift": ["animateicons/gift-icon.tsx", "GiftIcon"],
  "globe": ["animateicons/globe-icon.tsx", "GlobeIcon"],
  "headphones": ["animateicons/headphones-icon.tsx", "HeadphonesIcon"],
  "key": ["animateicons/key-icon.tsx", "KeyIcon"],
  "lock": ["animateicons/lock-icon.tsx", "LockIcon"],
  "mail": ["animateicons/mail-icon.tsx", "MailIcon"],
  "map-pin": ["animateicons/map-pin-icon.tsx", "MapPinIcon"],
  "message-circle": ["animateicons/message-circle-icon.tsx", "MessageCircleIcon"],
  "mic": ["animateicons/mic-icon.tsx", "MicIcon"],
  "moon": ["animateicons/moon-icon.tsx", "MoonIcon"],
  "music": ["animateicons/music-icon.tsx", "MusicIcon"],
  "navigation": ["animateicons/navigation-icon.tsx", "NavigationIcon"],
  "pencil": ["animateicons/pencil-icon.tsx", "PencilIcon"],
  "play": ["animateicons/play-icon.tsx", "PlayIcon"],
  "power": ["animateicons/power-icon.tsx", "PowerIcon"],
  "printer": ["animateicons/printer-icon.tsx", "PrinterIcon"],
  "radar": ["animateicons/radar-icon.tsx", "RadarIcon"],
  "rocket": ["animateicons/rocket-icon.tsx", "RocketIcon"],
  "search-icon": ["animateicons/search-icon.tsx", "SearchIcon"],
  "settings": ["animateicons/settings-icon.tsx", "SettingsIcon"],
  "shield-check": ["animateicons/shield-check-icon.tsx", "ShieldCheckIcon"],
  "shopping-cart": ["animateicons/shopping-cart-icon.tsx", "ShoppingCartIcon"],
  "sparkles": ["animateicons/sparkles-icon.tsx", "SparklesIcon"],
  "star": ["animateicons/star-icon.tsx", "StarIcon"],
  "sun": ["animateicons/sun-icon.tsx", "SunIcon"],
  "trash-2": ["animateicons/trash-2-icon.tsx", "Trash2Icon"],
  "triangle-alert": ["animateicons/triangle-alert-icon.tsx", "TriangleAlertIcon"],
  "umbrella": ["animateicons/umbrella-icon.tsx", "UmbrellaIcon"],
  "wifi": ["animateicons/wifi-icon.tsx", "WifiIcon"],
  "zap": ["animateicons/zap-icon.tsx", "ZapIcon"],
  "flowchart": ["beautiful-ui/Flowchart.tsx", "default"],
  "recommendation-card": ["beautiful-ui/RecommendationCard.tsx", "default"],
  "streaming-text": ["beautiful-ui/StreamingText.tsx", "default"],
  "thinking-state": ["beautiful-ui/ThinkingState.tsx", "default"],
  "chat-composer": ["beautiful-ui/ChatComposer.tsx", "default"],
  "selection-actions": ["beautiful-ui/SelectionActions.tsx", "default"],
  "stacking-toasts": ["microkit/stacking-toasts/component.tsx", "StackingToasts"],
  "drag-reorder-list": ["microkit/drag-reorder-list/component.tsx", "DragReorderList"],
  "verification-code-field": ["microkit/verification-code-field/component.tsx", "VerificationCodeField"],
  "password-strength-field": ["microkit/password-strength-field/component.tsx", "PasswordStrengthField"],
  "shake-error-field": ["microkit/shake-error-field/component.tsx", "ShakeErrorField"],
  "upload-dropzone": ["microkit/upload-dropzone/component.tsx", "UploadDropzone"],
  "autosave-status": ["microkit/autosave-status/component.tsx", "AutosaveStatus"],
  "action-node": ["bencho/action-node/ActionNode.tsx", "ActionNode"],
  "ascii-wake": ["bencho/ascii-wake/AsciiWake.tsx", "AsciiWake"],
  "aspect": ["bencho/aspect/Aspect.tsx", "Aspect"],
  "context-meter": ["bencho/context-meter/ContextMeter.tsx", "ContextMeter"],
  "dock": ["bencho/dock/GlassDock.tsx", "GlassDock"],
  "emoji-reactions": ["bencho/emoji-reactions/Reactions.tsx", "Reactions"],
  "eye-tracker": ["bencho/eye-tracker/Watcher.tsx", "Watcher"],
  "heat-word": ["bencho/heat-word/HeatWord.tsx", "HeatWord"],
  "label-input": ["bencho/label-input/LabelInput.tsx", "LabelInput"],
  "like": ["bencho/like/Like.tsx", "Like"],
  "liq-toggle": ["bencho/liq-toggle/Toggle.tsx", "Toggle"],
  "magnet-select": ["bencho/magnet-select/MagneticSelect.tsx", "MagneticSelect"],
  "palette": ["bencho/palette/Palette.tsx", "Palette"],
  "particles": ["bencho/particles/Particles.tsx", "Particles"],
  "picker": ["bencho/picker/Picker.tsx", "Picker"],
  "pull": ["bencho/pull/Balance.tsx", "Balance"],
  "step-player": ["bencho/step-player/StepPlayer.tsx", "StepPlayer"],
  "toast-stack": ["bencho/toast-stack/ToastStack.tsx", "ToastStack"],
  "todo-tower": ["bencho/todo-tower/Tower.tsx", "Tower"],
  "circle-fill": ["microkit/CircleFillStudy.tsx", "CircleFillStudy"],
  "edge-light": ["microkit/EdgeLightStudy.tsx", "EdgeLightStudy"],
  "text-roll": ["microkit/TextRollStudy.tsx", "TextRollStudy"],
  "arrow-passage": ["microkit/ArrowPassageStudy.tsx", "ArrowPassageStudy"],
  "contact-expand": ["microkit/ContactExpandStudy.tsx", "ContactExpandStudy"],
  "underline-wipe": ["microkit/UnderlineWipeStudy.tsx", "UnderlineWipeStudy"],
  "icon-handoff": ["microkit/IconHandoffStudy.tsx", "IconHandoffStudy"],
  "social-neighbors": ["microkit/SocialNeighborsStudy.tsx", "SocialNeighborsStudy"],
  "signature": ["bencho/signature/Signature.tsx", "Signature"],
  "liq-create": ["bencho/liq-create/Create.tsx", "Create"],
  "time-scrubber": ["bencho/time-scrubber/Scrub.tsx", "Scrub"],
  "one-time-code": ["bencho/one-time-code/Otp.tsx", "Otp"],
  "slide-confirm": ["bencho/slide-confirm/SlideConfirm.tsx", "SlideConfirm"],
  "voice-note": ["bencho/voice-note/VoiceNote.tsx", "VoiceNote"],
  "checklist": ["bencho/checklist/Checklist.tsx", "Checklist"],
  "budget-donut": ["bencho/budget-donut/BudgetDonut.tsx", "BudgetDonut"],
  "stacked-bars": ["bencho/stacked-bars/StackedBars.tsx", "StackedBars"],
  "rolling-counter": ["bencho/rolling-counter/Counter.tsx", "Counter"],
  "progress-ring-check": ["microkit/progress-ring-check/component.tsx", "ProgressRingCheckList"],
  "skeleton-reveal": ["microkit/skeleton-reveal/component.tsx", "SkeletonReveal"],
  "notification-badge-bell": ["microkit/notification-badge-bell/component.tsx", "NotificationBadgeBell"],
  "squish-toggle-switch": ["microkit/squish-toggle-switch/component.tsx", "SquishToggleSwitch"],
  "expanding-icon-tabs": ["microkit/expanding-icon-tabs/component.tsx", "ExpandingIconTabs"],
  "hover-glide-cards": ["microkit/hover-glide-cards/component.tsx", "HoverGlideCards"],
  "bounce-checkbox": ["microkit/bounce-checkbox/component.tsx", "BounceCheckboxList"],
  "rolling-number-stepper": ["microkit/rolling-number-stepper/component.tsx", "RollingNumberStepper"],
  "hold-to-delete-button": ["microkit/hold-to-delete-button/component.tsx", "HoldToDeleteButton"],
  "sliding-content-tabs": ["microkit/sliding-content-tabs/component.tsx", "SlidingContentTabs"],
  "focus-input": ["microkit/focus-input/component.tsx", "FocusField"],
  "blur-glide-menu": ["microkit/blur-glide-menu/component.tsx", "BlurGlideMenu"],
  "secure-purchase-button": ["microkit/secure-purchase-button/component.tsx", "SecurePurchaseButton"],
  "tool-chips": ["beautiful-ui/ToolChips.tsx", "default"],
  "task-rows": ["beautiful-ui/TaskRows.tsx", "default"],
  "diff-table": ["beautiful-ui/DiffTable.tsx", "default"],
  "records-table": ["beautiful-ui/RecordsTable.tsx", "default"],
  "filter-table": ["beautiful-ui/FilterTable.tsx", "default"],
  "fine-tune-card": ["beautiful-ui/FineTuneCard.tsx", "default"],
  "search": ["beautiful-ui/SearchList.tsx", "default"],
  "context-cards": ["beautiful-ui/ContextCards.tsx", "default"],
  "code-block": ["beautiful-ui/CodeBlock.tsx", "default"],
  "bell-ring": ["animateicons/bell-ring-icon.tsx", "BellRingIcon"],
  "battery-charging": ["animateicons/battery-charging-icon.tsx", "BatteryChargingIcon"],
  "camera": ["animateicons/camera-icon.tsx", "CameraIcon"],
  "hourglass": ["animateicons/hourglass-icon.tsx", "HourglassIcon"],
  "folder-open": ["animateicons/folder-open-icon.tsx", "FolderOpenIcon"],
  "scan-line": ["animateicons/scan-line-icon.tsx", "ScanLineIcon"],
  "heart-pulse": ["animateicons/heart-pulse-icon.tsx", "HeartPulseIcon"],
  "send": ["animateicons/send-icon.tsx", "SendIcon"],
  "refresh-cw": ["animateicons/refresh-cw-icon.tsx", "RefreshCwIcon"],
  "markers": ["mapcn/markers-example.tsx", "MarkersExample"],
  "draggable-marker": ["mapcn/draggable-marker-example.tsx", "DraggableMarkerExample"],
  "route": ["mapcn/route-example.tsx", "RouteExample"],
  "route-progress": ["mapcn/route-progress-example.tsx", "RouteProgressExample"],
  "arc": ["mapcn/arc-example.tsx", "ArcExample"],
  "interactive-arc": ["mapcn/interactive-arc-example.tsx", "InteractiveArcExample"],
  "map-overlay": ["mapcn/map-overlay-example.tsx", "MapOverlayExample"],
  "popup-click": ["mapcn/popup-click-example.tsx", "PopupClickExample"],
  "dot-map": ["mapcn/dot-map-example.tsx", "DotMapExample"],
  "dot-map-globe": ["mapcn/dot-map-globe-example.tsx", "DotMapGlobeExample"],
  "standalone-popup": ["mapcn/standalone-popup-example.tsx", "StandalonePopupExample"],
  "custom-layer": ["mapcn/custom-layer-example.tsx", "CustomLayerExample"],
  "fuse-undo-button": ["microkit/fuse-undo-button/component.tsx", "FuseUndoButton"],
  "scrub-number-field": ["microkit/scrub-number-field/component.tsx", "ScrubNumberField"],
  "approval-card": ["beautiful-ui/ApprovalCard.tsx", "default"],
  "buttons-tooltips": ["animateicons/buttons.tsx", "default"],
  "analytics-map": ["mapcn/blocks/analytics-map/page.tsx", "default"],
  "uptime-monitor": ["mapcn/blocks/uptime-monitor/page.tsx", "default"],
  "choropleth": ["mapcn/blocks/choropleth/page.tsx", "default"],
  "heatmap": ["mapcn/blocks/heatmap/page.tsx", "default"],
  "delivery-tracker": ["mapcn/blocks/delivery-tracker/page.tsx", "default"],
  "logistics-network": ["mapcn/blocks/logistics-network/page.tsx", "default"],
  "community-globe": ["mapcn/blocks/community-globe/page.tsx", "default"],
  "store-locator": ["mapcn/blocks/store-locator/page.tsx", "default"],
  "rich-popups": ["mapcn/popup-example.tsx", "PopupExample"],
  "route-planning": ["mapcn/osrm-route-example.tsx", "OsrmRouteExample"],
  clusters: ["mapcn/clusters.tsx", "default"],
};
const bundle = await build({
  absWorkingDir: root, outdir: output, entryPoints: Object.keys(entries),
  nodePaths: [join(deps, "node_modules")], format: "esm", splitting: true,
  bundle: true, minify: true, jsx: "automatic", metafile: true, legalComments: "eof",
  chunkNames: "shared/[name]-[hash]", define: { "process.env.NODE_ENV": '"production"' },
  plugins: [{ name: "case-entries", setup(plugin) {
    plugin.onResolve({ filter: /.*/ }, ({ path, kind }) => {
      if (kind === "entry-point") return { path, namespace: "entry" };
      if (path === "@/lib/utils") return { path, namespace: "utils" };
      if (path.startsWith("@/components/")) return { path: join(upstream, "beautiful-ui", path.split("/").pop() + ".tsx") };
    });
    plugin.onLoad({ filter: /.*/, namespace: "entry" }, ({ path }) => {
      const [file, name] = entries[path];
      const variants = {
        "approval-expired": ["Waiting", "Expired", "Timed out", "Failed", "Approved"],
        "thinking-state": ["Steps", "Reasoning", "Search", "Coding"],
        "task-rows": ["Capsules", "List"],
        "code-block": ["Code", "Diff"],
        "context-cards": ["Replay"],
      }[path];
      let imports = "";
      let preview = "<Demo />";
      if (file.startsWith("bencho/")) {
        imports = `import "./bencho/tokens.css";
                   import "./${file.replace(".tsx", ".css")}";
                   import { BlockPreview } from "./bencho/BlockPreview.tsx";`;
        preview = `<BlockPreview id="${path}" Component={Demo} />`;
      } else if (file.endsWith("-icon.tsx")) {
        imports = 'import { IconPreview } from "./animateicons/IconPreview.tsx";';
        preview = "<IconPreview Icon={Demo} />";
      } else if (variants) {
        imports = 'import { Variants } from "./beautiful-ui/Variants.tsx";';
        preview = `<Variants options={${JSON.stringify(variants)}} Component={Demo} />`;
      }
      return { loader: "jsx", resolveDir: upstream, contents:
        `import { createRoot } from "react-dom/client";
         import { ${name} as Demo } from "./${file}";
         ${imports}
         createRoot(document.getElementById("root")).render(${preview});` };
    });
    plugin.onLoad({ filter: /.*/, namespace: "utils" }, () => ({
      resolveDir: deps, contents: 'import { clsx } from "clsx"; import { twMerge } from "tailwind-merge"; export const cn = (...values) => twMerge(clsx(values));',
    }));
  } }],
});
await writeBundleNotices({
  metafile: bundle.metafile,
  cwd: root,
  extraPackages: [join(deps, "node_modules/tailwindcss"), join(deps, "node_modules/tw-animate-css")],
  fallbackFiles: { "react-remove-scroll-bar": join(deps, "upstream/licenses/react-remove-scroll-bar.txt") },
  output: join(output, "NOTICES.txt"),
});

// Remove superseded shared chunks after all component entry points have been rebuilt.
const currentOutputs = new Set(Object.keys(bundle.metafile.outputs).map(file => resolve(root, file)));
const shared = join(output, "shared");
for (const file of await readdir(shared)) {
  const chunk = join(shared, file);
  if (/^chunk-[A-Z0-9]{8}\.js$/.test(file) && !currentOutputs.has(chunk)) await unlink(chunk);
}

async function utilities(entry, css, files) {
  const compiler = await compile(css, { base: deps, onDependency() {} });
  const candidates = await Promise.all(files.map(async path => ({ extension: "tsx", content: await readFile(resolve(upstream, path), "utf8") })));
  const classes = new Scanner({ sources: [] }).scanFiles(candidates);
  await writeFile(join(output, entry + ".css"), optimize(compiler.build(classes), { minify: true }).code);
}
const foundation = await readFile(join(upstream, "beautiful-ui/foundation.css"), "utf8");
const shadows = await readFile(join(upstream, "beautiful-ui/shadows.css"), "utf8");
await utilities("approval-card", foundation.replace('@import "shadow-plugin/unprefixed";', shadows), ["beautiful-ui/ApprovalCard.tsx", "beautiful-ui/Button.tsx", "beautiful-ui/GlideMenu.tsx"]);
await utilities("clusters", '@import "tailwindcss"; @theme { --color-background:white; --color-popover:white; --color-popover-foreground:#171717; --color-foreground:#171717; --color-muted-foreground:#737373; --color-border:#e5e5e5; --color-accent:#f5f5f5; --color-ring:#737373; }', ["mapcn/clusters.tsx", "mapcn/map.tsx"]);

const newBeautiful = Object.entries(entries).filter(([key, [file]]) => file.startsWith("beautiful-ui/") && key !== "approval-card");
for (const [key, [file]] of newBeautiful) {
  const extra = key === "records-table" ? await readFile(join(upstream, "beautiful-ui/records-table.css"), "utf8") : "";
  const atoms = {
    "automation-sentence": ["ToolLogo", "Switch"],
    "agent-avatar": ["SegmentedControl"],
    "agent-ask": ["ToolLogo", "Shimmer"],
    "approval-expired": ["Shimmer"],
    "task-rows-plan": ["Shimmer"],
    "selection-actions": ["Shimmer", "StreamText"],
    "recommendation-card": ["EntityChip", "ValuePill"],
  }[key] ?? [];
  await utilities(key, foundation.replace('@import "shadow-plugin/unprefixed";', shadows) + "\n" + extra, [file, ...atoms.map(name => `beautiful-ui/${name}.tsx`), "beautiful-ui/Button.tsx", "beautiful-ui/GlideMenu.tsx"]);
}
const mapFiles = Object.values(entries).map(([file]) => file).filter(file => file.startsWith("mapcn/") && !file.startsWith("mapcn/blocks/"));
await utilities("map-examples", '@import "tailwindcss"; @theme { --color-background:white; --color-popover:white; --color-popover-foreground:#171717; --color-foreground:#171717; --color-primary:#171717; --color-primary-foreground:white; --color-secondary:#f3f3f3; --color-muted:#ededed; --color-muted-foreground:#737373; --color-input:#dedede; --color-border:#e5e5e5; --color-accent:#f5f5f5; --color-ring:#737373; }', [...mapFiles, "mapcn/map.tsx", "mapcn/button.tsx", "mapcn/slider.tsx"]);

const mapBlockFiles = (await readdir(join(upstream, "mapcn"), { recursive: true }))
  .filter(file => /\.tsx?$/.test(file))
  .map(file => "mapcn/" + file);
await utilities("map-blocks", await readFile(join(upstream, "mapcn/block-theme.css"), "utf8"), mapBlockFiles);
