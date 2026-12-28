export const collection = {
  "id": "motion-canvas",
  "title": "Motion Canvas",
  "author": "Motion Canvas",
  "type": "参考项目",
  "url": "https://github.com/motion-canvas/motion-canvas",
  "description": "逐帧查看界面过渡、代码和公式动画，拆解视差与光照合成。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/motion-canvas.svg"
  },
  "categories": [
    {
      "title": "讲解动画",
      "items": [
        {
          "id": "random",
          "title": "让四十根柱子错峰起伏",
          "tip": "看红点从左到右变成金色长条，比较三轮波峰的高度。",
          "criterion": "相邻柱子间隔 0.04 秒启动，每根用半秒升高、半秒还原。回拖到同一帧，高度不变。",
          "reference": "https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/examples/src/scenes/random.tsx",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "motion-canvas/random"
        },
        {
          "id": "positioning",
          "title": "让坐标网格跟着镜头变换",
          "tip": "跟随白点，观察箭头和网格依次平移、转动和放大。",
          "criterion": "网格旋转 30° 后间距加倍，白点大小保持不变。最后角度与间距一起复原。",
          "reference": "https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/examples/src/scenes/positioning.tsx",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "motion-canvas/positioning"
        },
        {
          "id": "tweening-save-restore",
          "title": "把位移和缩放逐级倒放",
          "tip": "在三秒处暂停，再逐秒观察圆点的大小与落点。",
          "criterion": "圆点向右、向下、再向右。后半程按相反顺序同时恢复每一步的位置和大小。",
          "reference": "https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/examples/src/scenes/tweening-save-restore.tsx",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "motion-canvas/tweening-save-restore"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "Motion Canvas",
  "Scrub through UI transitions, code edits, formulas, parallax and lighting.",
  [
    "Explainer animation"
  ]
];

export const copyEn = {
  "random": {
    "title": "Stagger forty pulses",
    "tip": "Compare the heights of the gold bars across three passes.",
    "criterion": "Bars start 40 ms apart, rise for half a second and return in another half second. Scrubbing back reproduces each peak."
  },
  "positioning": {
    "title": "Transform a coordinate grid",
    "tip": "Track the white origin as the axes slide, turn and grow.",
    "criterion": "The grid rotates 30 degrees and doubles its spacing. The origin stays the same size as rotation and spacing reset together."
  },
  "tweening-save-restore": {
    "title": "Rewind nested animation states",
    "tip": "Pause at three seconds and compare the position and size at each second.",
    "criterion": "The dot moves right, down and right again. It then restores position and size together in reverse order."
  }
};

// Official scenes are built with Motion Canvas 3.17.2.
const scenes = [
  ["homepage", "蓝圆的缩放与下移", "Homepage circle", "蓝圆放大后停顿，再缩小下移，最后变绿。", "Watch the blue circle grow, pause, shrink and move down before turning green."],
  ["quickstart", "移动中变色", "Quickstart", "圆点向右移动时由红变黄，回到左侧时恢复红色。", "Follow the dot from red to gold and back on its return trip."],
  ["components", "开关滑块", "Switch component", "观察白色滑块怎样与轨道底色同步切换。", "Watch the thumb move as the track changes color."],
  ["layout", "弹性分栏", "Flexible columns", "跟踪红色区域中心的白点，观察列宽与行高依次变化。", "Track the white dot while columns and rows resize in sequence."],
  ["layout-group", "成组淡入淡出", "Grouped opacity", "上方两个矩形同时淡出再恢复，底部矩形保持不变。", "The upper two rectangles fade together while the bottom one stays opaque."],
  ["node-signal", "半径与面积联动", "Radius and area", "拖动进度，比较半径与面积读数变化的速度。", "Scrub to compare the rates of change of radius and area."],
  ["media-image", "标志旋转与缩放", "Image transforms", "标志转过四分之一圈并放大，再回到初始角度。", "Watch the logo enlarge during a quarter turn and return to its original angle."],
  ["media-video", "视频画面推拉", "Video zoom", "比较画面播放时放大和缩小的取景范围。", "Compare the crop as the playing video zooms in and back out."],
  ["transitions", "双场景推入", "Slide transition", "观察第二幕从侧边推入，再变回第一幕的文字与颜色。", "Watch the second scene slide in and return to the first title and color."],
  ["presentation", "幻灯片标题过渡", "Slide titles", "比较四个标题的背景宽度、颜色与摆动幅度。", "Compare the width, color and tilt behind the four titles."],
  ["tweening-linear", "匀速平移", "Linear motion", "每隔半秒暂停，比较圆点移动的距离。", "Pause every half second and compare equal travel distances."],
  ["tweening-cubic", "缓入缓出", "Cubic easing", "比较起点、中段和终点的速度变化。", "Compare the slow ends with the faster middle."],
  ["tweening-color", "红黄渐变", "Color interpolation", "圆点保持原位，颜色从红色平滑过渡到金色。", "The stationary dot eases from red to gold."],
  ["tweening-vector", "圆弧路径", "Arc interpolation", "观察圆点从左下到右上时偏离直线的距离。", "Follow the arc from lower left to upper right."],
  ["tweening-spring", "弹簧往返", "Spring motion", "对照去程的弹跳与回程的平稳收尾。", "Compare the outgoing bounce with the smoother return."],
  ["tweening-visualiser", "回弹曲线", "Bounce visualizer", "沿网格追踪运动点，比较每次回弹的高度。", "Track the point across the grid and compare bounce heights."],
  ["code", "半径计算与代码高亮", "Animated code selection", "跟踪同名变量的选区，再观察半径和计算结果同步更新。", "Follow matching selections as radius and area update together."],
  ["code-block", "逐段改写代码", "Code edits", "观察布尔值、变量名和赋值片段如何插入、替换和移除。", "Follow insertions, replacements and deletions in a variable declaration."],
  ["tex", "二次公式变形", "Formula morphing", "观察二次式各项增删和换位时，哪些符号保持连续。", "Track terms as they appear, reorder and disappear in a quadratic expression."],
  ["asset-code", "代码与数据", "Could This Asset Be Code", "片头选段。观察代码和二进制图形如何交换位置并改变形状。", "Opening excerpt. Watch code and binary data swap places and change shape."],
  ["anniversary", "一周年提交时间线", "One Year of Motion Canvas", "片头选段。对照提交记录和编辑器画面从旧版到新版的变化。", "Opening excerpt. Compare the commit history with the evolving editor."],
  ["smooth-parallax", "分层视差", "Smooth Parallax", "图层选段。比较不同景深的移动比例，观察反向移动。", "Layers excerpt. Compare motion ratios across depth planes and watch a layer reverse."],
  ["open-source", "信号网络", "Motion Canvas is now Open Source!", "信号选段。观察散点连接成网络，再追踪圆形和方块的联动。", "Signals excerpt. Watch dots form a network and follow the linked circle and square."],
  ["deferred-lighting", "光照合成", "Deferred Lights", "基础光照选段。比较左右光源分别叠加与合并后的效果。", "Lighting excerpt. Compare left and right light contributions with the combined result."],
  ["logo", "星形标志循环", "Motion Canvas Logo", "观察白色星形转一圈时，彩色轨迹各自循环几次。", "Count the trail cycles during one full turn of the white star."],
];
const repository = "https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/";
const gallery = {
  "asset-code": "asset-code/src/scenes/intro.tsx",
  anniversary: "anniversary/src/scenes/intro.tsx",
  "smooth-parallax": "smooth-parallax/src/scenes/layers.tsx",
  "open-source": "motion-canvas/src/scenes/signals.tsx",
  "deferred-lighting": "deferred-lighting/src/scenes/lightBasics.tsx",
  logo: "logo/src/scenes/logo.tsx",
};
const entries = scenes.map(([id,title,name,tip,english]) => {
  const reference = gallery[id]
    ? "https://github.com/motion-canvas/examples/blob/master/examples/" + gallery[id]
    : repository + (id === "homepage" ? "docs/src/components/Homepage/Features.tsx"
      : id === "transitions" ? "examples/src/transitions.ts" : "examples/src/scenes/" + id + ".tsx");
  copyEn[id] = {title:name,tip:english,criterion:english};
  return {id,title,tip,criterion:tip,reference,outline:[],kind:"interactive",demo:"embedded-case",variant:"motion-canvas/projects/"+id};
});
for (const [title,english,start,end] of [
  ["首页与界面动画","Homepage and UI",0,10],
  ["补间与回弹","Tweening and springs",10,16],
  ["代码与公式","Code and formulas",16,19],
  ["官方作品","Official examples",19,25],
]) {
  collection.categories.push({title,items:entries.slice(start,end)});
  sourceEn[2].push(english);
}
