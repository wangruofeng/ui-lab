const source = "https://ui.aceternity.com/components";

function example(id, title, tip, criterion, reference = `${source}/${id}`) {
  const localExercise = ["compare", "direction-aware-hover", "lens"].includes(id);
  return {
    id,
    title,
    tip,
    criterion,
    reference,
    outline: [],
    kind: localExercise ? "interactive" : "official-reference",
    ...(localExercise ? {
      demo: "embedded-case",
      variant: id === "compare" ? "aceternity-ui" : `aceternity-ui/${id}`,
    } : {}),
  };
}

export const aceternityCollection = {
  id: "aceternity-ui",
  artwork: { kind: "logo", src: "./assets/source-art/aceternity-ui.svg" },
  type: "参考项目",
  title: "Aceternity UI",
  author: "Aceternity UI",
  description: "在图片中比较和放大细节，观察卡片如何响应进入方向，以及金额如何逐位横滚。",
  url: source,
  categories: [
    {
      title: "图像交互",
      items: [
        example(
          "compare", "Compare · 移动分界线，对照两张图片",
          "在同一画框里用悬停、拖动和自动播放揭示两张图片的差异。",
          "保持两层图片对齐。分别检查指针悬停、按住拖动和自动播放时分界线的位置。",
        ),
        example(
          "compare-slider", "Compare Slider · 拖弯两幅网页间的分界线",
          "左右拖动滑块，对照两张落地页截图。快速改变方向，观察分界线弯曲、画面错色和粒子飞散。",
          "松手后分界线回直，截图恢复清晰。方向键可调整位置，减少动态效果时保留静态对照。",
          "https://ui.aceternity.com/interactions/compare-slider",
        ),
        example(
          "lens", "Lens · 移动放大镜，查看照片细节",
          "将镜片沿山脊移动，观察放大区域与原图的位置如何对应。",
          "移动镜片时，镜片中心应始终对应原图的同一点。检查画面边缘、键盘操作和触屏操作。",
        ),
        example(
          "liquid-carousel", "Liquid Carousel · 液态图片轮播",
          "点击、左右滑动或使用方向键切换照片，观察上一张图片的边缘如何起伏、拉开并分离出液滴。",
          "前进和返回的流动方向相反。快速切换后核对标题与图片一致，减少动态效果时直接切换。",
          "https://ui.aceternity.com/interactions/liquid-carousel",
        ),
        example(
          "direction-aware-hover", "Direction Aware Hover · 从不同方向移入图片卡片",
          "分别从卡片的上、下、左、右移入和移出指针，观察图片与说明层的运动方向。",
          "从不同边缘进出时，反馈方向应与指针路径对应。触屏和键盘也应能查看说明。",
        ),
      ],
    },
    {
      title: "文字交互",
      items: [
        example(
          "speed-counter", "Speed Counter · 逐位横滚的金额",
          "点击「换个数字」，观察每位数字横向滚动，速度越快，拖影越明显。",
          "货币符号和分隔符保持清晰。连续切换后，金额应停在最新值；启用减少动态效果时直接显示新值。",
          "https://ui.aceternity.com/interactions/speed-counter",
        ),
        example(
          "direction-aware-selection", "Direction Aware Selection · 行内链接的方向感知选框",
          "分别移入图标和单词，观察选框和尺寸标签。Tab 切换链接，左右方向键切换选区。触屏轻点预览，再点同一处打开链接。",
          "选框只包围当前图标或单词，悬停文字时图标保持灰度，换行或改变宽度后尺寸读数仍准确。检查四个进入方向、键盘焦点和减少动态效果。",
          "https://ui.aceternity.com/interactions/direction-aware-selection",
        ),
      ],
    },
    {
      title: "品牌标识展示",
      items: [
        example(
          "logo-clouds", "Logo Clouds · 品牌标识墙的七种展示方式",
          "切换单行、多行、替换、模糊、聚光灯、循环滚动和翻转示例，观察标识的排列与切换方式。",
          "核对七种展示方式。连续切换时只运行当前示例，窄屏下检查标识对齐，并验证键盘操作与减少动态效果。",
          "https://ui.aceternity.com/blocks/logo-clouds",
        ),
      ],
    },
    {
      title: "行动号召区",
      items: [
        example(
          "cta-sections", "CTA Sections · 七种行动号召区布局",
          "切换七种布局，比较渐变、图库、网格和人物头像如何引导视线到行动按钮。",
          "用键盘切换布局并聚焦按钮。查看窄屏下文案、图片与按钮的排列，悬停或聚焦头像查看人物信息。",
          "https://ui.aceternity.com/blocks/cta-sections",
        ),
      ],
    },
    {
      title: "团队展示",
      items: [
        example(
          "team-sections", "Team Sections · 五种团队介绍布局",
          "拖动团队相册里的照片，再切换到成员卡和头像名册，对照同屏能读到多少人物信息。",
          "检查照片拖动与松手后的反馈、成员卡的入场顺序，以及缩窄窗口时头像和简介的排列。启用减少动态效果后，成员资料应可直接阅读。",
          "https://ui.aceternity.com/blocks/team-sections",
        ),
      ],
    },
  ],
};
