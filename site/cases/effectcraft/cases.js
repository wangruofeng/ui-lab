export const collection = {
  "id": "effectcraft",
  "title": "EffectCraft",
  "author": "ArtCraft Team",
  "type": "参考项目",
  "url": "https://github.com/storytold/effectcraft",
  "description": "用相同画面比较六种视频转场，再观察极光、熔岩、焦散、丝绸与晶面的动态纹理。",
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
    },
    {
      "title": "动态背景",
      "items": [
        {
          "id": "aurora-veil",
          "title": "让极光帘幕在夜空中起伏",
          "tip": "对比绿色光带底缘和向上散开的光柱。",
          "criterion": "底缘形成连续褶皱，细长光柱随之横移，星空保持静止。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L15",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/aurora-veil",
          "presetId": "auroraVeil"
        },
        {
          "id": "magma-flow",
          "title": "熔岩色带沿噪声表面流动",
          "tip": "沿一条亮橙色裂隙拖动进度，观察周围暗部。",
          "criterion": "亮部从深红过渡到金黄，裂隙持续分叉，暗部随之收缩和扩张。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L65",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/magma-flow",
          "presetId": "magmaFlow"
        },
        {
          "id": "water-caustics",
          "title": "水下焦散光网",
          "tip": "在最亮的交点暂停，向前拖动几帧。",
          "criterion": "青蓝底色上亮纹不断汇聚、分离，交点移动时相邻光斑也会改变形状。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L137",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/water-caustics",
          "presetId": "waterCaustics"
        },
        {
          "id": "mirrored-silk",
          "title": "沿中轴翻卷的镜像丝绸",
          "tip": "比较中线两侧的亮纹。",
          "criterion": "粉色丝带连续扭动，两侧褶皱始终镜像同步。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L126",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/mirrored-silk",
          "presetId": "mirroredSilk"
        },
        {
          "id": "crystal-facets",
          "title": "紫晶切面流光",
          "tip": "盯住两个相邻三角面。",
          "criterion": "切面接缝连续，紫色高光在相邻面之间交替移动。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L105",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/crystal-facets",
          "presetId": "crystalFacets"
        },
        {
          "id": "bokeh-drift",
          "title": "柔焦散景光斑漂移",
          "tip": "观察重叠光斑的亮度。",
          "criterion": "六枚柔边光斑按不同速度漂移，重叠部分增亮。",
          "reference": "https://github.com/storytold/effectcraft/blob/f57b7a20a1de82cc5533a3659912494ef4b96747/crates/engine/presets/backgrounds.json#L190",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/bokeh-drift",
          "presetId": "bokehDrift"
        }
      ]
    }
  ]
};

export const sourceEn = ["EffectCraft", "Compare six transitions, then explore aurora, magma, caustics, silk and crystal backgrounds.", ["Video transitions", "Animated backgrounds"]];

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
  },
  "aurora-veil": {
    "title": "Aurora curtains",
    "tip": "Compare the bright lower rim with the fading pillars above it.",
    "criterion": "Vertical rays drift along a folding green ribbon while the stars remain fixed."
  },
  "magma-flow": {
    "title": "Magma flow",
    "tip": "Follow an orange seam and compare the surrounding dark patches.",
    "criterion": "Branching seams shift from red to gold while darker pockets grow and shrink."
  },
  "water-caustics": {
    "title": "Underwater caustics",
    "tip": "Pause at a bright intersection and advance a few frames.",
    "criterion": "Thin highlights split and converge over a turquoise surface, reshaping the neighboring cells."
  },
  "mirrored-silk": {
    "title": "Mirrored silk folds",
    "tip": "Compare highlights across the center.",
    "criterion": "Pink ribbons twist continuously in reflected pairs."
  },
  "crystal-facets": {
    "title": "Violet crystal facets",
    "tip": "Track two adjacent triangles.",
    "criterion": "Violet light shifts between connected facets with sharp shared edges."
  },
  "bokeh-drift": {
    "title": "Drifting bokeh lights",
    "tip": "Watch the overlapping highlights.",
    "criterion": "Six feathered lights drift at different speeds and brighten where they overlap."
  }
};
