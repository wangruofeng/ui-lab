const chinese = new URLSearchParams(location.search).get("lang") !== "en";
document.documentElement.lang = chinese ? "zh-CN" : "en";
const labels = {
  "Adjust a shader on Scroll": "用滚动速度控制着色器",
  "Each image is its own WebGL canvas. GSAP feeds scroll velocity to the shader.": "每张照片在独立的 WebGL 画布中绘制，GSAP 将滚动速度传给着色器。",
  "scroll down": "向下滚动",
  "end": "结束",
  "Scroll to see the before/after": "滚动查看前后对比",
  "before": "变化前",
  "after": "变化后",
  "Animated Sections": "章节切换",
  "Original Inspiration": "原始灵感",
  "Add Box": "新增方块",
  "Shuffle": "打乱顺序",
  "Item": "项目",
  "Here is some content": "示例正文",
  "Scroll down for the Gallery": "向下滚动进入相册",
  "That's it!": "相册结束",
  "Looped \"Scrolling\"": "循环滚动",
  "Section Transitions": "章节切换",
  "Scroll up or down": "向上或向下滚动",
  "Prev": "上一张",
  "Next": "下一项",
  "Header": "页头",
  "Layered pinning with infinite looping": "循环叠放固定面板",
  "Use pinning to layer panels on top of each other as you scroll.": "向下滚动，让各个面板依次叠放。",
  "Section 1": "第 1 节",
  "Section 2": "第 2 节",
  "Section 3": "第 3 节",
  "Section 4": "第 4 节",
  "This section is long with text content and needs to be scrollable within before the next slide comes in.": "这一节的内容超过了一屏。继续向下滚动，读到本节末尾后再进入下一节。",
  "This is the end...": "本节结束……",
  "Explore": "探索",
  "Previous": "上一项",
  "Lines": "整行",
  "Timeline": "时间线",
  "Proximity Scale Grid": "指针距离与图形缩放",
  "Scattered items that scale up based on cursor proximity.": "指针越靠近图形，图形放得越大。",
  "Radius": "感应半径",
  "Max Scale": "最大倍率",
  "Duration": "时长",
  "move cursor over grid": "在网格上移动指针",
  "How it works": "实现方式",
  "Cards are positioned with CSS custom properties (": "卡片通过 CSS 自定义属性（",
  ") for a scattered layout. The": "）分散排列。",
  "captures": "捕获",
  "and computes each card's distance via": "，并用",
  ", mapped through": "计算到每张卡片的距离，再用",
  "into a 0→1 proximity. At the radius edge the scale is 1 — no snap, just a smooth wave. Each card gets a single": "映射到 0 至 1 的接近程度。在感应范围边缘倍率为 1。每张卡片使用一个",
  "with": "，并设置",
  "Core Logic": "核心代码",
  "Easily create a staggered animation of all the elements that enter the viewport around the same time with batch().": "用 batch() 把同时进入视口的图片分组，再让一组内的图片依次显现。",
  "click me": "点击切换",
  "Controls": "控制面板",
  "angle": "角度",
  "and": "和",
  "length": "长度",
  "red": "红色",
  "Replay Slowly": "慢放重播",
  "wiggle your mouse around.": "在画面上移动指针。"
};

if (chinese) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("script, style, pre, code")) continue;
    const key = node.data.trim().replace(/\s+/g, " ");
    if (Object.hasOwn(labels, key)) {
      node.data = node.data.replace(/\S[\s\S]*\S|\S/, labels[key]);
    }
  }

  for (const el of document.querySelectorAll("[aria-label], [title]")) {
    for (const attr of ["aria-label", "title"]) {
      const label = el.getAttribute(attr);
      if (Object.hasOwn(labels, label)) el.setAttribute(attr, labels[label]);
    }
  }
}
