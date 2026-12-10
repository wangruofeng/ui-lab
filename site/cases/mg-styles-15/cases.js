export const collection = {
  "id": "mg-styles-15",
  "title": "mg-styles-15",
  "type": "参考项目",
  "author": "Vincentwei1021",
  "url": "https://github.com/Vincentwei1021/mg-styles-15",
  "description": "逐帧比较手绘笔迹，并回看官方 15 支风格短片中的构图、材质与运动。",
  "categories": [
    {
      "title": "逐帧手绘",
      "items": [
        {
          "id": "line-boil",
          "title": "比较静止轮廓和手绘线条抖动",
          "tip": "展开笔迹对照，逐帧比较同一片叶子的边缘和叶脉。",
          "criterion": "左侧笔迹保持静止。右侧循环换用不同笔迹，叶子的构图和主体位置保持一致。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/main/demos/05-cel-boil",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/line-boil",
          "outline": []
        }
      ]
    },
    {
      "title": "空间与材质",
      "items": [
        {
          "id": "isometric",
          "title": "让等距城市逐块生长",
          "tip": "逐帧观察建筑出现时的三条轴线。",
          "criterion": "建筑依次加入，等距投影保持整个街区的方向一致。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/03-isometric",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/isometric",
          "outline": []
        },
        {
          "id": "3d-render",
          "title": "用接触阴影表现柔软落地",
          "tip": "将进度停在接触地面前后，比较轮廓、光照和阴影。",
          "criterion": "实体的遮挡与阴影共同交代前后关系和落地感。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/04-3d-render",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/3d-render",
          "outline": []
        },
        {
          "id": "collage",
          "title": "让剪纸碎片拼成编辑插画",
          "tip": "停在拼贴形成的一帧，观察纸边与遮挡。",
          "criterion": "相互遮挡的独立图层组成整体画面，各层仍保留剪纸边缘。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/06-collage",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/collage",
          "outline": []
        },
        {
          "id": "synthwave",
          "title": "用透视网格营造夜间行驶感",
          "tip": "盯住地平线，再看前景网格与远景的相对速度。",
          "criterion": "近处运动与远处景物形成纵深，霓虹和录像质感贯穿画面。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/10-synthwave",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/synthwave",
          "outline": []
        },
        {
          "id": "aurora-glass",
          "title": "让弥散光斑从磨砂玻璃后面经过",
          "tip": "观察光斑穿过卡片边缘时，玻璃内外的清晰度和颜色如何变化。",
          "criterion": "观察光斑穿过卡片边缘时，玻璃内外的清晰度和颜色如何变化。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/blob/16afcb761f071b735852cdbb7de1231239123766/demos/12-aurora-glass/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/aurora-glass",
          "outline": []
        }
      ]
    },
    {
      "title": "线条与形态",
      "items": [
        {
          "id": "line-art",
          "title": "用延伸的线条连续造型",
          "tip": "随着线头向前拖动，追踪形状如何被画出来。",
          "criterion": "轮廓沿笔势逐段显现，笔迹给出明确的阅读方向。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/02-line-art",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/line-art",
          "outline": []
        },
        {
          "id": "liquid",
          "title": "让液滴聚合与分离",
          "tip": "停在两团液体接触的一刻，逐帧看轮廓变化。",
          "criterion": "团块在连接处形成连续曲面，再拉伸分离。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/07-liquid",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/liquid",
          "outline": []
        },
        {
          "id": "morph",
          "title": "用连续形变衔接图形",
          "tip": "在两个稳定形态之间逐帧检查中间轮廓。",
          "criterion": "图形通过中间形态完成转换，主体在变化中仍可追踪。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/08-morph",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/morph",
          "outline": []
        },
        {
          "id": "bauhaus",
          "title": "把几何构成编成节拍",
          "tip": "停在相邻节拍，对照形状的排列与留白。",
          "criterion": "圆、线与色块按节拍重组，构图的重心随之移动。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/09-bauhaus",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/bauhaus",
          "outline": []
        },
        {
          "id": "flat-vector",
          "title": "让一个圆点带动整幅矢量构图",
          "tip": "在硬边色块开始移动的位置暂停，追踪圆点如何成为下一幅构图的起点。",
          "criterion": "在硬边色块开始移动的位置暂停，追踪圆点如何成为下一幅构图的起点。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/blob/16afcb761f071b735852cdbb7de1231239123766/demos/01-flat-vector/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/flat-vector",
          "outline": []
        }
      ]
    },
    {
      "title": "屏幕图形",
      "items": [
        {
          "id": "hanazi",
          "title": "用综艺花字标出演出重音",
          "tip": "逐帧查看花字的入场方向以及它与主体的距离。",
          "criterion": "竖屏里的文字大小、位置与强调节奏变化，观众的注意随之转移。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/18-hanazi",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/hanazi",
          "outline": []
        },
        {
          "id": "pixel",
          "title": "用有限像素表现角色动作",
          "tip": "暂停在角色动作前后，比较轮廓的像素阶梯。",
          "criterion": "角色仅靠离散的像素造型和姿态切换表现运动。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/20-pixel",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/pixel",
          "outline": []
        },
        {
          "id": "hud",
          "title": "用仪表叠层组织屏幕读数",
          "tip": "停在读数与定位框同时出现的位置，逐层阅读。",
          "criterion": "网格、边框和数字各占层级，定位信息在叠加中仍能辨认。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/tree/16afcb761f071b735852cdbb7de1231239123766/demos/22-hud",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/hud",
          "outline": []
        },
        {
          "id": "paperclip",
          "title": "用贴纸和镜头移动拆解一部手机",
          "tip": "跟随镜头从手机移到元素标记，比较白色描边和注释怎样连接信息点。",
          "criterion": "跟随镜头从手机移到元素标记，比较白色描边和注释怎样连接信息点。",
          "reference": "https://github.com/Vincentwei1021/mg-styles-15/blob/16afcb761f071b735852cdbb7de1231239123766/demos/19-paperclip/index.html",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "mg-styles-15/paperclip",
          "outline": []
        }
      ]
    }
  ],
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/mg-styles-15.svg"
  }
};

