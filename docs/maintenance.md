# 开发、构建与演示维护

简体中文 · [English](./maintenance.en.md) · [返回项目首页](../README.md)

## 本地开发

使用 Node.js 和 npm 运行 `npm start`，访问 <http://127.0.0.1:4371/>。

本地服务将收藏写入项目根目录的 `.local/favorites.json`，该目录已被 Git 忽略。旧收藏在首次访问对应浏览器和端口时合并一次。迁移其他端口时，运行 `node scripts/serve.mjs site 4386`（替换为原端口），用原浏览器打开收藏页。线上继续使用浏览器存储。

页头的 EN / ZH 链接可切换当前页面的语言。本地预览将中英文页面地址交给浏览器路由解析。新增来源或案例后，刷新即可直接访问对应地址，无需重启服务。

启动预览和构建时会生成 [XML 站点地图](http://127.0.0.1:4371/sitemap.xml)，其中包含案例的来源、章节、标题、摘要和正式链接。预览运行期间修改案例目录后，可运行 `node scripts/build-sitemap.mjs` 刷新 XML 索引。

## 更新 README 和截图

在仓库根目录运行以下命令，按类型核对两份 README 中的来源数和案例数。对照首页「全部」下的总数和[来源表](./sources.md)中的逐项计数。版本号见 `package.json`。

```sh
node --input-type=module -e '
  import { originalCollections as sources, collectionCases } from "./site/app/library.js";
  for (const type of ["参考项目", "参考网站", "书籍"]) {
    console.log(type, sources.filter(source => source.type === type).length);
  }
  console.log({ sources: sources.length, cases: sources.flatMap(collectionCases).length });
'
```

运行 `npm run build` 和 `npm run preview`，从本地构建预览截图。现有截图使用 1440 × 960 的浏览器视口和 1.5 倍像素比，按 README 中的路径保存为 `docs/images/` 下的 2160 × 1440 WebP 文件。

- 首页（`/`、`/en`）选中「全部」，等待字体、封面和标志加载完成，确认分类名称完整可见。
- 元素周期表（`/three-js/periodic-table`、`/en/three-js/periodic-table`）等待 118 张卡片加载，点击「球体」，在动画结束后截图。

## 项目目录

- [设计规范](../design.md)的 YAML 记录全站共享 token，英文说明引用同一份数值。核对格式可运行 `npx @google/design.md lint design.md`。当前工具的 DTCG 导出包含颜色、排版、圆角和尺寸；组件属性及响应式规则以 Markdown 原文件为准。
- `site/index.html` 是站点入口，`site/app/` 存放全站路由、导航、渲染和公共样式。
- `site/cases/` 按来源组织案例数据、交互代码和专用样式。
- `site/assets/` 存放图片和字体，`site/demos/` 存放随站点分发的演示，`site/licenses/` 存放第三方许可。
- `scripts/` 存放站点校验、构建和演示打包脚本。`vendor-src/` 存放需要单独打包的演示源码。各来源的重建命令见[案例来源](./sources.md)。Magic UI 和共享 React 组件演示复用 shadcn/ui 的依赖。在项目根目录运行 `npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps` 后，用 `node vendor-src/magic-ui/build.mjs` 更新 Magic UI，或用 `node scripts/build-component-examples.mjs` 更新 Bencho、MicroKit UI、Beautiful UI、AnimateIcons 和 mapcn 的组件演示。

## 构建与部署

运行 `npm run build` 校验英文文案、许可索引的本地链接、案例是否声明站内演示和 GSAP 案例清单，并逐项检查 Transitions.dev 的演示标记（须包含本地舞台，不得含 iframe 或指向站外的 src 属性），生成首页加载占位及 XML 站点地图，并将发布文件复制到 `dist/`。随后运行 `npm run preview`，访问 <http://127.0.0.1:4323/> 预览构建产物。

Cloudflare Pages 从 GitHub 的 `main` 分支拉取代码，运行 `npm run build`，并发布 `dist/`。在 Pages 的部署记录中对照 GitHub 提交 SHA，即可确认生产站点使用的版本。来源和案例路径依赖 Cloudflare Pages 的默认单页应用回退，由根目录的 `index.html` 处理。

部署后直接打开并刷新来源页、案例页和 `/sitemap`，确认每个地址显示对应内容。检查 `/sitemap.xml` 中的来源与案例链接也使用路径 URL。旧部署的单页应用回退也可能返回 HTTP 200，需以实际页面内容和 XML 链接为准。

## 添加参考来源

收录前先写出读者能在界面上完成的操作，或能直接比较的设计效果。跳过以演示 API 调用、对比参数或查看调试信息为主要目的的条目，即使示例使用了菜单或按钮。

先阅读 [UI Lab 案例收录技能](../.agents/skills/ui-lab-add/SKILL.md)，再在 `site/app/library.js` 的 `originalCollections` 中登记来源，设置独立 ID、来源链接、介绍和章节。`collections` 按当前语言提供目录。案例 ID 在来源内唯一，可用 `criterion` 声明提示词验收条件。演示可复用 `site/app/scenes.js` 的现有模板，也可按需增加渲染器。

## 路由与目录

首页通过 `category` 参数记录分类，例如 `/?category=interaction` 和 `/en?category=interaction`。分类规则见 [library-home.js](../site/app/library-home.js)。统计时先筛选来源，再汇总这些来源的全部案例。同一来源可属于多个分类。切换语言、刷新或从详情页返回时应保留分类，选择「全部」后应移除该参数。

首页的「键盘快捷键」面板列出可用按键，文案在 `site/app/navigation.js` 的 `shortcuts` 中维护。以触屏为主且不支持悬停的设备隐藏「？」入口，外接键盘仍可使用快捷键。修改案例切换快捷键时，同时核对 `site/app/app.js` 的按键处理，用左右键切换同一来源的相邻案例；全屏时上下键也可切换。验证首尾继续按键时显示边界提示、切换后仍处于全屏，以及滑杆获得焦点时方向键仍可调节数值。

桌面左侧案例目录的章节标题和案例项悬停时使用同一浅灰背景色。当前案例也使用这个背景色，文字沿用普通案例项的颜色和字重。

- 来源页使用 `/来源`，案例页使用 `/来源/案例`，站内地图使用 `/sitemap`。旧的片段路由已退役。合并前的 `/beam` 和 `/orbs` 路径仍能打开 Libraries.dev 目录，旧案例地址按原变体匹配。新增链接使用 `/libraries-dev` 下的现行地址。
- 站内链接通过 `libraryHref()` 生成。XML 站点地图和案例提示词通过 `libraryUrl()` 生成指向正式域名的链接。
- 案例首页与站内地图共用章节卡片布局。每个来源独立分栏，按章节顺序将卡片放入当前最短的列。宽度不足时显示为单列。

## 更新 UI Skills Playbook 演示

本项目随附已打包的演示和 MIT 许可证，日常预览无需安装额外依赖。Playbook 案例按五个主题收录。成员名片弹层（`anchor-popovers-to-triggers`）由本站的 [member-popover.js](../site/cases/ui-skills/member-popover.js) 渲染，点击头像可同步比较两侧弹层的缩放原点。其余案例加载随站打包的上游演示。需要从相邻的 `ui-skills` 源码更新演示时，先安装该仓库的依赖，再在本项目运行 `node scripts/build-playbook.mjs`。重打包前，更新 `site/cases/ui-skills/playbook-cases.js` 中的分类和提示词验收条件。打包会检查分类是否完整覆盖原演示清单。

## 更新 shadcn/ui 演示

更新 Attachment 演示。

```sh
npm ci --prefix vendor-src/shadcn-attachment-src
node vendor-src/shadcn-attachment-src/build.mjs
```

Attachment 使用官方组件和示例。示例内的三张照片按 Unsplash 许可分发。[组件注册表](https://ui.shadcn.com/r/styles/base-rhea/attachment.json) · [官网示例](https://github.com/shadcn-ui/ui/blob/main/apps/v4/examples/base/attachment-demo.tsx) · [Unsplash 许可](https://unsplash.com/license)

更新其余 16 个演示及依赖许可。

```sh
npm ci --prefix vendor-src/shadcn-official-src --legacy-peer-deps
node vendor-src/shadcn-official-src/build.mjs
```

日常预览和构建直接使用打包后的演示。Toast、Slider、Dropdown Menu 和 Sidebar 使用指定上游版本的示例及 Base Nova 注册表组件。[官网示例源码](https://github.com/shadcn-ui/ui/tree/main/apps/v4/examples/base) · [交互柱状图源码](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/charts/chart-bar-interactive.tsx) · [上游 055aa6b](https://github.com/shadcn-ui/ui/tree/055aa6b7837b1808456a24beb4c97a677864aa82/apps/v4/examples/base) · [构建产物](../site/demos/shadcn-official-demo/)

## 更新 Stageshow 演示

收录 35 个官方案例，播放器根据舞台是否有播放脚本显示控制条。静态案例只保留设备宽度切换；有脚本的案例在减少动态效果模式下仍保留播放控件。修改案例的静态属性时，同时核对[加载占位高度](../site/cases/stageshow/preview-size.js)。重新打包需要 Node.js 20.19 或更高版本。[Stageshow 299140f](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow)

```sh
npm ci --prefix vendor-src/stageshow-src
npm run typecheck --prefix vendor-src/stageshow-src
npm run build --prefix vendor-src/stageshow-src
```

[资产声明](../vendor-src/stageshow-src/NOTICE.md) · [Stageshow 及依赖许可证](../site/licenses/stageshow-LICENSE.txt)

## 网站语言

现有路径使用简体中文。英文页面用 `/en` 前缀，例如 `/en/refactoring-ui/feature`。页头链接会切换当前页面的语言。两种语言使用同一组来源与案例 ID，深层路径仍由单页应用回退处理。

英文界面的字体在 `site/app/styles.css` 中按页面语言配置。正文和导航使用本地托管的 Inter，提示词中的代码使用 Roboto Mono。主标题优先使用访客设备上已安装的 Saans Medium，缺少该字体时使用 Inter。

站点静态文案在 `site/index.html` 和 `site/app/locale-shell.js` 中维护。`site/app/library-en.js` 汇总英文来源、章节与案例名称，并合入 `site/app/case-copy-*-en.js` 的英文案例文案。修改已有来源时，沿导入找到原始条目。例如，three.js 在 `site/cases/three-js/cases.js` 中分别以 `sourceEn` 和 `copyEn` 维护英文目录和案例说明。演示文案在对应演示模块中维护。Playbook 内嵌演示通过 `lang=en` 使用原版英文文案。新增或改动案例时补齐两种语言的说明、演示和提示词。构建会检查英文目录、案例元数据和提示词是否仍混有汉字。

## 文档语言

项目文档默认使用简体中文，英文版使用 `.en.md` 后缀。修改文档时同步更新两种语言，新加的文档链接指向对应语言版本。两种语言的 README 首页截图存放在 `docs/images/`。首页统计或布局变动时，从本地构建预览的 `/` 和 `/en` 更新对应截图。
