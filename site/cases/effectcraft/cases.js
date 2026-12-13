export const collection = {
  "id": "effectcraft",
  "title": "EffectCraft",
  "author": "ArtCraft Team",
  "type": "参考项目",
  "url": "https://github.com/storytold/effectcraft",
  "description": "用同一组画面比较六种视频转场的遮罩边界、节奏和形变。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/effectcraft.svg"
  },
  "categories": [
    {
      "title": "视频转场",
      "items": [
        {
          "id": "fan-open",
          "presetId": "fanOpen",
          "title": "从十二点向两侧扇形开幕",
          "tip": "停在半秒处，对比左右两条边界。",
          "criterion": "两边以相反方向扫过圆心，最后在底部相遇。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L92",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/fan-open"
        },
        {
          "id": "blinds-open",
          "presetId": "blindsOpen",
          "title": "纵向百叶窗揭幕",
          "tip": "慢放第一秒，观察竖条间的空隙。",
          "criterion": "每条竖缝同时加宽，条纹的位置保持固定，约 0.9 秒时连成整幅画面。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L112",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/blinds-open"
        },
        {
          "id": "pixel-dissolve",
          "presetId": "pixelDissolveIn",
          "title": "用随机像素块溶解换幕",
          "tip": "拖动到中间，再向前回拖几帧。",
          "criterion": "小方块按固定随机顺序显现，硬边清晰，1.2 秒后画面完整。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L142",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/pixel-dissolve"
        },
        {
          "id": "grid-doors",
          "presetId": "gridDoorsIn",
          "title": "从网格中央逐格开门",
          "tip": "观察每个小格的中心与边缘。",
          "criterion": "每个格子从中间向两侧打开，最后缝隙一起消失。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L215",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/grid-doors"
        },
        {
          "id": "lens-pop",
          "presetId": "lensPopIn",
          "title": "用放大镜推出下一镜",
          "tip": "跟随圆形边缘，看内部画面怎样变形。",
          "criterion": "画面从中心扩展，靠近圆边的图像被拉伸，最后恢复原有比例。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L225",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/lens-pop"
        },
        {
          "id": "jaws-close",
          "presetId": "jawsCloseIn",
          "title": "上下锯齿咬合换幕",
          "tip": "观察上下两排齿尖在中线附近的关系。",
          "criterion": "两排锯齿从画面外侧同步靠近，最后一道缝隙闭合后露出完整新画面。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/transitions.json#L245",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/jaws-close"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "EffectCraft",
  "Compare six transition masks, timing curves and distortions using the same shots.",
  [
    "Video transitions"
  ]
];

export const copyEn = {
  "fan-open": {
    "title": "Fan open",
    "tip": "Pause halfway through the first second.",
    "criterion": "Two edges sweep out from the top and meet at the bottom."
  },
  "blinds-open": {
    "title": "Open vertical blinds",
    "tip": "Watch the gaps between the slats.",
    "criterion": "The slats widen in place and join into a complete frame in 0.9 seconds."
  },
  "pixel-dissolve": {
    "title": "Dissolve in pixels",
    "tip": "Scrub backward and forward around the midpoint.",
    "criterion": "Small hard-edged squares appear in a repeatable order over 1.2 seconds."
  },
  "grid-doors": {
    "title": "Open a grid of doors",
    "tip": "Compare the center and edges of each tile.",
    "criterion": "Each tile opens from its center. The last gaps disappear together."
  },
  "lens-pop": {
    "title": "Reveal through a lens",
    "tip": "Follow the edge of the expanding circle.",
    "criterion": "The picture stretches near the rim and settles back to its original proportions."
  },
  "jaws-close": {
    "title": "Close toothed jaws",
    "tip": "Follow the two rows of teeth near the center.",
    "criterion": "The toothed edges converge from opposite sides and close the last gap."
  }
};
