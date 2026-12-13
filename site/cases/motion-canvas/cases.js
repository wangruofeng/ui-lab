export const collection = {
  "id": "motion-canvas",
  "title": "Motion Canvas",
  "author": "Motion Canvas",
  "type": "参考项目",
  "url": "https://github.com/motion-canvas/motion-canvas",
  "description": "逐帧比较讲解视频里的错峰节奏、坐标变换与状态回退。",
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
  "Scrub through staggered motion, coordinate changes and state restoration.",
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
