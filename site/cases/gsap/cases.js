import { additionalCases, groups } from "./catalog.js";
import { demoHub } from "./demo-hub.js";

function example(id, pen, title, tip, criterion) {
  return {
    id,
    title,
    tip,
    criterion,
    searchTerms: demoHub
      .filter(([, sourcePen]) => sourcePen === pen)
      .map(([, , name]) => name)
      .join(" "),
    reference: `https://codepen.io/GreenSock/pen/${pen}`,
    outline: [],
    kind: "interactive",
    demo: "gsap",
    variant: id,
  };
}

const originalCases = {
  timing: [
    example(
      "animation-control",
      "OJLgdyg",
      "在当前位置暂停、续播和倒放",
      "点击 play()，在图形移动到一半时暂停，再试试续播和倒放。",
      "暂停时位置和角度保持不变。续播和倒放从当前帧开始，restart() 从起点播放。",
    ),
    example(
      "staggering",
      "LYdzaoz",
      "从点击位置开始错峰离场",
      "等五个方块出现后点击中间一块。重播后改点最左一块，比较离场顺序。",
      "入场从左到右。离场从点击的方块开始，向两侧依距离先后上移、淡出。",
    ),
    example(
      "radial-menu",
      "gbwvbgQ",
      "调整径向菜单的收起节奏",
      "点击加号展开四个操作，按 Esc 收起。开启 easeReverse 后切换曲线和速度，再试一次。",
      "四个操作沿四分之一圆弧依次弹出。调高收起速度后，收起耗时缩短，展开速度保持一致。",
    ),
  ],
  layout: [
    example(
      "layout-positions",
      "rNMBXxb",
      "在两种定位之间连续移动",
      "点击切换位置，跟随方块从左上角转向右下角的虚线框，再点一次移回。",
      "方块切换 relative 与 absolute 定位时旋转两圈，停下的位置与新的布局位置一致。",
    ),
    example(
      "flexbox-filtering",
      "NWRxarv",
      "筛选颜色时让剩余卡片补位",
      "取消粉色，跟随蓝色和紫色卡片移动，再勾选全部恢复八张卡片。",
      "两张粉色卡片缩小离场，其余六张平滑补位。恢复后八张卡片回到原顺序。",
    ),
  ],
  pointer: [
    example(
      "draggable",
      "yLGqXzZ",
      "比较水平拖动、旋转和惯性",
      "依次拖动三个图形。沿圆弧拨动中间的图形，快速甩动右侧图形后松手。",
      "左侧仅沿水平移动，中间绕中心旋转，右侧在容器内自由移动并在松手后减速停下。",
    ),
  ],
  scroll: [
    example(
      "scroll-progress",
      "XJmPLEw",
      "用滚动进度控制风车旋转",
      "在演示内向下滚动，直到风车进入两条标记之间，再缓慢向上滚回。",
      "触发区内，风车转角与显示进度同步。进度从 0 到 1 时转过一圈，回滚时沿原路径反转。",
    ),
  ],
};

export const gsapCollection = {
  id: "gsap",
  title: "GSAP",
  author: "GreenSock",
  type: "参考项目",
  artwork: { kind: "logo", src: "./assets/source-art/gsap.svg" },
  url: "https://github.com/greensock/GSAP",
  description: "操作时间线、拖动路径锚点、滚动分屏和字符动画，体验 GSAP 官方 Demo Hub 的全部独立演示。",
  categories: groups.map(([group, title]) => ({
    title,
    items: [
      ...(originalCases[group] ?? []),
      ...additionalCases
        .filter((entry) => entry.group === group)
        .map(({ id, pen, zh }) => ({
          ...example(id, pen, ...zh),
          variant: `official/${id}`,
        })),
    ],
  })),
};
