---
version: alpha
name: UI Lab
description: UI 设计案例库的站点界面与共享演示控件
colors:
  page: "#ffffff"
  surface: "#ffffff"
  ink: "#383838"
  muted: "#686868"
  line: "#e8e8e8"
  brand: "#626262"
  brand-soft: "#f5f5f5"
  brand-soft-hover: "#ededed"
  brand-border: "#cecece"
  stage-fill: "#fafafa"
  control-pressed: "#dcdcdf"
  range-fill: "#626262"
  range-rail: "#e8e8e8"
typography:
  body:
    fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", system-ui, sans-serif'
  english-sans:
    fontFamily: '"Inter Latin", "Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  english-mono:
    fontFamily: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
  intro:
    fontSize: 16px
    lineHeight: 1.8
rounded:
  case-card: 14px
spacing:
  page-max-width: 1400px
  header-height: 60px
  control-height: 36px
  icon-stroke-width: 1.5px
  range-track-size: 4px
  range-thumb-size: 12px
components:
  # 页头、主内容和页脚共用的流式横向留白。
  header-content:
    padding: "0 clamp(13px, 3vw, 28px)"
  # 窄屏值对应 max-width: 760px；两个高度均为最小高度。
  header-content-narrow:
    height: 56px
  nav-control-narrow:
    height: 44px
  # 箭头距边框内侧至少 10px，与选项文字至少相隔 8px。
  select-control-arrow:
    size: 6px
  demo-trigger:
    backgroundColor: "#ededee"
    textColor: "{colors.ink}"
    rounded: 999px
  demo-trigger-hover:
    backgroundColor: "#e6e6e8"
  demo-trigger-pressed:
    backgroundColor: "{colors.control-pressed}"
---

## Overview

[English](./design.en.md)

UI Lab 是一个可以动手体验的双语 UI 设计案例库。目录、案例说明和操作区使用白底与中性灰；演示区保留各来源的配色、字体和动效，让读者可以观察原案例的设计差异。

## Colors

页面背景使用 `page`，菜单和浮层使用 `surface`。标题与正文使用 `ink`，说明、数量和辅助标签使用 `muted`。章节卡片、对照面板和提示词面板使用 `stage-fill`，在白色页面上划出内容范围。

目录当前项用 `brand-soft` 铺底。键盘焦点使用可见轮廓，按下或持续选中的演示按钮叠加内侧描边，使焦点和按压可以分别辨认。

## Typography

中文页面继承正文字体栈，汉字优先由苹方或微软雅黑显示。英文页面使用 `english-sans`；英文案例标题优先取本机 Saans Medium，缺字或字体不可用时回退到英文正文栈。英文提示词中的行内代码使用 `english-mono`。

案例标题随视口缩放，下面的简介用较宽的行距。全屏时采用紧凑的标题和说明，使读者在操作控件时仍能就近阅读。

## Layout

- 页头、主内容和页脚共用页面最大宽度和流式侧边距。桌面详情页将目录放在内容左侧；窄屏目录改为浮层，标题和关闭按钮固定在列表上方，仅列表滚动。
- 案例可见容器的左边线对齐「演示 / 提示词」页签组的左边线，右边线对齐全屏按钮的右边线。嵌入式演示由详情页提供这层外边距；检查时以实际可见的卡片或画布为准，卡片内部仍可留白。
- 全屏时，将标题和说明紧贴演示上方。播放、重播和其他独立操作放在控件右上方，退出全屏留在顶部工具栏。演示主体在剩余区域居中；空间不足时让按钮换行、内容滚动。工具栏和内容区为安全区域与滚动条预留相同的横向空间。
- 使用双面板的前后对照在宽屏左右并排，在窄屏按阅读顺序上下排列。使用单个舞台切换状态的案例，将切换控件放在舞台附近。

## Elevation & Depth

用浅灰底区分嵌入页面的内容面板。来源菜单、搜索对话框等浮层使用半透明灰色阴影；模态对话框再配合遮罩区分前后两层。

## Shapes

章节卡片、提示词面板和共享演示外框复用案例卡片圆角。播放、重播和复制使用无边框胶囊按钮。线性图标随文字着色，SVG 与 CSS 绘制的图标共用同一笔画宽度。

## Components

- **首页分类**使用原生单选组，选中项下方显示短线，键盘焦点环与短线分开。窄屏使用短名称，空间不足时换行，所有分类均可直接点选。切换分类时在标题下原位更新来源数和案例数，保持首行卡片位置稳定。
- **下拉选择器**使用原生 select，并由共享的 `select-control` 绘制箭头。主站、嵌入演示和动态生成的面板遵循相同的箭头尺寸与留白，保留原生键盘操作和可见焦点。
- **滑杆**使用原生 range，参数调节和播放进度复用 `app/range-control.css` 与 `app/range-control.js`。独立参数面板加载 `app/range-inputs.js`，播放器在逐帧写入数值后同步填充比例。直接拖动波形或评分时，使用透明输入层承接交互；系统强制配色模式下保留原生控件呈现。
- **演示操作**按案例能力显示。静态案例可保留设备切换；播放、进度和速度只用于有时间轴或可播放内容的案例。按钮本身就是演示对象时，将它保留在演示内容内。
- **提示词面板**高亮展示 Markdown，复制操作使用原始文本，保留换行与格式。
