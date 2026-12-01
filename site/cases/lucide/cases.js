import { iconGroups } from "./icon-catalog.js";

const guide = "https://lucide.dev/contribute/icons/design-principles";

function example(id, title, tip, criterion, reference) {
  return { id, title, tip, criterion, reference, kind: "interactive", demo: "lucide", variant: id, outline: [] };
}

export const lucideCollection = {
  id: "lucide", title: "Lucide", type: "参考项目", author: "Lucide",
  artwork: { kind: "logo", src: "./assets/source-art/lucide.svg" },
  url: "https://github.com/lucide-icons/lucide",
  description: "按用途浏览 100 枚常用图标，调整线宽和尺寸，或在设计练习中检查像素对齐、图标组合与评分。",
  categories: [{ title: "线性图标设计", items: [
    example("stroke-scaling", "图标放大，线条要不要一起变粗？", "把相机从 24px 放大到 48px，再切换固定线宽。", "线宽设为 2px 时，48px 相机的默认笔画宽 4px，开启固定线宽后宽 2px。", "https://lucide.dev/icons/camera"),
    example("spacing-probe", "用一颗 2px 圆点检查图标留白", "在放大图中拖动圆点到两条笔画之间，也可用方向键移动。", "直径 2px 的圆点应能放入 2px 间隙；将间隙缩小到 1px 后观察重叠。", guide + "#_8-keep-at-least-2-pixels-between-elements"),
    example("visual-weight", "线宽相同，为什么一个图标显得更重？", "对照圆形、方形和计算器，切换模糊视图，观察笔画密集处形成的暗块。", "三枚图标保持相同尺寸和线宽，切换模糊时保持位置，检查计算器按键区的密度。", guide + "#_9-aim-for-consistent-visual-weight"),
  ] }, { title: "路径与像素网格", items: [
    example("stroke-placement", "同一条路径，描边放在哪一侧？", "以橙色虚线为基准，切换居中、内侧和外侧描边，对照圆环的内外径。", "保持 2px 线宽和 14px 参考直径，三种模式下的外径依次为 16、14、18px。", guide + "#_6-use-centered-strokes"),
    example("curve-tangent", "让两段曲线平滑相接", "调节右侧控制点，让两条虚线在接点处连成直线，再观察原尺寸曲线。", "高度为 11px 时两侧切线对齐，接点平滑；调高或调低会形成折痕。", guide + "#_12-use-smooth-simple-curves"),
    example("corner-radius", "按图形尺寸选择圆角半径", "切换直角、统一圆角和按尺寸设置圆角，比较大小矩形的轮廓。", "按尺寸设置时，大矩形半径为 2px，小矩形为 1px；统一设置时均为 2px。", guide + "#_7-use-consistent-corner-radii"),
    example("pixel-grid", "半像素偏移怎样影响清晰度？", "水平移动一根 2px 竖线，在原尺寸和放大图中观察两侧边缘。", "偏移 0.5px 时，两侧各出现一列半覆盖像素；偏移 1px 时边缘恢复清晰。", guide + "#_13-design-for-the-pixel-grid"),
    example("stroke-endings", "分别调整笔画的端点和连接处", "切换端点形状，再改变顶部折角的连接方式，观察同一条开放路径。", "端点选项只改变两端，连接选项只改变顶部折角。", guide + "#_4-use-round-line-joins"),
    example("canvas-safe-zone", "画布边缘会裁掉多少笔画？", "在 24px 画布内扩大圆形，比较笔画外缘与画布边界的距离。", "2px 线宽下，半径 10px 留出 1px；半径 12px 时四侧各裁掉 1px。", guide + "#_2-keep-a-1-pixel-safe-zone"),
  ] }, { title: "图标组合与评分", items: [
    example("file-type-label", "把文件类型排进图标", "将 JS 改成 PDF 或 HTML，对照 48px 和 24px 下的文件类型文字。", "长标签缩小以保留左右留白；清空标签时仅显示文件轮廓。", "https://lucide.dev/guide/react/advanced/combining-icons#example-with-text-element"),
    example("unread-mail", "在信封上显示未读标记", "切换未读状态，观察信封右上角的圆点。", "未读时显示圆点，取消未读后圆点消失，信封保持原位。", "https://lucide.dev/guide/react/advanced/combining-icons#example-with-notification-badge"),
    example("scan-portrait", "在扫描框中定位人像", "拖动框内人像，或用滑块调整横纵坐标，观察内层图标如何在扫描框内移动。", "坐标 (6, 6) 时人像居中；调节任一轴只改变该方向的位置，外框保持固定。", "https://lucide.dev/guide/react/advanced/combining-icons"),
    example("half-star-rating", "用半颗星显示评分", "点选星星的左半或右半，或用滑块以半分为单位调整评分，对照整星、半星和空余位置。", "2.5 分显示两颗整星和一颗半星，0 分和 5 分时仍保留五个星位。", "https://lucide.dev/guide/react/advanced/filled-icons"),
  ] }, { title: "图标的使用与交付", items: [
    example("find-by-tag", "按用途查找图标，用键盘预览", "输入镜头或 lens 查找相机。上下方向键移动焦点，Enter 打开预览。", "在六个图标样本中，名称和用途均可命中；零结果时显示提示，清空输入恢复列表。", "https://lucide.dev/icons/camera"),
    example("inherit-color", "让图标跟随文字换色", "调整父元素的文字颜色，比较两个收件箱标签的文字和信封描边。", "两个标签文字一起换色，只有使用 currentColor 的信封跟随文字变化。", "https://lucide.dev/guide/react/basics/color#using-parent-elements-text-color-value"),
    example("folder-family", "找出一组文件夹图标共用的轮廓", "在添加、移除和基础文件夹间切换，淡化共用轮廓以检查变化的笔画。", "三种变体使用同一条文件夹路径；添加和移除分别叠加加号与减号。", guide + "#_14-reuse-established-shapes"),
    example("accessible-icon-button", "隐藏文字后，按钮还能被认出来吗？", "切换到纯图标，用 Tab 聚焦收藏按钮、空格切换状态，观察名称与按下状态。", "隐藏文字后按钮仍叫「收藏」，星形图标对辅助技术隐藏，按下状态独立更新。", "https://lucide.dev/guide/react/advanced/accessibility#accessible-icon-buttons"),
  ] }, ...iconGroups.map(({ title, icons }) => ({
    title,
    items: icons.map(([id, name, detail]) => ({
      ...example(id, name, `调节图标尺寸，观察${detail}。开启固定线宽后再放大，对照笔画粗细。`,
        `放大 ${id} 时图形保持居中。固定线宽设为 2px 时，24px 和 48px 两种尺寸的描边均为 2px。`,
        `https://lucide.dev/icons/${id}`),
      variant: "icon-preview",
      thumbnail: `./cases/lucide/icons/${id}.svg`,
    })),
  }))],
};
