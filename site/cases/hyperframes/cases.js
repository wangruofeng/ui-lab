import { sections, groupedSources } from "./catalog/entries.js";

export const collection = {
  "id": "hyperframes",
  "title": "HyperFrames",
  "type": "参考项目",
  "author": "HeyGen",
  "url": "https://github.com/heygen-com/hyperframes",
  "description": "逐帧查看动效组件、转场、图表和完整场景，在同一案例内切换相关预设。",
  "categories": [
    {
      "title": "视差转场",
      "items": [
        {
          "id": "parallax-grid",
          "title": "从卡片网格推近，再拉回全景",
          "tip": "拖动进度，跟踪中心卡片和四周卡片的相对位置。",
          "criterion": "中心卡片铺满画面，外围卡片以不同速度离开。反向拖动或点击「拉回网格」，所有卡片回到原位。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/parallax-zoom/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/parallax-grid",
          "outline": []
        }
      ]
    },
    {
      "title": "界面反馈",
      "items": [
        {
          "id": "number-wheel",
          "title": "滚轮数字逐位就位",
          "tip": "暂停滚动，比较各列数字的当前位置。",
          "criterion": "每个数位沿纵轴滚动，最终对齐为一行读数。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/number-wheel/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/number-wheel",
          "outline": []
        },
        {
          "id": "avatar-group-hover",
          "title": "让重叠头像从中心依次弹起",
          "tip": "暂停在抬起阶段，比较中间和两侧头像的高度。",
          "criterion": "中间头像先抬起，外侧随后跟上；回落时保留原来的叠放顺序。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/avatar-group-hover/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/avatar-group-hover",
          "outline": []
        },
        {
          "id": "chat-thread",
          "title": "让对话气泡给新消息腾出位置",
          "tip": "在输入提示出现时暂停，再追踪下一条消息。",
          "criterion": "新气泡出现时旧消息上移，阅读顺序保持稳定。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/chat-thread/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/chat-thread",
          "outline": []
        },
        {
          "id": "shimmer-sweep",
          "title": "让一束高光扫过文字与徽标",
          "tip": "在亮带经过主体时暂停，观察高光边缘。",
          "criterion": "亮带横向扫过可见内容，主体的几何位置保持稳定。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/shimmer-sweep/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/shimmer-sweep",
          "outline": []
        }
      ]
    },
    {
      "title": "运动与转场",
      "items": [
        {
          "id": "arc-motion-path",
          "title": "让元素沿弧线抵达目标",
          "tip": "沿时间轴跟随运动主体，观察路径的弯曲方向。",
          "criterion": "轨迹在起点和终点之间连续弯曲，倒拖时沿原路返回。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/arc-motion-path/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/arc-motion-path",
          "outline": []
        },
        {
          "id": "motion-blur",
          "title": "比较不同速度下的运动模糊",
          "tip": "暂停在多行物体同时移动的时刻，比较拖影长度。",
          "criterion": "同一位移用时越短，快速运动阶段的拖影越明显。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/motion-blur/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/motion-blur",
          "outline": []
        },
        {
          "id": "grid-pixelate-wipe",
          "title": "用像素网格遮住场景切换",
          "tip": "在网格最密时往返拖动，定位底层画面替换的瞬间。",
          "criterion": "网格先覆盖旧画面，再释放出下一画面。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/grid-pixelate-wipe/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/grid-pixelate-wipe",
          "outline": []
        },
        {
          "id": "confetti",
          "title": "观察礼花粒子的抛射与散落",
          "tip": "暂停在爆发和下落阶段，比较粒子的方向与分布。",
          "criterion": "粒子从集中到分散，旋转散落的节奏各不相同。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/confetti/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/confetti",
          "outline": []
        },
        {
          "id": "camera-shake",
          "title": "从画面震动中辨认稳定参照",
          "tip": "拖动查看震动的幅度与方向。",
          "criterion": "主体整体抖动，画面内各部分保持相对位置。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/camera-shake/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/camera-shake",
          "outline": []
        }
      ]
    },
    {
      "title": "字幕与文字",
      "items": [
        {
          "id": "caption-blend-difference",
          "title": "让字幕随底色反相",
          "tip": "在背景色块交界处暂停，看同一字形的两侧。",
          "criterion": "色块经过时字幕呈现差值混合，字形位置保持稳定。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/caption-blend-difference/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/caption-blend-difference",
          "outline": []
        },
        {
          "id": "bottom-up-letters",
          "title": "让字母从基线下错峰升起",
          "tip": "逐帧找出先出现的字母，再比较相邻字母的延迟。",
          "criterion": "各字母先后进入，最后在同一行对齐。",
          "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/components/bottom-up-letters/demo.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "hyperframes/bottom-up-letters",
          "outline": []
        }
      ]
    }
  ],
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/hyperframes.svg"
  }
};

