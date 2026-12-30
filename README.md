<div align="center">
  <h1><sup><img src="./site/assets/brand-mark.svg" alt="" width="32" height="32" align="middle"></sup>&nbsp; UI&nbsp;Lab</h1>
  <p><strong>一个可以动手体验的 UI 设计案例库。</strong></p>
  <p>2,661 个案例 · 57 个来源（53 个参考项目、1 个参考网站、3 本书） · v1.2.0</p>
  <p>
    简体中文 · <a href="./README.en.md" lang="en">English</a>
  </p>
  <p>
    <a href="https://ui-lab.wangruofeng007.com/">在线体验</a> ·
    <a href="https://ui-lab.wangruofeng007.com/sitemap.xml">XML 索引</a>
  </p>
  <a href="https://ui-lab.wangruofeng007.com/">
    <img src="./docs/images/ui-lab-home.webp" alt="UI Lab 首页，分类栏选中「全部」，下方按来源展示书籍、项目和网站" width="1000">
  </a>
</div>

## Three.js 官方案例 · 元素周期表

在表格、球体、螺旋和网格之间切换，观察 118 张元素卡片如何移动到新的位置。拖动可以旋转视角。

<a href="https://ui-lab.wangruofeng007.com/three-js/periodic-table">
  <img src="./docs/images/periodic-table.webp" alt="打开元素周期表案例，图中 118 张元素卡片排列成球体" width="1000">
</a>

[在 UI Lab 体验元素周期表](https://ui-lab.wangruofeng007.com/three-js/periodic-table) · [查看 Three.js 官方原版](https://threejs.org/examples/css3d_periodictable.html)

## 功能

- **按分类浏览**　在首页选择[交互与反馈](https://ui-lab.wangruofeng007.com/?category=interaction)等分类，标题下会显示匹配的来源数和这些来源收录的案例总数。选「全部」可清除筛选。
- **全站搜索**　按 `⌘K` 或 `Ctrl+K`，用「对齐」「checkbox」等中英文关键词查找项目和案例。
- **交互演示**　打开[元素周期表](https://ui-lab.wangruofeng007.com/three-js/periodic-table)，从表格切换到球体，再拖动球体查看背面的元素。
- **复制案例提示词**　有站内演示的案例都提供「提示词」页签。复制其中的 Markdown，交给你的 Agent，它就能参照案例里的设计要点修改界面，并按附带的验收条件检查结果。
- **让 Agent 找案例、打磨界面**　安装 `ui-lab-polish` 后，可以直接告诉 Agent：「上传失败后，用户很难找到重试按钮。请在 UI Lab 找一个类似案例，参照它改进上传列表，并附上案例链接。」[Skill 安装步骤](#为-agent-安装-skill)
- **收藏与分享**　在详情页收藏案例，从页头的「收藏」找回；中英文共用收藏。本地预览跨端口和浏览器共享，线上保存在当前浏览器。使用「分享」可分享案例的正式链接。
- **中英文切换**　在页头切换语言，保留当前选中的分类、目录或案例。

## 快速开始

直接打开[在线案例库](https://ui-lab.wangruofeng007.com/)，也可以使用 Node.js 和 npm 在本地运行。

```sh
git clone https://github.com/wangruofeng/ui-lab.git
cd ui-lab
npm start
```

打开 [127.0.0.1:4371](http://127.0.0.1:4371/)。日常预览无需安装 npm 依赖。启动后可以直接打开[站点地图](http://127.0.0.1:4371/sitemap)或[海报重排案例](http://127.0.0.1:4371/non-designers-design-book/easy-design)。

### 为 Agent 安装 Skill

全局安装 `ui-lab-polish` 后，可以在任意项目中让 Agent 检索 UI Lab 案例、打磨界面。运行以下命令并选择要安装到的 Agent。Skills CLI 需要 Node.js 22.20 或更高版本。[安装文档](https://github.com/vercel-labs/skills#install-a-skill)

```sh
npx skills add wangruofeng/ui-lab --skill ui-lab-polish -g
```

`ui-lab-add` 随 UI Lab 仓库提供，用于收录案例。维护演示时，使用同目录的 `ui-lab-case-health` 从详情页检查渲染、交互和全屏表现。

> 在 UI Lab 里找一个适合优化上传失败反馈的案例。

## 更多文档

- [案例来源与素材许可](./docs/sources.md)
- [界面设计规范与设计 token](./design.md)
- [开发、构建与演示维护](./docs/maintenance.md)

原创代码采用 [MIT 许可证](./LICENSE)。第三方素材的使用范围和反馈方式见 [免责声明](./DISCLAIMER.md)。
