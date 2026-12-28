# 纯外链案例排查 · 2026-12-28

57 个来源共 2,681 项。55 项纯外链均来自 Fabric.js，其中 34 项改为[站内演示](fabric-gallery.md)，移除 21 项，剩余 2,660 项。

# 已有来源盘点 · 2026-12-21

本轮从 5 个来源补入 **39 个本地案例**，总数从 2,018 增至 2,057。46 个参考项目、1 个参考网站和 3 本书共 50 个来源。上游选中 40 个独立示例，mapcn 的基础点阵和国家高亮合用一个页面。版本、素材和重建方式见[来源说明](./sources.md)。

## 本轮收录与复测方法

| 分组 | 上游示例 → 本站案例 | 操作与结果 |
| --- | ---: | --- |
| loading.dev · 网格光迹 | 11 → 11 | [Circuit](https://loading.dev/spinners/circuit) 沿空心方框走一圈。[Counterturn](https://loading.dev/spinners/counterturn) 内外逆向。其余为 Diamond、Drizzle、Echo、Flare、Loom、Meter、Ribbon、Slalom、Sweep。用 0.75× 分辨错峰与折返，再用 1.5× 检查交接。 |
| loading.dev · 像素动效 | 17 → 17 | [Hourglass](https://loading.dev/spinners/hourglass) 汇流后反向，[Umbra](https://loading.dev/spinners/umbra) 的阴影扫过圆盘。另有 Beacon、Bloom、Cipher、Glyph、Knot、Lenticular、Lissajous、Lockstep、Offset、Pinwheel、Portal、Stencil、Tide、Vault、Vortex。各自保留蒙版帧序。 |
| Transitions.dev · 表单反馈 | 2 → 2 | [浮动标签](https://transitions.dev/detail.html?t=floating-label) 在聚焦或有值时上移，邮箱格式正确后切换提示。[标签增删](https://transitions.dev/detail.html?t=chip-add-and-remove) 先淡出再收拢间距，空间不足时移除最早的标签。 |
| Transitions.dev · 内容状态 | 2 → 2 | [列表进出](https://transitions.dev/detail.html?t=list-row-enter-and-exit) 满四行后先收起末行，新行再从顶部进入。[表格排序](https://transitions.dev/detail.html?t=table-sort-reorder) 连点金额两次再点姓名，首行依次为 Grace、Alan、Ada，移动中可改向。 |
| Transitions.dev · 展开与导航 | 2 → 2 | [下拉面板](https://transitions.dev/detail.html?t=drawer-sheet) 高 156px，向上拖 45px 只移动 9px。慢拖 41px 后回弹，慢拖 53px 或快速下甩 40px 后关闭。[分页](https://transitions.dev/detail.html?t=pagination) 从 1 跳到 5，读数先变为 41–50，指示块再滑到位。 |
| mapcn · 信息密度与空间定位 | 4 → 3 | [平面点阵](https://www.mapcn.dev/docs/dot-map) 切换六国高亮后切回，点位不动。[地球](https://www.mapcn.dev/docs/dot-map#globe) 随拖动转向，城市与航线一起移动。[点选坐标](https://www.mapcn.dev/docs/popups#open-on-click) 从旧金山开始，按纬度、经度复制，关闭后在下一次点击处重开。 |
| MicroKit · 输入 | 1 → 1 | [六位验证码](https://microkit.co/components/verification-code-field) 输入 123456 时锁定、报错并清空，重新输入 246810 后六格变绿，约 2.4 秒后恢复。区别于 Bencho 预设接受或拒绝的四格演示。 |
| Bencho · 数据 | 1 → 1 | [预算环图](https://bencho.dev/blocks/budget-donut) 点击 Housing 后从 $359 滚到 $144。切换 Flat 时扇区侧壁收起，选择保留。切回 3D 后点击圆心复位。深度、孔径和配色共用一套设置。 |

## 逐来源核对

快照包含 47 个线上入口及 3 份本地书目。另核对 53 份 GitHub 文件树，含历史版本，均未截断。网页、注册表、发布包和源码的统计单位不同。下表按本站案例计数，只在核对过示例身份时记录覆盖数。大图库、付费区、动态分页和组合预设未全部运行。

| 来源与入口 | 原有 | 新增 | 当前 | 已补、合并、跳过及待核范围 |
| --- | ---: | ---: | ---: | --- |
| 《重构 UI》 | 50 | — | 50 | 本地 9 章。复测首个预约工作台的播放、末帧和回到开头。 |
| 《写给大家看的设计书》 | 43 | — | 43 | 核对 4 章的本地 ID 与目录。 |
| 《写给程序员的设计书》 | 43 | — | 43 | 核对 6 章的本地 ID 与目录。 |
| [UI Skills Playbook](https://www.ui-skills.com/playbook) | 47 | — | 47 | [演示注册表](https://github.com/ibelick/ui-skills/blob/5087a0ab5b73590855296d5dd929caf71312b19e/src/data/playbook-demos.ts)的 47 个 ID 全部命中。跳过 CLI、主题和作者入口。 |
| [Kill AI Slop](https://killaislop.com/#catalogue) | 35 | — | 35 | 35 个锚点命中。默认分支仍是 f6e2ae3，跳过导航和技能说明。 |
| [loading.dev](https://loading.dev/) | 40 | 28 | 68 | 0.3.9 至 [0.5.0](https://github.com/jakubkrehel/loading/tree/da1aaa3cd6014a74a89f7e511cf2f4d1f20a9d27/src) 增加 28 个组件文件。68 个目录入口全部对应。附加尺寸、配色、时长和播放状态不单计。 |
| [Transitions.dev](https://transitions.dev/library.html) | 47 | 6 | 53 | [仓库](https://github.com/Jakubantalik/transitions.dev/tree/c9e195088f3d7018d29f859e0e6d1d7d8634355a/transitions)有 66 个独立目录。51 个 studio 链接中 41 个命中。其余十项中按压、等待、焦点、单选、进度、转圈、轮播、上传、评分和复制与已有练习相近。另有侧栏、日期和步骤条三个 Pro 条目，未取用受限源码。 |
| [shadcn/ui](https://ui.shadcn.com/docs/components) | 17 | — | 17 | 055aa6b 与 b37b8de 的 base 示例同为 597 个 TSX，内容未变。复查 Questionnaire。保留原有多选、范围和操作锚点。 |
| [Motion Primitives](https://motion-primitives.com/docs/accordion) | 33 | — | 33 | 33 个组件页命中。[注册表](https://github.com/ibelick/motion-primitives/blob/120f64f6/scripts/registry-examples.ts)有 94 个示例定义。复核形变对话框、图片分隔滑块。样式变体合并，悬停与弹簧跟随仍可逐预设比较。 |
| [Lucide](https://lucide.dev/icons/) | 177 | — | 177 | 保留 1.84.0。对照默认分支的 2,199 个 SVG，路径增加 59、移除 11。更名、近义符号和描边变化未直接计入新案例。 |
| [Break UI](https://aiforui.dev/skills/break-ui) | 11 | — | 11 | 复核[边界数据清单](https://github.com/emilkowalski/skills/blob/82d613b2/skills/break-ui/CATALOG.md)。长姓名、缺字段、极值已有练习。环境偏好、媒体失败等仍需具体预览。 |
| [Details that make interfaces feel better](https://jakub.kr/writing/details-that-make-interfaces-feel-better) | 8 | — | 8 | 8 个正文出处对应。文章导航与其他文章跳过。 |
| [Stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow) | 35 | — | 35 | 默认分支与固定版本相同。71 个入口命中 35 个，余下含整页样机和组件合集，未拆分。 |
| [Utopia](https://utopia.fyi/type/calculator/) | 4 | — | 4 | 字号、间距、网格和 clamp 均有本地计算练习。分享参数合并。 |
| [cubic-bezier.com](https://cubic-bezier.com/#.17,.67,.83,.67) | 1 | — | 1 | 曲线参数用同一工具调节，保留原片段。 |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/components/accordion) | 24 | — | 24 | 22 个目录链接直接命中，另核对 [Toast](https://www.radix-ui.com/primitives/docs/components/toast#animating-swipe-gesture) 与 [Popover](https://www.radix-ui.com/primitives/docs/components/popover#collision-aware-animations) 锚点。基础滑杆与现有范围控件重叠。 |
| [Aceternity UI](https://ui.aceternity.com/components) | 10 | — | 10 | 10 个入口命中。[Grid Zoom Image](https://ui.aceternity.com/interactions/grid-zoom-image) 位于 interactions 下，外部照片及再分发条件待核。 |
| [Libraries.dev](https://libraries.dev/) | 19 | — | 19 | 对照 4eb9191 与 9194b0e，首页源码的 48 个 TSX 路径未增减。复查 Magnetic，吸附与现有指针练习相近。保留 playground、图形状态和语音预设。 |
| [React Bits Pro](https://pro.reactbits.dev/) | 16 | — | 16 | 核对公开展示目录。跳过付费模板、配色包和缺少可操作预览的条目。 |
| [Embla Carousel](https://www.embla-carousel.com/docs/examples/predefined) | 26 | — | 26 | 26 个预设链接匹配。Lazy Load 使用同页锚点，框架版本合并。 |
| [Magic UI](https://magicui.design/docs/components) | 14 | — | 14 | 核对 14 个原入口及 Animated List、[Animated Beam](https://magicui.design/r/animated-beam-demo.json)。列表进出已补到 Transitions.dev，连接线跨节点定位留作候选。 |
| [dnd kit](https://github.com/clauderic/dnd-kit) | 29 | — | 29 | 7 个 Vanilla 故事文件无新增。5fb553a 新增 [Nested collections](https://github.com/clauderic/dnd-kit/tree/5fb553ac/apps/stories/stories/react/Sortable/Nested)，跨容器悬停转移值得另测。跳过碰撞故障复现和跟踪面板。 |
| [Recharts](https://recharts.github.io/en-US/examples/) | 60 | — | 60 | 54 个网页出处及 6 个固定版源码。3b9f1d96 与 249d96ab 的 exampleComponents 均为 176 个文件，8 个内容变化。缺失点连接与实时序列待比对，不按配置拆例。 |
| [GSAP](https://demos.gsap.com/explore/) | 40 | — | 40 | 入口页的示例路径返回 404 时改查 Demo Hub。[距离缩放网格](https://demos.gsap.com/demo/proximity-scale-grid) 的 Pen ID 为 zxKyeEm，已收。动态分页未穷尽。 |
| [Anime.js](https://animejs.com/) | 37 | — | 37 | 01b81be 至 271ec67 的 examples 下 81 个文件路径不变，43 个内容变化。未按 API 调整和参数变体拆例，未逐帧复核全部既有动画。 |
| [Motion](https://motion.dev/examples) | 8 | — | 8 | 8 个入口命中。复核 [双击点赞](https://motion.dev/examples/react-tap-double)、复制按钮和 iOS 指针。框架移植合并，双击手势与单击反馈的区别保留为候选。 |
| [60fps](https://60fps.design/snippets) | 16 | — | 16 | 当前页 28 个片段详情链接，另查[双时间卡](https://60fps.design/snippets/paired-time-cards-ruler-drag-interaction)和[片段标尺](https://60fps.design/snippets/clip-length-ruler-countdown-segments-interaction)。原片段未披露确切吸附阈值，不推测联动参数。 |
| [Kubai Icons](https://icons.kubai.design/icons/) | 103 | — | 103 | 相比 40e3339，主图标文件从 979 增至 1,002。复查 passkey。安全密钥与通行密钥可作一组，待比对触发反馈；同轮廓的聊天和邮件图标合并考虑。 |
| [Manim](https://docs.manim.community/en/stable/examples.html) | 16 | — | 16 | 27 个示例锚点中已有 16 个。剩余静态标志和开场跳过，镜头旋转与错觉旋转可作后续对照。 |
| [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | 15 | — | 15 | 16afcb7 至 e2a152c 的 demos 下 15 个目录、154 个文件不变。 |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | 428 | — | 428 | 248 个 demo.html 中 245 个目录直接匹配，双向视差合在 parallax-grid。新增 [mascot-rig](https://github.com/heygen-com/hyperframes/tree/fc8917e7/registry/components/mascot-rig) 含角色素材、六个动作及多角色编排，本轮只核对清单和演示结构，未迁入。 |
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) | 16 | — | 16 | 对照 2638cc8 与 eae3d7f，examples、templates 的 110 个文件相同。一级清单中两条为 .npmignore，另计 12 个模板、2 个作品和本站的 2 个工作流练习。 |
| [Phosphor Icons](https://phosphoricons.com/) | 141 | — | 141 | 2b75f3a 的常规字重含 1,512 个 SVG。保留 140 个六风格图标和幽灵对照，未逐图枚举其他字重。 |
| [OneTake](https://github.com/feitangyuan/onetake) | 3 | — | 3 | 10ca725 与默认分支相同。39 个动作名命中 5 个，已组合为 3 个镜头。跳过单独的转场助手函数。 |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 13 | — | 13 | 439b98a 保持不变。排除辅助目录后 99 个风格命中 13 个，余下 86 个未逐片查看。 |
| [Theatre.js](https://github.com/theatre-js/theatre) | 1 | — | 1 | 6ea82b9 的 8 个 shared 入口中保留目标跟随镜头。跳过编辑器、工具和调试场景。 |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | 3 | — | 3 | 7b91435 的 23 个场景文件已有 3 个。其余含日志、初始化、补间 API 和媒体加载，不按教学步骤计数。 |
| [EffectCraft](https://github.com/storytold/effectcraft) | 37 | — | 37 | 40a9e70 至 fac86c5 的预设 JSON 无变化。23 个转场和 23 个背景全命中，方向与进出预设合并。 |
| [Remotion](https://www.remotion.dev/elements) | 30 | — | 30 | 45 个 Elements 链接命中 22 个，另有文档示例。复查逐字高亮字幕，需单独确认词级时间数据和素材。 |
| [three.js](https://threejs.org/examples/files.json) | 35 | — | 35 | r187 的 621 个文件名到本轮 618 个，新增 18、移除 21。原有 35 项仍命中。复查 LOD、纹理拾取、线段拾取及变换控件。Lucy 模型和网格贴图许可、随机命中稳定性、窄屏吸附操作待核。 |
| [p5.js](https://p5js.org/examples/) | 23 | — | 23 | 79 个示例路径中 23 个命中。复查 Multiple Canvases 和 Snowflakes，前者偏 API，后者与现有粒子运动相近。跳过设备输入与外部视频。 |
| [three.quarks](https://demo.quarks.art/vanilla.html) | 10 | — | 10 | 读取线上选择器和 [main.js](https://github.com/Alchemist0823/three.quarks/blob/9d0445c5949c7da570f412ad7007efecd0357886/packages/quarks.examples/main.js)，14 个场景中已有 10 个。其余涉及性能测试、环境贴图、软粒子与混合模式，未按后端拆分。 |
| [mapcn](https://www.mapcn.dev/docs/dot-map) | 20 | 3 | 23 | 补入四个源码示例，平面两态合并。Styling 的配送范围与区域叠层相近。实时访客看板的地理数据、定时更新和传输依赖待核。 |
| [MicroKit UI](https://microkit.co/) | 46 | 1 | 47 | 57b24c3 至 eda6844 新增 verification-code-field。合并计算组合按钮后 69 个组件全部命中，另保留历史 focus-input。 |
| [3dicons V1](https://3dicons.co/collection/b68cf8-v1) | 10 | — | 10 | 当前页 122 个单图链接。去掉展示角度比较后 10 项均在，另查 Map Pin。角度与材质保留为预设。 |
| [Beautiful UI](https://www.beautifului.dev/) | 21 | — | 21 | 21 项命中。复查 Insight Cards 和 Prompt Bar 注册表，额外依赖 liveline、glimm。外部屏幕素材和凭证表单暂缓。 |
| [Kinetics](https://kinetics.colorion.co/) | 20 | — | 20 | 162 个效果入口中 20 个命中。[Lattice Snap](https://kinetics.colorion.co/effects/lattice-snap/) 与现有吸附练习接近，[Gesture Chord](https://kinetics.colorion.co/effects/gesture-chord/) 的连续按键与超时重置留作候选。 |
| [AnimateIcons](https://animateicons.in/icons/lucide) | 69 | — | 69 | 06faab6 与默认分支相同，Lucide 子目录 999 个 TSX 文件内容未变。跳过框架移植。 |
| [Bencho](https://bencho.dev/) | 29 | 1 | 30 | 2702ce8 至 53e336c 新增 BudgetDonut，已补。公开首页的 212 个区块入口另含 Pro 和依赖素材的预览，未整体迁移。 |
| [Liquid Glass UI](https://liquidglass.onemorethink.dev/) | 39 | — | 39 | 22 个出处命中。476bd84 至 eb79ea7 的 demos 从 54 个 TSX 增至 56 个。两个新轮播位于[开发实验页](https://github.com/bilalgursen/liquid-glass/blob/eb79ea77/src/routes/%7B-%24locale%7D/carousel-lab.tsx)，正式入口 404，保留为候选。 |

## 验收与边界

- 在本机 Chrome 159 中打开构建后的详情页，禁用缓存并拦截外站请求。39 项分别在 1280 × 850 普通布局、详情页全屏、退出后 375 × 667 布局操作，共 117 组。另从英文地址直接进入 39 个窄屏详情页，核对标题、原始出处和首屏加载。两种语言分别搜索 39 次，核对首页、来源目录、XML 以及全部旧路由。两份首页截图均为 2160 × 1440。
- loading.dev 逐项核对官网服务端输出与 0.5.0 生成的 48px 图形和样式。本站保留 32、48、84px 和三档速度，旧案例的中档仍为 56px。动效舞台高 240px。减少动态效果时从暂停开始，实测变速、尺寸、重播、续播、跨循环与回到首帧。比较起始、中间、后段和暂停前后的画面。新增演示仅用本地标记、样式与蒙版。
- Transitions.dev 逐项打开官网桌面和窄屏预览。本站使用双语控件独立实现，舞台高 260px，面板按官网收至 280 × 156px。用姓名首字母代替头像。发现连续点击时增加标签的按钮移出指针范围，改成固定在行末，复测鼠标和键盘连续添加。另测六项减少动态效果模式。
- MicroKit 与 Bencho 使用官方组件，保留英文演示文案。两端核对验证码失败与通过、扇区金额和视角切换。窄屏环图缩放并重排图例。mapcn 沿用本地 Natural Earth 与街网，底图细节有差异。点阵图窄屏嵌入高度从 420px 收至 250px，切换高亮后复位的画布一致。点阵地球和坐标地图高度均为 400px。复制成功和权限拒绝用模拟剪贴板验证。
- 在五个来源另查 182 个旧详情页加载和布局。旧加载器逐项暂停和重播，点列的尺寸以 CSS 设置和非零宽度核对。另测《重构 UI》预约工作台播放与首尾定位。触屏模拟补查移动目录跳转、标签添加和像素动效暂停重播。未测试实体手机、其他浏览器或所有历史案例的完整操作，未做官网逐帧像素对比。
- 扫描脚本按 ID 对照 Transitions.dev 的 studio 与 detail 链接，并用 MicroKit 的 relatedReferences 识别组合按钮。保留预设与片段。同一份快照连续两次运行 `--offline`，50 份 JSON 逐文件相同。双语来源表各有 50 行、合计 2,057 项。`npm run build` 和 `git diff --check` 通过。

---

# 已有来源盘点 · 2026-12-16

从 1,727 个案例增至 2,018 个，增加 291 个，分布在 11 个来源中。来源仍为 46 个参考项目、1 个参考网站和 3 本书。新增项均提供本地演示、出处、双语提示与验收条件。

## 覆盖与取舍

- 读取 47 个线上来源，核对 3 本书的本地章节。除入口外，检查了 33 份 GitHub 文件树快照（含不同版本，均未截断）、组件注册表、官方发布包与重点详情页。
- 对照路由、出处、文件与可见行为。方向、字重、按钮配色及框架移植优先合并。跨来源的图标若能分别演示笔画、字重或运动，可作为不同练习。
- 两次离线复扫使用相同输入，50 份 JSON 逐文件一致。未匹配的链接包含导航和同一案例的参数。表中保留需要额外素材、许可或交互证据的范围。大型图标库、动态分页和付费内容未穷尽。

## 分来源记录

| 来源 | 原有 | 新增 | 当前 | 核查结果及未收录原因 |
| --- | ---: | ---: | ---: | --- |
| 《重构 UI》 | 50 | — | 50 | 核对本地章节与 50 个前后对照。抽检首例播放和首尾定位。 |
| 《写给大家看的设计书》 | 43 | — | 43 | 核对本地章节，未从其他网站扩写书中内容。 |
| 《写给程序员的设计书》 | 43 | — | 43 | 核对本地章节，保留原书组织方式。 |
| [UI Skills Playbook](https://www.ui-skills.com/playbook) | 47 | — | 47 | 47 个 Playbook 出处均命中，站点工具和文档不计入。 |
| [Kill AI Slop](https://killaislop.com/#catalogue) | 35 | — | 35 | 官网 35 个锚点与[源码目录](https://github.com/yetone/kill-ai-slop/blob/f6e2ae32b30443ec7bd0da4da971ee18d8f8ffcb/website/src/data/catalogue.ts)的 35 个 ID 对应。导航、安装和翻译不另计。 |
| [loading.dev](https://loading.dev/) | 40 | — | 40 | 已覆盖目录内 40 个指示器，同一动画的颜色和速度不拆分。 |
| [Transitions.dev](https://transitions.dev/library.html) | 47 | — | 47 | 取出 35 个 studio.html 的 lib 参数对照详情 ID，均已有案例。保留其他既有详情，未把导航页或付费主题计入。 |
| [shadcn/ui](https://ui.shadcn.com/docs/components) | 17 | — | 17 | 查组件索引及 Scroll Area 示例。横向画廊与现有滚动练习相近，图片依赖、不同底层实现不单列。 |
| [Motion Primitives](https://motion-primitives.com/) | 33 | — | 33 | 33 个组件页全部匹配。另查 Morphing Dialog 和 Image Comparison，未把同一机制的不同内容拆开。 |
| [Lucide](https://github.com/lucide-icons/lucide) | 117 | 60 | 177 | 新增 6 组 60 枚，补足辅助输入、设备、绘图、编排、图表和方位。沿用 1.84.0，现为 160 枚图标及 17 个设计练习。上游 2,198 条路径按语义精选。 |
| [Break UI](https://aiforui.dev/skills/break-ui) | 11 | — | 11 | 11 项共用技能入口，样例数据和边界值相近。待独立核对新增数据集。 |
| [Details that make interfaces feel better](https://jakub.kr/writing/details-that-make-interfaces-feel-better) | 8 | — | 8 | 原文 8 节均有对应案例，作者其他文章不在本来源范围。 |
| [Stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow) | 35 | — | 35 | 树中 71 个 index.tsx，按单项交互保留 35 个。整页仿制、集合预览未拆入。 |
| [Utopia](https://utopia.fyi/type/calculator/) | 1 | 3 | 4 | 在字号以外补入[间距](https://utopia.fyi/space/calculator/)、[网格](https://utopia.fyi/grid/calculator/)和 [Clamp](https://utopia.fyi/clamp/calculator/) 三个计算练习。带参数分享地址合并。 |
| [cubic-bezier.com](https://cubic-bezier.com/#.17,.67,.83,.67) | 1 | — | 1 | 单工具，曲线参数和时长用原控件表达。 |
| [Radix Primitives](https://github.com/radix-ui/primitives) | 24 | — | 24 | 22 个入口命中，另核对 Label、Toggle、Slider 等示例。静态排版、工具栏已有的切换和基础滑杆不重复收录。 |
| [Aceternity UI](https://ui.aceternity.com/components) | 10 | — | 10 | 查组件入口及 Grid Zoom Image。图块缩放涉及外部影像，暂未引入新素材。 |
| [Libraries.dev](https://libraries.dev/) | 19 | — | 19 | 复查动态目录和仓库。磁吸位移与 Kinetics 相近，现有图形参数继续在原演示调节。 |
| [React Bits Pro](https://pro.reactbits.dev/) | 16 | — | 16 | 保留 16 个既有入口。跳过付费模板、受限源码和仅有封面的条目。 |
| [Embla Carousel](https://www.embla-carousel.com/docs/examples/predefined) | 26 | — | 26 | 26 个预定义示例均有出处。底层框架切换不改变交互。 |
| [Magic UI](https://magicui.design/docs/components) | 14 | — | 14 | 14 个已收入口均命中。Dock 与 Animated List 等机制与本轮 Bencho 的停靠栏、已有列表反馈有重合。 |
| [dnd kit](https://github.com/clauderic/dnd-kit) | 29 | — | 29 | 检查 7 个原生故事文件。单文件可包含多个场景，保留原有 29 个练习，不按文件数推算遗漏。 |
| [Recharts](https://recharts.github.io/en-US/examples/) | 23 | 37 | 60 | 新增 37 个，包括十字线吸附、双层饼图、误差线、漏斗、桑基及自适应坐标轴。54 个官网链接匹配，另 6 个引用固定版源码。不同框架或同构配色合并。 |
| [GSAP](https://github.com/greensock/GSAP) | 40 | — | 40 | 查看演示入口和仓库。保留 40 个本地案例，跳过相同轨迹的选项对照，动态分页未完整枚举。 |
| [Anime.js](https://github.com/juliangarnier/anime) | 37 | — | 37 | 核对官网和文件树。回调、滚动参数和 API 教程不各占一个案例，未穷举所有组合。 |
| [Motion](https://github.com/motiondivision/motion) | 8 | — | 8 | 复查示例入口、iOS Pointer 与双击预览。跨框架镜像合并，额外预览的复现与分发条件尚待核对。 |
| [60fps](https://60fps.design/snippets) | 16 | — | 16 | 核对片段索引及双时间卡、里程碑标尺等详情。视频参考缺少可确认的吸附和联动边界，未复制视频。 |
| [Kubai Icons](https://icons.kubai.design/icons/) | 103 | — | 103 | 树内 995 条路径，按功能语义保留分层动画精选，线性、双色和同义形状合并。 |
| [Manim](https://docs.manim.community/en/stable/examples.html) | 16 | — | 16 | 现有 16 个出处命中。其余标志、讲解开场和数学渲染需单独评估排版与镜头价值。 |
| [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | 15 | — | 15 | 上游 15 个演示目录对应 15 项。未按画面比例拆分。 |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | 428 | — | 428 | 247 个 demo.html 中 245 个目录直接匹配。parallax-zoom 和 parallax-unzoom 已合在 [parallax-grid](https://ui-lab.wangruofeng007.com/hyperframes/parallax-grid) 里。整套模板另计。 |
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) | 16 | — | 16 | 16 条扫描路径含辅助文件，按工作流判断，未按总数推断已收齐。 |
| [Phosphor Icons](https://phosphoricons.com/) | 101 | 40 | 141 | 新增手势、几何、硬件与仓储 40 枚，各 6 种字重或风格。目录为 140 枚加 1 个幽灵对照，未全量搬运 1,512 个常规字重文件。 |
| [OneTake](https://github.com/feitangyuan/onetake) | 3 | — | 3 | 同一视觉段落可用多个函数。5 个动作名已匹配，其余参数与组合函数未各自成例。 |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 13 | — | 13 | 13 个出处命中。分镜素材和同一故事的片段合并。 |
| [Theatre.js](https://github.com/theatre-js/theatre) | 1 | — | 1 | 8 个 playground 入口，调试项目和编辑环境未作为独立成品。 |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | 3 | — | 3 | 23 个场景文件。保留随机、定位和补间状态等练习，工程环境和 API 测试不拆分。 |
| [EffectCraft](https://github.com/storytold/effectcraft) | 12 | 25 | 37 | 两份官方清单共 46 个预设全部匹配。新增 8 个转场和 17 个背景，最终 14 个转场案例覆盖 23 个预设，另有 23 个背景。 |
| [Remotion](https://www.remotion.dev) | 30 | — | 30 | 22 个 Elements 链接匹配。另查字幕、划线、纸张转场等详情。带外部影像或渲染工程的项目暂缓。 |
| [three.js](https://threejs.org/examples/) | 35 | — | 35 | 文件清单共 621 个入口，保留 35 个交互精选。大量渲染器测试、外部模型与材质依赖未迁移。 |
| [p5.js](https://p5js.org/examples/) | 11 | 12 | 23 | 补 12 项，包括追随插值、斜面反射、群体转向、分形等。用 Canvas 独立实现。跳过传感器、摄像头、音视频资源和纯 API 例子。 |
| [three.quarks](https://demo.quarks.art/) | 10 | — | 10 | 保留 10 组粒子演示。同一场景不按渲染后端拆分，动态场景选择器未穷举。 |
| [mapcn](https://www.mapcn.dev/) | 20 | — | 20 | 20 项可共用文档入口。复查组件树，依赖在线地图服务、路线请求和额外地理数据的示例暂缓。 |
| [MicroKit UI](https://microkit.co/) | 21 | 25 | 46 | 固定版本 68 个组件入口全部匹配。本轮 17 项单独接入，31 个按钮按动作分成 8 组，保留原有下架条目的版本引用。社交外链只演示反馈。 |
| [3dicons V1](https://3dicons.co/collection/b68cf8-v1) | 10 | — | 10 | 核对 V1 目录与单图入口。沿用 10 个各含 3 个视角和 4 种材质的案例，未按视角和材质计数。 |
| [Beautiful UI](https://www.beautifului.dev/) | 16 | 5 | 21 | 补过期审批、代理提问、计划编辑、自动化语句和头像状态。其余预览涉及附加包、外部视频、桌面截图或密钥表单，暂缓。 |
| [Kinetics](https://kinetics.colorion.co/) | 14 | 6 | 20 | 补入旋钮、左滑操作、滑动高亮、验证码、指针读数与展开搜索。其他同类弹簧参数合并，未迁移完整动效库。 |
| [AnimateIcons](https://animateicons.in/) | 10 | 59 | 69 | 核对 Lucide 子目录 999 个 TSX 文件。新增 59 个动作，结合既有 10 项按语义精选。框架、尺寸和颜色不重复计数。 |
| [Bencho](https://bencho.dev/) | 10 | 19 | 29 | 固定版和默认分支同为 2702ce8。新增 19 个控件，共 28 个 MIT 组件和 1 个独立音频练习。额外图片、音频及三维依赖、Pro 内容未移植。 |
| [Liquid Glass UI](https://liquidglass.onemorethink.dev/) | 39 | — | 39 | 22 个出处覆盖多个本地预设。现有 39 个案例继续按组件与交互组织，不按文档、安装方式或主题拆分。 |

## 验收范围

- 构建后从本地详情页打开全部 291 个新案例，检查普通、全屏和 375 像素视口，以及英文窄屏入口。两种语言分别按标题搜索 291 次，校验结果和目录链接。XML 站点地图有 2,018 个案例。首页均显示 50 个来源、2,018 个案例。
- 实测 SVG 的线宽、六种字重、图标重播、图表悬停、审批重试、表单输入、弹簧手势、画布像素变化、转场切换和时间轴回拖。31 个按钮单独触发悬停。检查 7 个涉及共享代码的来源共 270 个新旧详情页，并复测《重构 UI》首例播放、定位和移动目录跳转。
- 修复同名搜索图标与搜索框的打包入口冲突、窄屏图表与 Bencho 画布越界、网格列宽上限和坐标提示裁切。棋盘图案在整周期回到同一帧，改在非整周期采样。点阵与色带复位时按区域比较，容忍浏览器抗锯齿差异。
- 使用桌面 Chrome 模拟窄屏，未覆盖实体手机与全部浏览器。复制反馈使用模拟剪贴板，审批、保存与刷新在本地模拟。Canvas 练习依据公开行为独立实现，未逐像素复刻原渲染器。未对全部历史案例重新做操作验收。

---

# 已有来源盘点 · 2026-12-12

本轮读取 42 个项目的公开入口，前四轮合计另查 12 个 GitHub 文件树。3 本书共 136 项只核对本地目录。首轮从 1,633 项增至 1,641 项，第二轮增至 1,657 项，第三轮增至 1,668 项，第四轮增至 1,679 项，第五轮增至 1,683 项。下表是目录筛查记录，候选仅表示值得继续看，尚未逐一实测所有上游预设。

## 选例规律

更新前有 1,382 个交互类案例，约占 85%。其余 251 项主要用同一任务的前后差异解释设计。小而明确的集合倾向完整收录，大型图库、特效库按不同用途精选。

- 先找操作后的可见结果。同样是拖动，贴边滑动、越界回弹、松手关闭分别回答不同问题。
- 为读者留下可复验的条件。能放慢、暂停、反向尝试或重置，就能观察中间状态和边界。
- 同一行为的颜色、尺寸、速度尽量放进控件。静态图形保留新的语义、层级或材质差异。
- 对照案例尽量只改变一个变量。单个交互优先本地可操作、可复位、有原始出处。仅展示 API 或整套模板的条目优先级较低。

## 逐项目结果

| 上游入口 | 本站案例 | 本轮处理及待核范围 |
| --- | ---: | --- |
| [UI Skills Playbook](https://www.ui-skills.com/playbook) | 47 | 47 条 Playbook 出处均命中。其余站点工具另计。 |
| [Kill AI Slop](https://killaislop.com/#catalogue) | 35 | 35 个目录锚点均命中。跳过导航和安装链接。 |
| [loading.dev](https://loading.dev/) | 40 | 补齐 Braid、Halves、Hexad、Jam。官网 40 个独立指示器与 0.3.9 导出清单、本站 40 项对应。 |
| [Transitions.dev](https://transitions.dev/library.html) | 47 | 入口的 studio.html?lib 参数均有本站 ID。详情页的附加预设待核。 |
| [shadcn/ui](https://ui.shadcn.com/docs/components) | 17 | 候选 Scroll Area。先核对横向滚动和拖动滚动条与现有聊天滚动案例的差异。 |
| [Motion Primitives](https://motion-primitives.com/docs/accordion) | 33 | 33 个组件链接均命中。未逐个展开文档内变体。 |
| [Lucide](https://lucide.dev/icons/) | 117 | 文件树含 2,184 个常规 SVG。保留语义精选，未逐图比较。 |
| [Break UI](https://aiforui.dev/skills/break-ui) | 11 | 多个案例共用技能页，需比对边界数据集，首页链接无法区分。 |
| [Details that make interfaces feel better](https://jakub.kr/writing/details-that-make-interfaces-feel-better) | 8 | 8 个原文章节均命中。其他文章不混入本篇。 |
| [Stageshow](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow) | 35 | 71 个 index.tsx 中已收 35 项。新增 [Dynamic Island](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow/examples/dynamic-island)。其余 36 项包括组件合集和整套应用仿例，需逐项判断。 |
| [Utopia](https://utopia.fyi/type/calculator/) | 1 | 保留字号计算器，预填参数链接合并。空间计算器待独立评估。 |
| [cubic-bezier.com](https://cubic-bezier.com/#.17,.67,.83,.67) | 1 | 单工具，曲线参数共用现有入口。 |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/components/accordion) | 24 | 补入右键菜单、下拉菜单和悬停卡片。右键菜单可在重新打开后核对勾选和单选状态。 |
| [Aceternity UI](https://ui.aceternity.com/components) | 10 | 候选 [Grid Zoom Image](https://ui.aceternity.com/components/grid-zoom-image)，需对照缩放时相邻图块的处理。 |
| [Libraries.dev](https://libraries.dev/) | 19 | 候选 magnetic.html，先与 Kinetics 磁吸按钮对比吸附和释放。 |
| [React Bits Pro](https://pro.reactbits.dev/) | 16 | 首页主要是类别和模板。付费组件未逐一查看，未迁移受限源码。 |
| [Embla Carousel](https://www.embla-carousel.com/docs/examples/predefined) | 26 | 26 个预设锚点均命中。插件文档不重复计数。 |
| [Magic UI](https://magicui.design/docs/components) | 14 | 第三轮补入 4 个文字动效、2 个动态网格，14 个组件页均已匹配。 |
| [dnd kit](https://github.com/clauderic/dnd-kit) | 29 | 本站包含 29 种交互，固定提交与上游 HEAD 一致。一个故事文件可有多个预设，未逐个复测。 |
| [Recharts](https://recharts.github.io/en-US/examples/) | 23 | 补入 8 项。AreaChartWithCustomEvents 主要输出控制台日志，缺少直观反馈，跳过。 |
| [GSAP](https://gsap.com/demos/) | 40 | Cursor Trail 等已有，跳过以 overwrite 模式对比为主的磁吸按钮。画廊分页待核。 |
| [Anime.js](https://animejs.com/) | 37 | 首页含滚动阈值和回调 API 文档，未当作独立动效。待核具体交互预览。 |
| [Motion](https://motion.dev/examples) | 8 | 候选 [iOS Pointer](https://motion.dev/examples/react-ios-pointer)，比较指针形状变化与普通跟随。跨框架版本合并。 |
| [60fps](https://60fps.design/snippets) | 16 | 候选 [双时间卡标尺拖动](https://60fps.design/snippets/paired-time-cards-ruler-drag-interaction)，待确认双值联动和素材使用条件。 |
| [Kubai Icons](https://icons.kubai.design/icons/) | 103 | 主目录有 989 个非下划线开头的 JS 文件。线性与双色变体先按同名合并，未逐图比较。 |
| [Manim](https://docs.manim.community/en/stable/examples.html) | 16 | 第五轮逐项比对画廊 27 个示例锚点，收录 16 个。其余 11 个中，静态标志、渐变图和整段开场暂缓，函数图与三维镜头等仍待核。 |
| [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | 15 | 上游 demos 有 15 个子目录，本站 15 项。未做逐帧版本比对。 |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | 428 | 247 个 demo.html 中 245 个目录名直接匹配，另两个视差缩放示例需按预设核对。其他注册表类型未穷举。 |
| [huashu-motion](https://github.com/alchaincyf/huashu-motion) | 16 | examples 和 templates 共 16 个一级条目，需按模板及工作流分别对照，不能按总数推断齐全。 |
| [Phosphor Icons](https://phosphoricons.com/) | 101 | 常规字重含 1,512 个 SVG。其他字重归同一图标，未逐图比较。 |
| [Remotion](https://www.remotion.dev/elements) | 30 | 用 Elements 目录对比可独立演示的效果，另有 8 个文档转场。 |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | 3 | 23 个场景源文件中选取 random、positioning 和 tweening-save-restore。 |
| [EffectCraft](https://github.com/storytold/effectcraft) | 9 | 23 个转场、23 个背景中分别选取 6 个和 3 个。 |
| [OneTake](https://github.com/feitangyuan/onetake) | 3 | 镜头与景深等 5 个动作组合为 3 个场景。 |
| [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 3 | 99 个风格目录中选取 printed-long-take、tilt-shift 和 flow-field。 |
| [Theatre.js](https://github.com/theatre-js/theatre) | 1 | 8 个 shared 目录下的 App.tsx 中选取 camera。 |
| [three.js](https://threejs.org/examples/files.json) | 35 | 12 月 13 日复核 621 个入口，35 项匹配。两轮补入单点放大、三角面描边、球阵着色、形变混合、目标转向和点阵波浪。 |
| [p5.js](https://p5js.org/examples/) | 11 | 新增 Constrain、Bezier、Map。Linear Interpolation 与现有跟随效果接近，Color Wheel 是静态色相示意，本轮跳过。 |
| [three.quarks](https://demo.quarks.art/) | 10 | 首页仅区分运行环境，未按渲染后端拆分。场景选择器内的预设待核。 |
| [mapcn](https://www.mapcn.dev/docs/clusters) | 20 | 同一文档含多个示例，需按锚点复核 GeoJSON 和地图控件，未按页数计算遗漏。 |
| [MicroKit UI](https://microkit.co/) | 21 | 第二轮新增自动保存、拖放上传、邮箱纠错、输入条件、通知堆叠与键盘排序。第三轮补入 5 个。上游 68 个组件入口中 20 个与本站 ID 对应，48 个待筛。另保留已下架的 focus-input，原链接返回 404，改用原固定版本源码。 |
| [3dicons V1](https://3dicons.co/collection/b68cf8-v1) | 10 | 角度参数合并。新增图形先检查是否有新的材质或空间表达。 |
| [Beautiful UI](https://www.beautifului.dev/) | 16 | 新增选区改写、四种执行记录、流式引用、对话输入、建议卡和流程图。Selection Actions 是对预选段落的改写操作。尚未接入 Sidebar Nav 与 Prompt Bar。 |
| [Kinetics](https://kinetics.colorion.co/) | 14 | 首轮补入滑动关闭，本轮增加矩形框选、拖动聚拢和双轴弹性归中。长按确认与 MicroKit 长按删除相近，未重复收录。 |
| [AnimateIcons](https://animateicons.in/) | 10 | 首页含多框架入口，需进入具体图标核对触发动作，框架版本合并。 |
| [Bencho](https://bencho.dev/) | 10 | 候选 [Swipe Deck](https://bencho.dev/blocks/swipe-deck)，核对下层卡片如何在取消与确认时接替。 |
| [Liquid Glass UI](https://liquidglass.onemorethink.dev/) | 39 | 22 个不同出处命中，多预设共用页面，需按组件样例文件复核。 |

## 首轮验收

在 Chrome 屏蔽站外请求，从构建后的详情页检查 8 个新增案例。桌面、全屏、退出后缩到 375px 共 24 组。加载动画检查变换、暂停和重播，另测减少动态效果及尺寸、速度控件。画布检查指针和方向键引起的图像变化。卡片向右拖 100px 回弹，向左拖 110px 飞出后复位。检查中文来源页、英文搜索和旧预约工作台对照播放。

新增加载动画取自 loading-dev 0.3.9，保留原 36 项标记。画布与卡片按上游公开示例独立实现，补充键盘操作。未做官网与本站的逐帧像素对比，窄屏使用浏览器模拟。下次按 [更新技能](../.agents/skills/ui-lab-sync/SKILL.md) 复查。

## 第二轮深挖与验收

本轮在原目录快照上补查源码、注册表和预设。新增 16 个本地交互案例，四种助手执行记录归到同一条目。来源清单和许可见[来源说明](./sources.md)。

- Stageshow 使用固定版本的 TSX 与 CSS。回放配送活动，核对取餐状态、暂停、逐帧和继续播放。
- MicroKit 使用 47987d2 的组件。检查编辑打断保存、错误提交后重试、输入条件和显隐切换、模拟上传中途移除及重新选择、三条通知逐一关闭、键盘取消排序与重新落位。表单只在本地处理。上传提示为官方演示文案，未接入后端或文件类型校验。
- Beautiful UI 取自官方注册表。检查改写后放弃、四种记录切换、来源展开、发送后分段回复、切换建议再接受、拖动节点后更改口味。修正嵌入后菜单被上一张卡片挡住的问题。AI 文本与操作结果为预设示例。
- Kinetics 按公开演示独立实现。检查反向拖动框选、文件堆叠后的相对位置、双轴读数到达边界并归零。
- 在 Chrome 屏蔽站外请求，逐项验证普通、全屏和退出全屏后缩至 375px 的交互，另查直接打开窄屏的渲染。16 项均核对中文目录、英文搜索与 XML 链接。旧预约工作台对照播放正常。未做真机触控或上游与本地的逐帧像素对比。

## 第三轮 · 文字动效、动态网格和控件反馈

重新扫描 45 个来源。按官方组件名查询 [Magic UI 注册表](https://magicui.design/r/interactive-grid-pattern-demo.json) 的组件和默认演示，保留官方参数，仅转换本地依赖路径。MicroKit 继续使用 [47987d2](https://github.com/henriquegpb/microkit/tree/47987d24f7bba4e6c664b9046ab950164a3a6216/components/interactions)。

| 来源 | 新增案例 | 验收操作 |
| --- | --- | --- |
| Magic UI | HyperText、Text3DFlip | 移入文字，检查乱序字符恢复和逐字立体翻转 |
| Magic UI | WordRotate、SpinningText | 观察词语交替进出和环形文字角度变化 |
| Magic UI | InteractiveGridPattern、AnimatedGridPattern | 对照指针移入移出和自动错峰明暗变化 |
| MicroKit | Skeleton Reveal、Notification Badge Bell | 点击重载后等待资料出现，清空角标后等待下一条通知 |
| MicroKit | Squish Toggle Switch、Expanding Icon Tabs、Hover Glide Cards | 空格按住和释放，方向键移动焦点后确认及取消，跨卡片移动高亮 |

Chrome 屏蔽外站请求，从详情页验证 11 项普通模式、全屏和退出后 375px 窄屏的核心行为，共 33 组。另查来源目录、英文搜索和预约工作台的对照播放。悬停案例用鼠标测试，未验证触屏等价操作。未逐帧比对官网。其他候选中，普通打字动画和同类按钮换色暂缓，主题切换需要单独核对嵌入页面的主题作用范围。

## 第四轮 · 图表联动与浮层操作

- Recharts（3b9f1d96）补入按最近日期联动、柱形多选、折线置顶和正负面积分色。另选时间线、风玫瑰图、瀑布图和箱线图，分别查看起止区间、方向分布、累计变化与离群点。
- Radix 官网（402e749）补入右键菜单、下拉菜单和悬停卡片。检查子菜单进退、重开后的选项状态和指针从头像移到卡片时的延迟关闭。头像使用站内 Radix 图标。

Chrome 屏蔽外站请求，在普通、全屏、375px 窄屏三种布局验证 11 个详情页的核心操作。另查中文目录、英文搜索和站点地图。在窄屏下额外监听二级菜单项的点击事件，确认两种菜单均能点中目标，并可用左右方向键进入和返回。窄屏使用鼠标和键盘，未覆盖真机触控。

## 第五轮 · Manim 的标注与镜头

刷新 42 个项目的公开入口，深入核对 [Manim 画廊](https://docs.manim.community/en/stable/examples.html) 的示例代码。以下四项使用原生 SVG 独立实现，复用站内时间轴，统一为六秒。颜色、构图和节奏适配站内画布。

- [BraceAnnotation](https://docs.manim.community/en/stable/examples.html#braceannotation) 和 [VectorArrow](https://docs.manim.community/en/stable/examples.html#vectorarrow) 的原图是静态示意。本站分别增加端点升降和向量绕原点旋转，便于比较标注位置。
- [RotationUpdater](https://docs.manim.community/en/stable/examples.html#rotationupdater) 保留两个方向各转 2 弧度和结尾停顿。
- [MovingZoomedSceneAround](https://docs.manim.community/en/stable/examples.html#movingzoomedscenearound) 由 TheoremofBeethoven 贡献。局部视窗与原图共享图形，按取景范围裁切，保留展开、变形、放大、下移和收回。

Chrome 在减少动态效果设置下，逐项验证新增 4 项的普通、全屏和退出全屏后 375px 窄屏布局。检查进度键盘操作、暂停、播完和重播，并核对目录、英文搜索、站点地图和预约工作台播放。发现时间轴重播读取空默认值会回到中点，改为记录初始化时的实际值。另回归 8 个已有时间轴案例的普通和全屏播放。未做真机触控或官方视频逐帧对照。

## 2026-12-13 · three.js 指针拾取

刷新 42 个公开来源入口，另核对 3 本书的本地目录。案例从 1,683 增至 1,685 个。此次深入检查 three.js，剩余 590 个未匹配入口未逐项验收。

- [单点放大](https://threejs.org/examples/webgl_interactive_points.html) 使用着色器绘制圆点，移开后还原到初始尺寸。官方示例将移开后的点设为 20，本站恢复为初始值 10，以区别于已有的留迹示例。
- [三角面描边](https://threejs.org/examples/webgl_interactive_buffergeometry.html) 在 5,000 个三角面中选取距离视点最近的命中面。线段拾取暂缓，需先验证随机线段布局下普通窗口和窄屏能否稳定命中。
- 两项复用 r187 和站内 WebGL 画布。Chrome 普通、全屏和 375px 下，减少动态效果时对比命中前、命中时、移出后的画布，六组均发生变化且移出后恢复。另检查恢复旋转、中文目录、英文搜索、预约工作台播放及站点地图。未做真机触控和官网逐帧对照。

## 2026-12-13 · three.js 第二轮

将上轮未匹配的 590 个文件名与[官方清单](https://threejs.org/examples/files.json)重新比对，均仍存在。按前缀分组为 WebGL 278、WebGPU 243、WebXR 27、misc 20、物理 10、CSS3D 5、音频 3、SVG 2、CSS2D 1、游戏 1。文件名初筛覆盖全部入口，源码复核集中在下列候选，未对全部示例逐一运行。

| 官方示例 | 取舍和本地验收方法 |
| --- | --- |
| [instancing_raycast](https://threejs.org/examples/webgl_instancing_raycast.html) | 已收。首次扫过白球时着色，数量从 1000 降为零再恢复后，颜色仍与球一一对应。 |
| [morphtargets](https://threejs.org/examples/webgl_morphtargets.html) | 已收。两个滑杆分别控制球化和扭转，0 到 100 对应官方权重 0 到 1。拖动观察侧面，归零恢复方块。 |
| [math_orientation_transform](https://threejs.org/examples/webgl_math_orientation_transform.html) | 已收。比较平滑转向和直接指向目标，增加手动切换目标，减少动态效果时停用定时换位。 |
| [points_waves](https://threejs.org/examples/webgl_points_waves.html) | 已收。移动指针改变视点高度，观察 50 × 50 个圆点随波高改变大小。减少动态效果时冻结波相。 |
| [raycaster_texture](https://threejs.org/examples/webgl_raycaster_texture.html) | 候选。命中物体后把坐标映射回共享纹理，需核对网格贴图许可和重复、镜像两种映射。 |
| [controls_transform](https://threejs.org/examples/misc_controls_transform.html) | 候选。坐标系切换、按住 Shift 分步吸附及取消拖动有价值，先补齐窄屏操作方案。 |
| [css3d_sprites](https://threejs.org/examples/css3d_sprites.html) | 暂缓。球形与网格重排和已有元素周期表相近，波面视角已有独立示例。 |
| [interactive_lines](https://threejs.org/examples/webgl_interactive_lines.html) | 暂缓。随机线段与近距离移动相机下的命中稳定性仍待验证。 |

本轮增加 4 项，全站 1,689 项。three.js 共 35 项，余下 586 个未匹配入口包含跨渲染后端的变体和技术测试。

Chrome 从详情页验证普通、全屏和 375px 窄屏。检查球阵着色保持、形变叠加与复位、转向模式、波面视角，并复核拖动旋转、减少动态效果、目录、英文搜索与预约工作台播放。点阵在较矮的嵌入画布中按绘图缓冲区高度缩小点径，减少相邻点重叠。未做真机触控与官网逐帧比对。

## 2026-12-13 · 视频制作和视觉动效

新增 2 个参考项目、15 个案例，合计 47 个来源、1,704 个案例。优先检查能改变镜头构图、视觉节奏和文字层次的案例。普通 AI 组件暂缓。HyperFrames 文件树仍为 ce3f9652。

### X 线索

检索 2026-11-13 至 12-13 的视频制作与动画库帖子。以下数值是检索时的原帖快照，按点赞超过 1,000 且观看超过 100,000 筛选，书签另列。热度属于帖子，不能分摊给其中的每个仓库。

| 原帖 | 点赞 | 书签 | 观看 | 收录依据 |
| --- | ---: | ---: | ---: | --- |
| [Florence · 11 月 22 日](https://x.com/flxrnc/status/2124231511499026436) | 5,222 | 13,276 | 625,355 | EffectCraft 有明确的转场时长与遮罩参数。 |
| [Mimo · 11 月 27 日](https://x.com/aura_uniiiii/status/2126107363191234774) | 7,396 | 9,732 | 688,125 | Motion Canvas 适合讲解视频，Remotion 适合镜头编排。 |
| [Dumble · 11 月 29 日](https://x.com/Y0urDumble/status/2126764498581131625) | 3,646 | 7,570 | 297,287 | 再次提到 Motion Canvas、Remotion 和 HyperFrames。 |

### 本地演示与验收

- Motion Canvas 使用固定序列重现随机节奏，缩放图形以适配站内播放器。EffectCraft 保留预设入场时长，增加前后停留，遮罩羽化和镜头缩放为近似表现。
- Remotion 新增全屏转画中画、六四分屏、姓名条、圆柱字幕、流体等高线和上行锯齿。复用已有图片，以 Canvas 绘制，字体、纹理、着色与缓动可能与官方预览不同。
- Chrome 屏蔽外站请求，在普通、全屏与退出全屏后 375px 三种布局分别播放一轮，验证暂停、键盘定位、回到首帧及画布变化。检查双语入口、目录、英文搜索、预约工作台播放和站点地图。未逐帧对比原生引擎，也未实测真机触控。

## 2026-12-13 · 连续运镜与动态背景

新增 3 个参考项目、10 个案例，共 50 个来源、1,714 个案例。复核上游文件树、核心动作和风格说明，未逐一观看全部影片。

- [OneTake 镜头表](https://github.com/feitangyuan/onetake/blob/10ca725efa17697e31fd48394df0921b18509d97/references/motion-library.md#L77) 的分层视差与景深组合为招牌拉焦，甩镜与余震组合为列车停靠。穿框使用对数尺度推进。
- [Lemo-Opuscar 风格库](https://github.com/lemomo-ai/lemo-opuscar/tree/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles) 采用本站虚构场景，流线为示意。未采用需要实测点云数据的 LiDAR 影片，桌面穿梭的连续推进与本轮穿框有重叠。
- [Theatre.js 相机示例](https://github.com/theatre-js/theatre/blob/6ea82b938ea49609489f6377ded693ccc6ee8f5b/packages/playground/src/shared/camera/App.tsx) 提供锁定目标的思路。本站自行设计轨道、灯光及主体，不包含编辑器。
- [EffectCraft 背景预设](https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json) 的 auroraVeil、magmaFlow、waterCaustics 使用本地生成的光柱和波场近似，未复刻原引擎的噪声算法。

Chrome 在屏蔽外站请求、启用减少动态效果时，从详情页手动播放，检查普通、全屏和 375px 退出全屏后的布局、暂停、键盘定位、循环与首帧复位。移轴镜头曾在回拖后出现细微像素差异，改为每帧清空并补全背景，三种模式下回拖后的画布均与起始画布一致。另查首页入口、中文目录、英文搜索、站点地图和预约工作台播放。未覆盖真机触控和官方影片逐帧比对。

## 2026-12-13 · 影像风格与背景补录

从 1,714 增至 1,721 个案例，来源仍为 50 个。按目录筛选，未逐一播放其余候选。

- [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar/tree/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles) 从 96 个未匹配目录中补入 hologram-hud、firefly-pointillism、double-exposure、glass-product 和 kino-montage。本站以原创线框、4,200 个光点、鲸影港湾、玻璃层和工业剪影展示动作。玻璃采用二维高光近似，蒙太奇用图形代替档案影片。余 91 项中，热成像和剪纸立体书可再评估。
- [EffectCraft](https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json) 从 37 个未匹配预设中补入 mirroredSilk 与 crystalFacets，以镜像曲线和三角网格独立演示。余 35 项中暂跳过方向变化和逆向擦除，散景漂移留作候选。

同一快照复查分别命中 8 和 11 项。Chrome 屏蔽外站请求并启用减少动态效果，逐项检查普通、全屏和 375px 窄屏的播放循环、暂停、进度定位、首帧复位及中段画面。另查双语首页、中文目录、英文搜索、预约工作台和站点地图。未在触屏真机上测试，也未做上游逐帧比对。

## 2026-12-13 · 电影片头与摄影效果

从 1,721 增至 1,727 个案例。沿用上一轮目录快照，核对七个指定方向的风格说明或预设，收录六项。

- [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar/tree/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles) 新增 spy-titles、satellite-briefing、neon-tubes、thermal-camera、paper-popup。原创片名与剪影，虚构灌溉农田，逐帧切换灯管并映入水面，模拟温度场同时驱动色彩和读数，分层纸景绕折线立起。无实拍、真实测量或音轨。已有示波器轨迹，暂跳过 oscilloscope-math。快照匹配 13 项，余 86 项。
- [EffectCraft](https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L190) 新增 bokehDrift，使用六路位置表达式和本地径向渐变近似羽化。匹配 12 项，余 34 项。

Chrome 屏蔽站外请求并开启减少动态效果，检查普通、全屏和 375px 视口的循环、暂停、键盘定位和首帧复位。缩小农田变焦倍率并提前片名入场后复测。散景页面在重建期间出现一次 404，构建结束后重新检查。另查双语首页、中文目录、英文搜索、站点地图和预约工作台播放。未测试真机触控。