export const sourceEn = [
  "mg-styles-15",
  "Compare hand-drawn strokes and study composition, materials and motion across all 15 original films.",
  [
    "Hand-drawn animation",
    "Space and materials",
    "Line and form",
    "Screen graphics"
  ]
];

export const copyEn = {
  "line-boil": {
    "title": "Compare a still contour with a line boil",
    "tip": "Pause the animation and step through the leaf outlines and veins.",
    "criterion": "The left drawing stays fixed. The right cycles through alternate strokes while preserving the leaf’s placement and composition."
  },
  "isometric": {
    "title": "Grow an isometric city",
    "tip": "Step through the construction and follow the three axes.",
    "criterion": "Buildings arrive in sequence while the isometric projection preserves the district’s orientation."
  },
  "3d-render": {
    "title": "Show a soft landing in 3D",
    "tip": "Compare silhouettes, light and shadow around contact with the ground.",
    "criterion": "Occlusion and shading describe depth and the sense of contact."
  },
  "collage": {
    "title": "Assemble an editorial cut-out collage",
    "tip": "Pause on the assembled collage and inspect its edges and overlaps.",
    "criterion": "Overlapping layers form a composition while retaining cut-paper edges."
  },
  "synthwave": {
    "title": "Drive through a synthwave perspective grid",
    "tip": "Hold your gaze on the horizon and compare near and distant motion.",
    "criterion": "Foreground motion and the distant scenery establish depth within a neon VHS treatment."
  },
  "line-art": {
    "title": "Build forms with a continuous line",
    "tip": "Scrub along with the leading stroke and watch the form emerge.",
    "criterion": "Contours appear along the stroke and give the eye a direction to follow."
  },
  "liquid": {
    "title": "Merge and separate liquid forms",
    "tip": "Pause at contact and step through the changing outline.",
    "criterion": "Blobs develop a continuous neck at contact and stretch apart."
  },
  "morph": {
    "title": "Connect silhouettes with a shape morph",
    "tip": "Step through the contour between two recognizable forms.",
    "criterion": "Intermediate contours connect the endpoints and keep the subject traceable."
  },
  "bauhaus": {
    "title": "Sequence geometric compositions to beats",
    "tip": "Compare shapes and negative space on adjacent beats.",
    "criterion": "Circles, lines and color fields regroup on the beat and shift the visual balance."
  },
  "hanazi": {
    "title": "Punctuate a vertical edit with variety captions",
    "tip": "Inspect the arrival of each caption and its distance from the subject.",
    "criterion": "Caption size, placement and timing redirect attention in a vertical frame."
  },
  "pixel": {
    "title": "Animate a character on a pixel grid",
    "tip": "Compare the pixel silhouette before and after an action.",
    "criterion": "Discrete pixel silhouettes and pose changes communicate the action."
  },
  "hud": {
    "title": "Build a layered instrument display",
    "tip": "Pause when readouts and brackets share the screen and inspect their layers.",
    "criterion": "Grid, brackets and digits occupy separate layers so the locator remains legible."
  },
  "flat-vector": {
    "title": "Build a flat vector scene from a dot",
    "tip": "Pause at a hard-edged color change and follow the dot into the next composition.",
    "criterion": "Pause at a hard-edged color change and follow the dot into the next composition."
  },
  "aurora-glass": {
    "title": "Move an aurora behind frosted glass",
    "tip": "Compare the clarity and color inside and outside the card as the light moves behind it.",
    "criterion": "Compare the clarity and color inside and outside the card as the light moves behind it."
  },
  "paperclip": {
    "title": "Explore a phone through cutout stickers",
    "tip": "Follow the camera from the phone to its elements and compare the cutout outlines and labels.",
    "criterion": "Follow the camera from the phone to its elements and compare the cutout outlines and labels."
  }
};
