# 案例来源与素材许可

简体中文 · [English](./sources.en.md) · [返回项目首页](../README.md)

## 案例来源

| 来源 | 案&#8288;例&#8288;数 | 内容 |
| --- | ---: | --- |
| 《重构 UI》 | 50 | 界面设计前后对照 |
| 《写给大家看的设计书》 | 43 | 排版与视觉设计案例及练习 |
| 《写给程序员的设计书》 | 43 | 设计原则与示例 |
| UI Skills Playbook | 47 | 按主题浏览交互动效 |
| Kill AI Slop | 35 | 界面优化前后对照 |
| loading.dev | 36 | 可调尺寸和速度的加载指示器，支持暂停和重播 |
| Transitions.dev | 47 | 表单反馈、内容状态、数字变化、导航、指针和加载动效 |
| shadcn/ui | 17 | 日期范围选择、搜索多选、表格、图表和附件等组件示例 |
| [Motion](https://github.com/motiondivision/motion) | 8 | 拖动与指针反馈、布局与进出场、滚动进度 |
| Motion Primitives | 33 | 可直接操作的动效案例 |
| Break UI | 11 | 成员资料、列表、日期、进度、长文件名、标签折叠和请求重试 |
| Details that make interfaces feel better | 8 | 文字换行、按钮留白、嵌套圆角、图标切换、入场、动画中断、抽屉离场和背景对比 |
| Stageshow | 34 | 产品叙事、数据联动、多人协作、状态反馈与手势 |
| [Radix Primitives](https://github.com/radix-ui/primitives) | 21 | Toolbar, Menubar, Toast, Popover, Checkbox, Form, Tabs, Alert Dialog, Scroll Area, Radio Group, Accordion, Collapsible, Select, Password Toggle Field, Navigation Menu, Dialog, Tooltip, Switch, Toggle Group, One-Time Password Field, Progress |
| [Utopia](https://utopia.fyi/type/calculator/) | 1 | 让标题和正文随屏宽连续缩放 |
| [cubic-bezier.com](https://cubic-bezier.com/#.17,.67,.83,.67) | 1 | 在相同时长下比较缓动曲线 |
| [Magic UI](https://magicui.design/docs/components) | 8 | 官方按钮、渐变文字和网格背景示例 · [MIT](../site/licenses/magic-ui-LICENSE.md) |
| [Embla Carousel v9.0.0-rc04](https://www.embla-carousel.com/docs/examples/predefined) | 26 | 基础、插件、补间动画和其他示例 |
| [Aceternity UI](https://ui.aceternity.com/components) | 10 | 图像对照、局部放大、液态轮播、方向感知悬停、行内链接选框、金额逐位横滚、弹性网页分屏、品牌标识墙、行动号召区、团队介绍 |
| [Libraries.dev](https://libraries.dev/) | 19 | Border Beam 边框动效、Thinking Orbs 九种状态及各自的试验台、Distortion Waves 波纹转场、Voice Ring 语音光环、[Metal 液态金属（本地交互）](https://libraries.dev/metal) · [Gooey 液态交互（本地演示）](https://libraries.dev/gooey) · [Image](https://libraries.dev/image) |
| [React Bits Pro](https://pro.reactbits.dev/) | 16 | Blur Highlight、3D Letter Swap、Cipher Reveal、Keycaps、Receipt Printer、Comparison Slider、Hover Preview、Text Morph、Glass Coins、Arc List、Instrument Dial、Pin Screen、Signature、Waveform Player、Scratch Card 和 Page Flip，均为本地独立交互演示 |
| [dnd kit](https://github.com/clauderic/dnd-kit) | 29 | 移动约束、放置目标、排序、反馈、滚动、树形目录、表格与跨文档拖放 |
| [Lucide](https://lucide.dev/) | 17 | 线宽缩放、2px 留白测量和视觉重量、像素对齐、端点与连接及画布安全区、嵌套图标及半星评分、曲线衔接、圆角半径与未读标记、图标按钮的无障碍名称、描边位置、颜色继承和变体轮廓、用途检索与文件类型排字 |
| [Recharts](https://recharts.github.io/en-US/examples/) | 15 | 区间选择与联动、多指标比较、占比与树图下钻 |
| [Anime.js](https://github.com/juliangarnier/anime/tree/01b81be1df6843ccfe0a71c0699a746bf740dd77/examples) | 6 | Bouncy 编辑器与 5 个官方交互示例，覆盖待办移组、网格换列、粒子跟随、吸附轮播和数字时钟。示例使用本地 Anime.js 4.5.0，适配双语控件、字体和窄屏布局。轮播为分散的滚轮输入补上吸附，轮播和指针方阵均可用方向键操作。 [MIT](../site/licenses/animejs-LICENSE.txt) · [Logo](https://animejs.com/assets/images/favicon.png) |
| [GSAP](https://github.com/greensock/GSAP) | 40 | 卡片筛选、相册切换、指针反馈、滚动分屏和文字转场 |

重建下列 Libraries.dev 演示前，先在项目根目录运行 `npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps`，安装共用的 esbuild 和 React 依赖。日常站点构建直接使用已打包的演示。

Metal 演示打包 metal-fx@2.0.11，使用官网提交 4eb9191 的 React Preview、Metal 专用样式和 macOS 演示指针。演示内保留官网英文控件。 `npm ci --prefix vendor-src/metal --legacy-peer-deps` · `node vendor-src/metal/build.mjs`

Image 试验台使用官网提交 4eb9191 的 img-fx 0.5.2 源码、Three.js 0.149.0 和三张原始示例照片。 `npm ci --prefix vendor-src/image` · `node vendor-src/image/build.mjs` · [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/image.tsx)

Gooey · `liquid-gooey@0.2.2` · 本地打包官方组件及 Morph、Move、Bend、Melt 示例。 `npm ci --prefix vendor-src/gooey --legacy-peer-deps` · `node vendor-src/gooey/build.mjs` · [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/studio/gooey.tsx)

Voice Ring 本地打包 MIT 发布包 `voice-ring@0.2.0`，沿用公开 React 试玩的四个展示、语音曲线和两种音源。运行 `npm ci --prefix vendor-src/voice-ring --legacy-peer-deps` 和 `node vendor-src/voice-ring/build.mjs` 重新打包。 [Source](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/voice-ring.tsx) · [MIT](../site/cases/voice-ring/THIRD-PARTY-NOTICES.txt)

Distortion Waves 本地打包 MIT 发布包 `distortion-waves@0.1.0`，并复用官网公开 React 试验台的纵向波与中心波示例源码、样式和素材（提交 `4eb9191`）。UI Lab 提供双语文案与通用分段单选控件。运行 `npm ci --prefix vendor-src/waves --legacy-peer-deps` 和 `node vendor-src/waves/build.mjs` 可重新打包。 [官网预览](https://libraries.dev/waves#playground) · [示例源码](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/home/src/distortion-waves/Components.tsx) · [许可与依赖](../site/cases/waves/THIRD-PARTY-NOTICES.txt)

Libraries.dev 合并入口使用[官网站点图标](https://libraries.dev/assets/favicon.svg)。

Thinking Orbs 演示本地打包 MIT 发布包 `thinking-orbs@0.3.2`。九个状态沿用官网展示的尺寸和状态标签，另加播放和暂停。试验台保留官网可操作的七种状态、两种尺寸和 macOS 指针引力，指针图由 UI Lab 绘制。运行 `npm ci --prefix vendor-src/orbs --legacy-peer-deps` 和 `node vendor-src/orbs/build.mjs` 可重新打包。[官方图标出处](https://github.com/Jakubantalik/Libraries.dev/blob/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/sites/orbs/public/favicon.png)

Beam 演示使用 Libraries.dev 提交 `4eb9191ded60c1384ee100ae4c5ecf3c92fcba58` 的 MIT 组件源码（仓库版本 1.5.0），展示界面由 UI Lab 编写。试验台涵盖官网可操作选项，三个展示示例另加播放和暂停。重新打包时运行 `node vendor-src/beam/build.mjs /path/to/Libraries.dev`。[固定版本源码与来源图](https://github.com/Jakubantalik/Libraries.dev/tree/4eb9191ded60c1384ee100ae4c5ecf3c92fcba58/packages/border-beam)

Recharts 的案例覆盖其官网 Examples 的 14 个一级类型。以下链接各指向一个代表作。

- 图表类型（10） [LineChart](https://ui-lab.wangruofeng007.com/recharts/highlight-and-zoom-line-chart) · [AreaChart](https://ui-lab.wangruofeng007.com/recharts/percent-area-chart) · [BarChart](https://ui-lab.wangruofeng007.com/recharts/brush-bar-chart) · [ComposedChart](https://ui-lab.wangruofeng007.com/recharts/line-bar-area-composed-chart) · [ScatterChart](https://ui-lab.wangruofeng007.com/recharts/three-dim-scatter-chart) · [PieChart](https://ui-lab.wangruofeng007.com/recharts/custom-active-shape-pie-chart) · [RadarChart](https://ui-lab.wangruofeng007.com/recharts/specified-domain-radar-chart) · [RadialBarChart](https://ui-lab.wangruofeng007.com/recharts/radial-bar-legend-focus) · [TreeMap](https://ui-lab.wangruofeng007.com/recharts/nested-treemap) · [SunburstChart](https://ui-lab.wangruofeng007.com/recharts/sunburst-theme-colors)
- 图表组件（4） [Tooltip](https://ui-lab.wangruofeng007.com/recharts/custom-tooltip-content) · [Legend](https://ui-lab.wangruofeng007.com/recharts/legend-effect-opacity) · [ResponsiveContainer](https://ui-lab.wangruofeng007.com/recharts/composed-responsive-container) · [XAxis](https://ui-lab.wangruofeng007.com/recharts/automatic-x-axis-height)

演示使用 Recharts 3.11.3 和官网示例数据，随站点本地分发。按钮和提示标签支持中英文，图表尺寸适配内嵌页面。在 `vendor-src/recharts` 运行 `npm ci && npm run build` 可重新打包。[示例源码](https://github.com/recharts/recharts/tree/3b9f1d96/www/src/docs/exampleComponents) · [许可证](../site/licenses/recharts-LICENSE.txt)

dnd kit 收录版本为 `ccaf3d5`，采用官方 `@dnd-kit/dom` 和 `@dnd-kit/react` 0.5.3。原有 7 个 Vanilla 案例保留直达链接，另有 22 个案例运行 48 个 React 官方变体。可用案例标题栏的下拉框切换方向、布局或渲染方式。iframe 演示使用本地字体。在 `vendor-src/dnd-kit` 运行 `npm ci --legacy-peer-deps && npm run build` 可重新打包。 [React Storybook](https://5fc05e08a4a65d0021ae0bf2-gwtovjhkuz.chromatic.com/) · [Vanilla Storybook](https://69892d294eb9040f0d29aa81-rfuhxkhuos.chromatic.com/) · [LICENSE](../site/licenses/dnd-kit-LICENSE.txt)

该版本五套 Storybook 共 111 个可运行条目，其中 React 63、Vanilla 10、Solid 12、Vue 13、Svelte 13。React 的 10 个基础条目由原有 7 个案例覆盖，包括默认传感器与自由拖动、手柄、单目标与多目标、入门与纵向列表、横向列表和网格。其他框架中的动态反馈、嵌套滚动等按相同行为合并。统计范围为该提交的现行示例，历史 API 另存于上游 legacy 文档。 [ccaf3d5](https://github.com/clauderic/dnd-kit/tree/ccaf3d583903a5d0b68616310a24aec891ee0d69/apps)

[Lucide Logo](https://lucide.dev/logo.light.svg) · 图形来自 lucide-react 0.474.0，交互根据官方定制器与设计指南在本地实现。 [License](../site/licenses/lucide-LICENSE.txt)

Radix 演示取自官网源码 402e749（MIT）。重新打包时，在 `vendor-src/radix-primitives` 运行 `npm ci && npm run build`。

loading.dev 的演示由 loading-dev 0.3.8 组件生成静态标记和样式。shadcn/ui 案例使用官方组件与示例源码，预览所需的脚本、样式和字体随站点分发。Break UI 案例参照官网演示与上游边界数据清单独立实现。Details that make interfaces feel better 的案例参照 Jakub Krehel 的文章独立实现，使用文字标注作者与项目。各案例页提供原始参考链接。

Utopia 和 cubic-bezier.com 的演示根据原工具的计算与交互行为独立实现。

Transitions.dev 的 47 个演示均在本站运行。Number pop-in 和 Spinning counter 单独适配了 Jakub Antalik 的两个公开示例，JS 和 CSS 保留原始出处。其余 45 项由 UI Lab 对照公开交互实现，包括 Pro 预览中可体验的动效。图片和控件均随站点分发。[项目许可证](https://github.com/Jakubantalik/transitions.dev/blob/main/LICENSE) · [使用条款](https://transitions.dev/terms.html)

Aceternity UI 的 10 个条目直接嵌入官方托管的交互预览。Compare、Lens、品牌标识墙、行动号召区和团队介绍可切换官方变体，共 30 个预览。演示需要联网，详情页可单独打开当前变体。[Aceternity 许可](https://ui.aceternity.com/licence) · [网站条款](https://ui.aceternity.com/terms)

GSAP 案例选自 Demo Hub 的 Explore 目录。FLIP gallery modal 与 Simple Grid FLIP Modal 共用 XWOeLEb，在站内搜索两个标题均可找到同一案例。构建时逐项核对收录清单、本地案例 ID 和演示文件的出处。[官方目录](https://demos.gsap.com/explore/) · [收录清单](../site/cases/gsap/demo-hub.js)

40 个 GSAP 案例中，28 个使用本地 GSAP 3.15.1 和相应插件运行，公开 Pen 的代码附有 MIT 许可。几何图形、编号卡片和纹理由 UI Lab 绘制。其余 12 个案例（含 Apple 产品滚动序列和滚动着色器）通过 CodePen 官方播放器展示，需联网，可直接打开原作。[GSAP 许可](https://gsap.com/community/standard-license/) · [CodePen 许可](https://blog.codepen.io/documentation/licensing/) · [Apple 网站条款](https://www.apple.com/legal/internet-services/terms/site.html) · [许可与署名](../site/licenses/gsap-LICENSE.txt)

## Motion

8 个演示由 UI Lab 根据官方示例的交互行为独立编写，使用本地打包的 Motion 12.43.0。UI Lab 翻译了控件文字，为开关和标签提供键盘操作，并适配窄屏和减少动态效果偏好。在 `vendor-src/motion` 运行 `npm ci && npm run build` 可重新打包。[官方示例](https://motion.dev/examples) · [依赖许可](../site/licenses/motion-LICENSE.txt)

## 项目标识

来源标识用于指明所引用的项目。作者头像、品牌图形和示例媒体分别核对分发依据，缺少依据时使用项目名称。

- loading.dev 和 shadcn/ui 的图形取自官方组件。GSAP 使用官方绿色字标。[loading.dev](https://github.com/jakubkrehel/loading/blob/main/apps/web/src/components/ui/logo.tsx) · [shadcn/ui](https://github.com/shadcn-ui/ui/blob/main/apps/v4/components/icons.tsx) · [GSAP](https://gsap.com/demo-assets/gsap-logo-green.svg)
- React Bits Pro 的来源卡使用 [SVG 字标](../site/assets/source-art/react-bits-pro.svg)。Arc List 的十张建筑图来自[官网公开演示](https://pro.reactbits.dev/docs/components/arc-list)，作品名与作者署名沿用演示中的标注。Hover Preview 的三个品牌标识沿用[公开预览](https://pro.reactbits.dev/docs/components/hover-preview)展示的 React、TypeScript 和 Motion 图片。Page Flip 的十张建筑照片按[官方画册](https://pro.reactbits.dev/docs/components/page-flip)的顺序取自 Unsplash，保存在案例目录中。[Unsplash 许可](https://unsplash.com/license)
- Magic UI 的标识来自官方项目。[Magic UI 源码](https://github.com/magicuidesign/magicui)
- Motion 使用 SVGL 收录的矢量标识。Break UI 使用 Emil Kowalski 为所属技能插件发布的图标，本地缩小为 WebP。[Motion SVG](https://github.com/pheralb/svgl/blob/main/static/library/motion.svg) · [Break UI 插件图标](https://github.com/emilkowalski/skills/blob/cdc447ac47ade70daa931b5134a56f9ba0b26e95/.claude-plugin/icon.png)
- Transitions.dev、Aceternity UI、Utopia 和文章 *Details that make interfaces feel better* 使用 UI Lab 按来源名称排版的 SVG 字标。
- dnd kit 使用官方矢量路径。cubic-bezier.com 根据官方 Canvas 绘图逻辑，将本站引用的曲线保存为 SVG。[dnd kit](https://dndkit.com/images/logo/logo-arrows.svg) · [图标生成逻辑](https://cubic-bezier.com/interaction.js) · [曲线绘制逻辑](https://cubic-bezier.com/cubic-bezier.js)

## 来源与素材

UI Lab 原创代码采用 [MIT 许可证](../LICENSE)。站点页脚提供随构建分发的[第三方许可索引](../site/licenses/index.html)，收录演示、依赖、字体和媒体声明。

Kill AI Slop 的图鉴分类与标识来自 yetone 的 Apache-2.0 项目。UI Lab 重写了练习说明，并编写了演示场景。Break UI 的边界条件清单、Motion Primitives 的公开组件和 cubic-bezier.com 的曲线绘制参考各自上游的 MIT 许可。Utopia 的字号计算器由 UI Lab 根据公开行为独立编写。[Kill AI Slop](https://github.com/yetone/kill-ai-slop) · [Break UI](https://github.com/emilkowalski/skills) · [Motion Primitives](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md) · [cubic-bezier.com](https://github.com/LeaVerou/cubic-bezier)

项目用途、第三方权利和反馈方式见 [免责声明](../DISCLAIMER.md)。各来源的代码按对应的许可条款使用，包括 [loading.dev](../site/licenses/loading-dev-LICENSE.md)、[Transitions.dev](../site/licenses/transitions-dev-LICENSE.md)、[shadcn/ui](../site/licenses/shadcn-ui-LICENSE.md) 和 [Stageshow](../site/licenses/stageshow-LICENSE.txt)。

书籍案例使用独立绘制的示例界面和整理后的练习说明。封面和项目标识用于识别各自来源，权利归原作者或权利人。《写给大家看的设计书》英文页使用 [Peachpit 的第四版封面](https://www.peachpit.com/store/non-designers-design-book-4th-edition-9780133966152)。演示用山谷照片和抽象插图由 AI 生成。

UI Skills Playbook 的演示源自 [ibelick/ui-skills](https://github.com/ibelick/ui-skills)。上游 MIT 许可和打包依赖的许可见 [playbook-demo](../site/demos/playbook-demo/)。

站点分发的字体 Inter 和 Roboto Mono 均采用 SIL Open Font License 1.1。 [Inter 许可](../site/assets/fonts/Inter-OFL.txt) · [Roboto Mono 许可](../site/assets/fonts/RobotoMono-OFL.txt)