export const sourceEn = [
  "HyperFrames",
  "Study motion components, transitions, charts and complete sequences frame by frame, with related presets in one case.",
  [
    "Parallax transitions",
    "Interface feedback",
    "Motion and transitions",
    "Captions and type"
  ]
];

export const copyEn = {
  "parallax-grid": {
    "title": "Zoom into a card and return to the grid",
    "tip": "Scrub the transition and track the center card against its neighbors.",
    "criterion": "The center card fills the frame as its neighbors move out at different speeds. Scrub backward or choose Zoom out to restore the grid."
  },
  "number-wheel": {
    "title": "Settle digits on a number wheel",
    "tip": "Pause the roll and compare the digit columns.",
    "criterion": "Each digit rolls vertically and settles onto one readable baseline."
  },
  "avatar-group-hover": {
    "title": "Bounce overlapping avatars from the center",
    "tip": "Pause on the rise and compare the center avatars with the outer pair.",
    "criterion": "The central avatars rise first, followed by the outer pair. They bounce back in their original stacking order."
  },
  "chat-thread": {
    "title": "Make room for the next message",
    "tip": "Pause at the typing indicator, then follow the new message.",
    "criterion": "Earlier messages move up as a new bubble arrives without disturbing reading order."
  },
  "shimmer-sweep": {
    "title": "Sweep a highlight across type",
    "tip": "Pause as the light band passes over the subject.",
    "criterion": "The highlight crosses the visible content while its geometry stays put."
  },
  "arc-motion-path": {
    "title": "Travel along a curved motion path",
    "tip": "Follow the moving element and trace its curvature.",
    "criterion": "The route bends continuously between endpoints and retraces when scrubbed backward."
  },
  "motion-blur": {
    "title": "Compare motion blur across speeds",
    "tip": "Pause while several rows move and compare their trails.",
    "criterion": "Rows covering the distance faster show a stronger trail during motion."
  },
  "grid-pixelate-wipe": {
    "title": "Hide a scene cut behind a pixel grid",
    "tip": "Scrub across the densest grid to locate the underlying cut.",
    "criterion": "The grid covers the first scene before revealing its replacement."
  },
  "confetti": {
    "title": "Track a confetti burst",
    "tip": "Compare particle direction at the burst and during the fall.",
    "criterion": "Pieces spread from a compact burst and rotate at differing rates."
  },
  "camera-shake": {
    "title": "Read a camera shake against a guide",
    "tip": "Scrub to inspect the direction and amplitude of the shake.",
    "criterion": "The scene shakes as a unit while its internal layout stays intact."
  },
  "caption-blend-difference": {
    "title": "Invert captions against a moving background",
    "tip": "Pause on a color boundary and compare both sides of one glyph.",
    "criterion": "The moving background changes the blended glyph color without moving the caption."
  },
  "bottom-up-letters": {
    "title": "Stagger letters up from below",
    "tip": "Find the first letter and compare its delay with its neighbors.",
    "criterion": "The letters enter in succession and settle on a common line."
  }
};

const registry = "https://github.com/heygen-com/hyperframes/tree/2384578241a0ecf5c520e69ae814b06cf503ea9f/registry/";
for (const section of sections) {
  const items = section.entries.map(([id, title, english, tipEn, path, observation]) => {
    const outline = (groupedSources[id] ?? []).map(([name, file]) =>
      `<a href="${registry}${file}">${name}</a>`);
    copyEn[id] = { title: english, tip: tipEn, criterion: section.criterionEn, outline };
    return {
      id, title, tip: observation,
      criterion: section.tip,
      reference: registry + path, kind: "interactive", demo: "embedded-case",
      variant: "hyperframes/catalog/" + id, outline,
    };
  });
  collection.categories.push({ title: section.title, items });
  sourceEn[2].push(section.english);
}

const filmRows = {
  "id": "film-rows",
  "title": "反向滚动的双行片墙，只播放中央一张",
  "tip": "横向拖动其中一行，观察哪张卡片开始播放。打开短片，再关闭回到原处。",
  "criterion": "横向拖动其中一行，观察哪张卡片开始播放。打开短片，再关闭回到原处。",
  "reference": "https://github.com/heygen-com/hyperframes/blob/2384578241a0ecf5c520e69ae814b06cf503ea9f/docs/snippets/film-rows.jsx",
  "kind": "interactive",
  "demo": "embedded-case",
  "variant": "hyperframes/film-rows",
  "outline": []
};
collection.categories.find(section => section.title === "轮播轨迹").items.push(filmRows);
copyEn[filmRows.id] = {"title": "Two drifting film rows with one active preview", "tip": "Drag a row sideways and see which preview starts. Open the film and close it to return to the same row.", "criterion": "Drag a row sideways and see which preview starts. Open the film and close it to return to the same row."};
