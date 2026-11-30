# Case sources and asset licenses

[简体中文](./sources.md) · English · [Project home](../README.en.md)

## Case sources

| Source | Cases | Content |
| --- | ---: | --- |
| Refactoring UI | 50 | Before-and-after interface design examples |
| The Non-Designer's Design Book | 43 | Typography and visual design examples and exercises |
| Design for Hackers | 43 | Design principles and examples |
| UI Skills Playbook | 47 | Interactive motion examples grouped by topic |
| Kill AI Slop | 35 | Before-and-after interface improvements |
| loading.dev | 36 | Loading indicators with adjustable size and speed, plus pause and replay controls |
| Transitions.dev | 47 | Motion for form feedback, content states, changing numbers, navigation, pointers, and loading |
| shadcn/ui | 17 | Component examples including date ranges, searchable multi-select, tables, charts, and attachments |
| [Motion](https://github.com/motiondivision/motion) | 8 | Drag and pointer feedback, layout transitions, and scroll progress |
| Motion Primitives | 33 | Interactive motion examples |
| Break UI | 11 | Member profiles, lists, dates, progress, long filenames, collapsed tags, and request retries |
| Details that make interfaces feel better | 8 | Text wrapping, button padding, nested corners, icon swaps, entrances, interrupted animations, drawer exits, and background contrast |
| Stageshow | 34 | Product storytelling, linked data, collaboration, state feedback, and gestures |
| [Radix Primitives](https://github.com/radix-ui/primitives) | 21 | Toolbar, Menubar, Toast, Popover, Checkbox, Form, Tabs, Alert Dialog, Scroll Area, Radio Group, Accordion, Collapsible, Select, Password Toggle Field, Navigation Menu, Dialog, Tooltip, Switch, Toggle Group, One-Time Password Field, Progress |
| [Utopia](https://utopia.fyi/type/calculator/) | 1 | Explore a fluid type scale |
| [cubic-bezier.com](https://cubic-bezier.com/#.17,.67,.83,.67) | 1 | Compare two easing curves |
| [Magic UI](https://magicui.design/docs/components) | 8 | Official button, gradient text and grid background demos · [MIT](../site/licenses/magic-ui-LICENSE.md) |
| [Embla Carousel v9.0.0-rc04](https://www.embla-carousel.com/docs/examples/predefined) | 26 | Basic, plugin, tween and miscellaneous examples |
| [Aceternity UI](https://ui.aceternity.com/components) | 10 | Image comparison, magnification, liquid carousel, directional hover, inline link selection, rolling currency digits, an elastic page divider, logo clouds, calls to action, and team layouts |
| [Libraries.dev](https://libraries.dev/) | 19 | Border Beam effects, nine Thinking Orbs states, their playgrounds, and Distortion Waves transitions, and Voice Ring, [Metal liquid reflections (local demo)](https://libraries.dev/metal) · [Gooey liquid effects (local demo)](https://libraries.dev/gooey) · [Image](https://libraries.dev/image) |
| [React Bits Pro](https://pro.reactbits.dev/) | 16 | Independent local demos for Blur Highlight, 3D Letter Swap, Cipher Reveal, Keycaps, Receipt Printer, Comparison Slider, Hover Preview, Text Morph, Glass Coins, Arc List, Instrument Dial, Pin Screen, Signature, Waveform Player, Scratch Card, and Page Flip |
| [dnd kit](https://github.com/clauderic/dnd-kit) | 29 | Drag constraints, drop targets, sorting, feedback, scrolling, trees, tables and cross-document dragging |
| [Lucide](https://lucide.dev/) | 17 | Stroke scaling, 2px spacing and visual weight, pixel alignment, caps and joins, and canvas clearance, nested icons and half-star ratings, curve tangents, corner radii and unread badges, accessible icon buttons, stroke placement, color inheritance and shared outlines, tag search and file type labels |
| [Recharts](https://recharts.github.io/en-US/examples/) | 15 | Range selection and synchronization, multi-series comparisons, proportions and treemap navigation |
| [Anime.js](https://github.com/juliangarnier/anime/tree/01b81be1df6843ccfe0a71c0699a746bf740dd77/examples) | 6 | Bouncy editor and five official examples covering task transfers, grid density, particle tracking, carousel snapping and clock playback. The examples use local Anime.js 4.5.0 with bilingual controls, local fonts and narrow-screen layouts. The carousel also snaps after discrete wheel events. Both the carousel and particle grid support arrow keys. [MIT](../site/licenses/animejs-LICENSE.txt) · [Logo](https://animejs.com/assets/images/favicon.png) |
| [GSAP](https://github.com/greensock/GSAP) | 40 | Card filtering, galleries, pointer feedback, scroll navigation and text transitions |

Before rebuilding the Libraries.dev demos below, run `npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps` from the repository root to install the shared esbuild and React dependencies. Routine site builds use the bundled demos.

Metal bundles metal-fx@2.0.11 and uses the official React Preview, Metal styles and macOS demo pointer from upstream commit 4eb9191. The preview retains its original English controls. `npm ci --prefix vendor-src/metal --legacy-peer-deps` · `node vendor-src/metal/build.mjs`

Image bundles the official img-fx 0.5.2 source, Three.js 0.149.0 and the three example photos from upstream commit 4eb9191. `npm ci --prefix vendor-src/image` · `node vendor-src/image/build.mjs` · [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/image.tsx)

Gooey · `liquid-gooey@0.2.2` · The local demo bundles the official component and Morph, Move, Bend and Melt examples. `npm ci --prefix vendor-src/gooey --legacy-peer-deps` · `node vendor-src/gooey/build.mjs` · [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/studio/gooey.tsx)

Voice Ring bundles the MIT release `voice-ring@0.2.0` and uses the public React playground’s four examples, speech envelope, and two sources. Run `npm ci --prefix vendor-src/voice-ring --legacy-peer-deps` and `node vendor-src/voice-ring/build.mjs` to rebuild. [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/voice-ring.tsx) · [MIT](../site/cases/voice-ring/THIRD-PARTY-NOTICES.txt)

Distortion Waves bundles the MIT release `distortion-waves@0.1.0` and adapts the public React playground’s vertical and center demo source, styles, and assets from commit `4eb9191`. UI Lab provides bilingual copy and its shared segmented control. Run `npm ci --prefix vendor-src/waves --legacy-peer-deps` and `node vendor-src/waves/build.mjs` to rebuild. [Official preview](https://libraries.dev/waves#playground) · [Demo source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/distortion-waves/Components.tsx) · [License and dependencies](../site/cases/waves/THIRD-PARTY-NOTICES.txt)

The combined Libraries.dev entry uses the [official site icon](https://libraries.dev/assets/favicon.svg).

Thinking Orbs bundles the MIT release `thinking-orbs@0.3.2` locally. The nine examples retain their official sizes and captions and add playback controls. The playground keeps the seven enabled states, two sizes and macOS cursor gravity, with a cursor sprite drawn by UI Lab. Run `npm ci --prefix vendor-src/orbs --legacy-peer-deps` and `node vendor-src/orbs/build.mjs` to rebuild. [Official icon source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/orbs/public/favicon.png)

The Beam demos use the MIT component source from Libraries.dev commit `4eb9191ded60c1384ee100ae4c5ecf3c92fcba58` (repository version 1.5.0), with a UI Lab presentation. The playground covers the enabled public controls. The three showcase examples add playback controls. To rebuild, run `node vendor-src/beam/build.mjs /path/to/Libraries.dev`. [Pinned source and artwork](https://github.com/Jakubantalik/Libraries.dev/tree/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/packages/border-beam)

The Recharts cases cover all 14 categories in its official Examples directory. Each link opens a representative case.

- Chart types (10) [LineChart](https://ui-lab.wangruofeng007.com/en/recharts/highlight-and-zoom-line-chart) · [AreaChart](https://ui-lab.wangruofeng007.com/en/recharts/percent-area-chart) · [BarChart](https://ui-lab.wangruofeng007.com/en/recharts/brush-bar-chart) · [ComposedChart](https://ui-lab.wangruofeng007.com/en/recharts/line-bar-area-composed-chart) · [ScatterChart](https://ui-lab.wangruofeng007.com/en/recharts/three-dim-scatter-chart) · [PieChart](https://ui-lab.wangruofeng007.com/en/recharts/custom-active-shape-pie-chart) · [RadarChart](https://ui-lab.wangruofeng007.com/en/recharts/specified-domain-radar-chart) · [RadialBarChart](https://ui-lab.wangruofeng007.com/en/recharts/radial-bar-legend-focus) · [TreeMap](https://ui-lab.wangruofeng007.com/en/recharts/nested-treemap) · [SunburstChart](https://ui-lab.wangruofeng007.com/en/recharts/sunburst-theme-colors)
- Chart features (4) [Tooltip](https://ui-lab.wangruofeng007.com/en/recharts/custom-tooltip-content) · [Legend](https://ui-lab.wangruofeng007.com/en/recharts/legend-effect-opacity) · [ResponsiveContainer](https://ui-lab.wangruofeng007.com/en/recharts/composed-responsive-container) · [XAxis](https://ui-lab.wangruofeng007.com/en/recharts/automatic-x-axis-height)

The charts ship locally with Recharts 3.11.3. They use the official examples and datasets, with localized labels and an embedded layout. Rebuild in `vendor-src/recharts` with `npm ci && npm run build`. [Example sources](https://github.com/recharts/recharts/tree/3b9f1d96/www/src/docs/exampleComponents) · [Licenses](../site/licenses/recharts-LICENSE.txt)

The dnd kit collection uses commit `ccaf3d5` and the official `@dnd-kit/dom` and `@dnd-kit/react` 0.5.3 packages. The 7 Vanilla demos retain their original URLs. Another 22 cases run 48 React stories. Use the variant selector to compare directions, layouts or rendering strategies. The iframe example loads its upstream typeface locally. Rebuild in `vendor-src/dnd-kit` with `npm ci --legacy-peer-deps && npm run build`. [React Storybook](https://5fc05e08a4a65d0021ae0bf2-gwtovjhkuz.chromatic.com/) · [Vanilla Storybook](https://69892d294eb9040f0d29aa81-rfuhxkhuos.chromatic.com/) · [LICENSE](../site/licenses/dnd-kit-LICENSE.txt)

The five current Storybooks contain 111 runnable entries: React 63, Vanilla 10, Solid 12, Vue 13 and Svelte 13. Ten React entries share the basic interactions in the original seven cases (default sensors and free dragging, a handle, one or more drop targets, the introductory and vertical lists, horizontal lists and grids). Other frameworks repeat these behaviors, including dynamic feedback and nested scrolling. The inventory covers the current examples at this commit; the legacy API documentation is archived separately. [ccaf3d5](https://github.com/clauderic/dnd-kit/tree/ccaf3d583903a5d0b68616310a24aec891ee0d69/apps)

[Lucide Logo](https://lucide.dev/logo.light.svg) · Icon geometry comes from lucide-react 0.474.0. The local interactions follow the official customizer and design guide. [License](../site/licenses/lucide-LICENSE.txt)

Official Radix website examples at commit 402e749 (MIT). Rebuild in `vendor-src/radix-primitives` with `npm ci && npm run build`.

The loading.dev demos use static markup and styles generated by loading-dev 0.3.8. The shadcn/ui cases use official components and example source code, with the preview scripts, styles, and fonts shipped with the site. The Break UI cases were implemented independently using the official demo and upstream edge-case data as references. The Details that make interfaces feel better cases were implemented independently using Jakub Krehel's article as a reference. Each case page links to its original reference.

The Utopia and cubic-bezier.com demos are independent implementations based on the original tools.

All 47 Transitions.dev demos run locally. Number pop-in and Spinning counter adapt the two public examples by Jakub Antalik and retain the source notices in their JavaScript and CSS. UI Lab implements the other 45 interactions, including the public behaviors demonstrated in Pro previews. Images and controls are served with the site. [Repository license](https://github.com/Jakubantalik/transitions.dev/blob/main/LICENSE) · [Terms](https://transitions.dev/terms.html)

All 10 Aceternity UI entries embed live previews hosted by Aceternity. Compare, Lens, Logo Clouds, CTA Sections and Team Sections offer a variant selector, for 30 previews in total. The demos require a network connection and each selected preview can also open in its own tab. [Aceternity license](https://ui.aceternity.com/licence) · [Website terms](https://ui.aceternity.com/terms)

The GSAP cases are selected from the Demo Hub’s Explore catalog. FLIP gallery modal and Simple Grid FLIP Modal share Pen XWOeLEb and resolve to one searchable case. The build checks the selected Pens, local case IDs and the canonical source of each bundled demo. [Official catalog](https://demos.gsap.com/explore/) · [Source inventory](../site/cases/gsap/demo-hub.js)

Of the 40 GSAP cases, 28 run locally with GSAP 3.15.1 and the required plugins. Public Pen code carries the MIT notice. UI Lab supplies the marker shapes, numbered cards and texture. The other 12 cases, including the Apple product sequence and scroll shader, load their original CodePen player and require a network connection. Each has a direct link to the original. [GSAP license](https://gsap.com/community/standard-license/) · [CodePen licensing](https://blog.codepen.io/documentation/licensing/) · [Apple website terms](https://www.apple.com/legal/internet-services/terms/site.html) · [License notices and credits](../site/licenses/gsap-LICENSE.txt)

## Motion

UI Lab independently implemented the eight exercises using the behavior of the linked examples as a reference. The demos run on the bundled Motion 12.43.0 library. UI Lab localizes the controls, provides keyboard access to switches and tabs, adapts the layout to narrow screens and respects reduced motion. Rebuild in `vendor-src/motion` with `npm ci && npm run build`. [Examples](https://motion.dev/examples) · [Dependency licenses](../site/licenses/motion-LICENSE.txt)

## Project logos

Artwork identifies the referenced project. Portraits, branding and example media need their own basis for redistribution. Where that basis is unclear, the project name identifies the source.

- The loading.dev and shadcn/ui marks come from their official components. GSAP uses its official green wordmark. [loading.dev](https://github.com/jakubkrehel/loading/blob/main/apps/web/src/components/ui/logo.tsx) · [shadcn/ui](https://github.com/shadcn-ui/ui/blob/main/apps/v4/components/icons.tsx) · [GSAP](https://gsap.com/demo-assets/gsap-logo-green.svg)
- The React Bits Pro source card uses the [SVG wordmark](../site/assets/source-art/react-bits-pro.svg). The ten architectural images in Arc List come from the [official preview](https://pro.reactbits.dev/docs/components/arc-list), with its exhibit titles and artist credits. Hover Preview uses the React, TypeScript and Motion logo images shown in the [public preview](https://pro.reactbits.dev/docs/components/hover-preview). Page Flip stores ten Unsplash photographs locally in the order shown in the [official photobook](https://pro.reactbits.dev/docs/components/page-flip). [Unsplash License](https://unsplash.com/license)
- The Magic UI mark comes from the official project. [Magic UI source](https://github.com/magicuidesign/magicui)
- Motion uses the vector mark distributed by SVGL. Break UI uses Emil Kowalski’s icon for the parent skills plugin, resized locally as WebP. [Motion SVG](https://github.com/pheralb/svgl/blob/main/static/library/motion.svg) · [Break UI plugin icon](https://github.com/emilkowalski/skills/blob/cdc447ac47ade70daa931b5134a56f9ba0b26e95/.claude-plugin/icon.png)
- UI Lab typeset the SVG marks for Transitions.dev, Aceternity UI, Utopia, and the article *Details that make interfaces feel better* using their names or initials.
- The dnd kit icon uses the official vector paths. The cubic-bezier.com SVG renders the selected curve using the tool’s Canvas geometry. [dnd kit](https://dndkit.com/images/logo/logo-arrows.svg) · [Favicon generator](https://cubic-bezier.com/interaction.js) · [Curve renderer](https://cubic-bezier.com/cubic-bezier.js)

## Sources and assets

Original UI Lab code is available under the [MIT License](../LICENSE). The footer links to the [third-party notices shipped with the site](../site/licenses/index.html), including the terms for demos, dependencies, fonts and media.

The Kill AI Slop taxonomy and mark come from yetone’s Apache-2.0 project. UI Lab rewrote the exercises and implemented the demo scenarios. The Break UI catalog, public Motion Primitives components and cubic-bezier.com curve rendering references have their own upstream MIT notices. UI Lab independently implemented the Utopia calculator from its published behavior. [Kill AI Slop](https://github.com/yetone/kill-ai-slop) · [Break UI](https://github.com/emilkowalski/skills) · [Motion Primitives](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md) · [cubic-bezier.com](https://github.com/LeaVerou/cubic-bezier)

The [disclaimer](../DISCLAIMER.en.md) covers the project's purpose, third-party rights, and feedback. The following sources have their own code licenses. [loading.dev](../site/licenses/loading-dev-LICENSE.md) · [Transitions.dev](../site/licenses/transitions-dev-LICENSE.md) · [shadcn/ui](../site/licenses/shadcn-ui-LICENSE.md) · [Stageshow](../site/licenses/stageshow-LICENSE.txt)

Book cases use independently drawn interface examples and curated exercises. Book covers and project logos identify their sources and belong to their respective rights holders. The English collection for *The Non-Designer's Design Book* uses [Peachpit's fourth-edition cover](https://www.peachpit.com/store/non-designers-design-book-4th-edition-9780133966152). The valley photos and abstract illustrations used in demos were AI-generated.

The UI Skills Playbook demos come from ibelick/ui-skills. The upstream MIT license and bundled dependency licenses are included with the demos. [Upstream repository](https://github.com/ibelick/ui-skills) · [Bundled demos](../site/demos/playbook-demo/)

Inter and Roboto Mono are distributed under the SIL Open Font License 1.1. [Inter license](../site/assets/fonts/Inter-OFL.txt) · [Roboto Mono license](../site/assets/fonts/RobotoMono-OFL.txt)
