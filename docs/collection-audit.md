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
