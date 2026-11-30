function example(id, api, title, tip, criterion) {
  return {
    id, title, tip, criterion,
    searchTerms: `Framer Motion ${api}`,
    reference: `https://motion.dev/examples/react-${id}`,
    kind: "interactive",
    demo: "motion",
    variant: id,
    outline: [],
  };
}

export const motionCollection = {
  id: "motion",
  artwork: { kind: "logo", src: "./assets/source-art/motion.svg" },
  title: "Motion",
  type: "参考项目",
  author: "Motion Division",
  url: "https://github.com/motiondivision/motion",
  description: "拖动方块、切换标签、滚动卡片，观察手势、布局和滚动位置如何驱动动画。",
  categories: [
    { title: "拖动与指针反馈", items: [
      example("drag-constraints", "dragConstraints dragElastic", "拖过边界后回弹", "拖动粉色方块，越过浅色容器的边缘后松手。",
        "方块在容器内跟手移动，拉出边界时位移减小。松手后，整个方块回到边界内。"),
      example("drag-lock-direction", "dragDirectionLock onDirectionLock", "用起手方向锁定拖动轴", "从十字线中心横向起拖，再尝试往上拖。松手后改为纵向起拖。",
        "起手方向决定本次拖动轴，对应虚线变亮。换方向不会切轴，松手后方块弹回交点。"),
      example("use-transform", "useMotionValue useTransform pathLength", "用拖动距离画出勾和叉", "把白色卡片往右拉，再向左拉，比较符号的笔画和背景色。",
        "右拉逐渐画出勾，左拉分两笔画出叉。背景随位移变色，松手后卡片回到中央。"),
      example("follow-pointer-with-spring", "useSpring", "让圆点弹性追随指针", "在画布内快速移动指针，再停住，观察圆点经过指针位置后的轨迹。",
        "圆点滞后于移动的指针。指针停住后，圆点越过目标并往返摆动，幅度逐渐减小。"),
      example("keyframes-wildcards", "whileHover keyframes", "从当前大小接续悬停动画", "将指针移入青色方块。趁它还在放大时移开，再立即移回。",
        "持续悬停会先轻微放大再加速长到原尺寸的 1.6 倍。中途移出再移回时，从当时的大小接续。"),
    ] },
    { title: "布局与进出场", items: [
      example("layout-animation", "layout spring", "让开关滑块在两端间移动", "点按紫色开关，或用 Tab 聚焦后按空格。观察滑块如何停在另一端。",
        "滑块从一端滑到另一端，保持圆形并在末端轻轻回弹。再次触发可返回原位。"),
      example("shared-layout-animation", "layoutId AnimatePresence", "让下划线跟随所选标签", "依次选择番茄、生菜和奶酪标签，对照下划线与食材图案的切换。",
        "同一条下划线滑到新标签下方。旧图案向上淡出后，新图案从下方淡入。"),
      example("animate-presence-modes", "AnimatePresence sync wait popLayout", "并排比较三种进出场时序", "点击切换按钮，同时观察 sync、wait 和 popLayout 三列图标。",
        "sync 列的新旧图标同时占位，wait 列等旧图标退出后再进入，popLayout 列的退出图标立即让出布局位置。"),
    ] },
    { title: "滚动进度", items: [
      example("scroll-container", "useScroll scrollXProgress maskImage", "用边缘渐隐提示横向列表还能滚动", "横向滚动色块列表，观察圆环进度与两端的渐隐。到达末尾后往回滚。",
        "圆环随横向滚动逐渐填满。起点只有右缘渐隐，中段两侧渐隐，到终点只剩左缘渐隐。"),
      example("scroll-track-element-in-viewport", "useScroll scrollYProgress offset", "分别追踪每张卡片的滚动进度", "在演示内上下滚动，让虚线卡片依次穿过视口，观察每张卡片左侧的圆环。",
        "每个圆环只跟随自己的卡片。从卡片底边对齐视口底部到顶边对齐视口顶部，圆环由空变满，反向滚动会回退。"),
    ] },
  ],
};
