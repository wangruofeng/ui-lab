export const collection = {
  "id": "effectcraft",
  "title": "EffectCraft",
  "author": "ArtCraft Team",
  "type": "参考项目",
  "url": "https://github.com/storytold/effectcraft",
  "description": "用相同画面比较十四种视频转场，再观察极光、熔岩、焦散、丝绸与晶面的动态纹理。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/effectcraft.svg"
  },
  "categories": [
    {
      "title": "视频转场",
      "items": [
        {
          "id": "fade-in",
          "presetIds": ["fadeIn", "fadeOut"],
          "presetId": "fadeIn",
          "title": "半秒叠化",
          "tip": "来回切换淡入与淡出。",
          "criterion": "两幅画面短暂重叠，中间没有移动边界。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L6",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/fade-in"
        },
        {
          "id": "wipe-in-from-left",
          "presetIds": ["wipeInFromLeft", "wipeInFromRight", "wipeInFromTop", "wipeInFromBottom", "wipeOutToRight"],
          "presetId": "wipeInFromLeft",
          "title": "从四边擦入画面",
          "tip": "切换方向并停在中段。",
          "criterion": "分界线始终平直，左右擦入用一秒，上下用0.9 秒。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L22",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/wipe-in-from-left"
        },
        {
          "id": "diagonal-sweep-in",
          "presetId": "diagonalSweepIn",
          "title": "从左下角斜向柔化换幕",
          "tip": "暂停后沿进度条缓慢移动。",
          "criterion": "左下角先显现，宽阔的柔边向右上角推进。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L62",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/diagonal-sweep-in"
        },
        {
          "id": "clock-reveal",
          "presetIds": ["clockReveal", "clockWipeOut"],
          "presetId": "clockReveal",
          "title": "单边顺时针揭幕",
          "tip": "对照扇形开幕，检查旋转方向。",
          "criterion": "只有一条边从十二点顺时针扫过一圈，另一条边保持不动。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L82",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/clock-reveal"
        },
        {
          "id": "slats-down",
          "presetId": "slatsDown",
          "title": "横向叶片向下加厚",
          "tip": "停在进度条中间，查看每行的上下边。",
          "criterion": "每行从固定上沿向下变厚，横向缝隙同时消失。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L122",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/slats-down"
        },
        {
          "id": "mosaic-fade-in",
          "presetId": "mosaicFadeIn",
          "title": "大块马赛克渐显",
          "tip": "暂停在两幅画面交接时，和硬边像素溶解比较。",
          "criterion": "方块以不同透明度渐入，回拖时同一位置重现相同顺序。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L156",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/mosaic-fade-in"
        },
        {
          "id": "card-flip-in",
          "presetIds": ["cardFlipIn", "cardFlipOut"],
          "presetId": "cardFlipIn",
          "title": "分列翻转画面",
          "tip": "停在翻转中段，检查同一列的四块卡片。",
          "criterion": "八列卡片从左到右依次侧转，越接近侧面越窄。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L185",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/card-flip-in"
        },
        {
          "id": "line-sweep-in",
          "presetId": "lineSweepIn",
          "title": "阶梯状斜线换幕",
          "tip": "慢放交接处，观察轮廓边缘。",
          "criterion": "从左下角开始，各横条长度不同，相邻行形成台阶。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/transitions.json#L235",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/line-sweep-in"
        },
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
          "presetIds": ["blindsOpen", "blindsClose"],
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
          "presetIds": ["pixelDissolveIn", "pixelDissolveOut"],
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
          "id": "soft-gradient-drift",
          "presetId": "softGradientDrift",
          "title": "四角色场缓慢漂移",
          "tip": "留意右上绿色和右下橙色的边界。",
          "criterion": "四个色心各自移动，相邻区域持续混色。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L6",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/soft-gradient-drift"
        },
        {
          "id": "slow-fog",
          "presetId": "slowFog",
          "title": "低反差灰蓝雾层",
          "tip": "跟踪一片较亮的雾。",
          "criterion": "大片雾层横向漂移，边缘缓慢改变。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L25",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/slow-fog"
        },
        {
          "id": "cloud-bank",
          "presetId": "cloudBank",
          "title": "蓝天上的积云",
          "tip": "对比云团亮部和蓝色空隙。",
          "criterion": "亮部聚成云块，横移过程中蓝色缝隙时宽时窄。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L35",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/cloud-bank"
        },
        {
          "id": "dark-smoke",
          "presetId": "darkSmoke",
          "title": "向上翻卷的暗烟",
          "tip": "从下方选择一团亮灰色烟雾跟踪。",
          "criterion": "烟团上升并改变外形，暗部保持接近黑色。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L45",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/dark-smoke"
        },
        {
          "id": "ember-haze",
          "presetId": "emberHaze",
          "title": "三色映射的余烬",
          "tip": "跟随橙黄高光上移。",
          "criterion": "高光边缘过渡到暗红，低亮区域接近黑色。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L55",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/ember-haze"
        },
        {
          "id": "ice-flow",
          "presetId": "iceFlow",
          "title": "明暗游移的冰纹",
          "tip": "暂停后寻找细白纹路，再缓慢回拖。",
          "criterion": "亮线沿冷蓝色纹理移动，细线随时间分开又连接。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L75",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/ice-flow"
        },
        {
          "id": "pastel-plasma",
          "presetId": "pastelPlasma",
          "title": "沿纹理循环换色",
          "tip": "盯住一处弯曲的色带。",
          "criterion": "颜色沿起伏的纹理流动，轮廓缓慢变形。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L85",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/pastel-plasma"
        },
        {
          "id": "cell-drift",
          "presetId": "cellDrift",
          "title": "浮动的青绿泡群",
          "tip": "寻找两个相邻的泡状单元。",
          "criterion": "泡状单元各自涨缩，靠近时亮边相连，再次分开。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L95",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/cell-drift"
        },
        {
          "id": "hex-mosaic",
          "presetId": "hexMosaic",
          "title": "蜂窝切片下的流光",
          "tip": "找一个六边形并观察相邻格子。",
          "criterion": "网格固定，雾状亮斑改变相邻单元的明暗。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L115",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/hex-mosaic"
        },
        {
          "id": "blueprint-grid",
          "presetId": "blueprintGrid",
          "title": "双层蓝图网格错速滑动",
          "tip": "比较粗细网格的交点。",
          "criterion": "两层沿对角线移动，粗网格的位移是细网格的两倍。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L147",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/blueprint-grid"
        },
        {
          "id": "checker-scroll",
          "presetId": "checkerScroll",
          "title": "棋盘格斜向平移",
          "tip": "跟随一处深浅方格交点。",
          "criterion": "方格保持正方形，交点横纵位移相同。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L158",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/checker-scroll"
        },
        {
          "id": "scrolling-stripes",
          "presetId": "scrollingStripes",
          "title": "宽条纹横向传送",
          "tip": "跟随一条绿色竖带。",
          "criterion": "色带水平匀速移动，宽度和间隔不变。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L168",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/scrolling-stripes"
        },
        {
          "id": "pulse-rings",
          "presetId": "pulseRings",
          "title": "同心波纹逐圈衰减",
          "tip": "从中心跟踪一道光圈。",
          "criterion": "每秒发出一圈，扩张时逐渐变淡。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L178",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/pulse-rings"
        },
        {
          "id": "spotlight-floor",
          "presetId": "spotlightFloor",
          "title": "呼吸式地面光池",
          "tip": "对比进度条前段与后段的亮区边缘。",
          "criterion": "光心固定在中线略偏上，外围明暗随半径缓慢变化。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L205",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/spotlight-floor"
        },
        {
          "id": "dawn-sky",
          "presetId": "dawnSky",
          "title": "六秒日出渐变",
          "tip": "拖动进度条到结尾，再返回开始。",
          "criterion": "下缘从近黑变为暖橙，上缘由深蓝转亮。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L215",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/dawn-sky"
        },
        {
          "id": "sweeping-light",
          "presetId": "sweepingLight",
          "title": "斜向高光扫过底板",
          "tip": "观察亮带进入、穿过与离开的过程。",
          "criterion": "斜带从画面外横穿深色底板，三秒完成一次。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L224",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/sweeping-light"
        },
        {
          "id": "grainy-wash",
          "presetId": "grainyWash",
          "title": "渐变纸面上的动态颗粒",
          "tip": "暂停后用方向键逐帧查看同一区域。",
          "criterion": "斜向底色保持不动，颗粒位置随帧变化，回拖可重现。",
          "reference": "https://github.com/storytold/effectcraft/blob/40a9e70bf3cf69671cec237faa132309f650643c/crates/engine/presets/backgrounds.json#L234",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "effectcraft/grainy-wash"
        },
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

export const sourceEn = ["EffectCraft", "Compare fourteen transitions, then explore aurora, magma, caustics, silk and crystal backgrounds.", ["Video transitions", "Animated backgrounds"]];

export const copyEn = {
  "fade-in": {
    "title": "Half-second dissolve",
    "tip": "Switch between fading in and out.",
    "criterion": "The shots briefly overlap without a moving edge."
  },
  "wipe-in-from-left": {
    "title": "Wipe from four edges",
    "tip": "Switch direction and pause midway.",
    "criterion": "A straight edge takes one second horizontally and 0.9 seconds vertically."
  },
  "diagonal-sweep-in": {
    "title": "Soft diagonal sweep",
    "tip": "Pause and scrub slowly.",
    "criterion": "A wide feathered edge travels from the lower left toward the upper right."
  },
  "clock-reveal": {
    "title": "Clockwise reveal",
    "tip": "Compare the sweep with Fan open.",
    "criterion": "One edge makes a full clockwise turn from twelve while the other stays fixed."
  },
  "slats-down": {
    "title": "Thicken horizontal slats",
    "tip": "Pause midway and compare the top and bottom of each row.",
    "criterion": "Each strip grows downward from a fixed edge until the gaps vanish together."
  },
  "mosaic-fade-in": {
    "title": "Fade in mosaic tiles",
    "tip": "Compare the midpoint with the hard pixel dissolve.",
    "criterion": "Tiles appear at different opacities and seeking back preserves their order."
  },
  "card-flip-in": {
    "title": "Flip columns of cards",
    "tip": "Pause midway and inspect four tiles in one column.",
    "criterion": "Eight columns turn from left to right and narrow as they approach the edge view."
  },
  "line-sweep-in": {
    "title": "Stepped diagonal wipe",
    "tip": "Scrub slowly through the changeover.",
    "criterion": "Staggered horizontal strips make a staircase advancing from the lower left."
  },
  "soft-gradient-drift": {
    "title": "Four drifting color fields",
    "tip": "Watch the green and orange regions on the right.",
    "criterion": "Four centers move independently while neighboring colors blend."
  },
  "slow-fog": {
    "title": "Low-contrast fog",
    "tip": "Follow a lighter patch.",
    "criterion": "Broad banks drift sideways and slowly change at the edges."
  },
  "cloud-bank": {
    "title": "Drifting cloud banks",
    "tip": "Compare the highlights with the gaps of blue.",
    "criterion": "Bright patches form clouds and gaps widen and narrow as they travel."
  },
  "dark-smoke": {
    "title": "Rising dark smoke",
    "tip": "Trace a lighter region from below.",
    "criterion": "Smoke rises and curls against nearly black shadows."
  },
  "ember-haze": {
    "title": "Three-tone ember haze",
    "tip": "Track the amber highlights upward.",
    "criterion": "Highlights grade through dark red to nearly black shadows."
  },
  "ice-flow": {
    "title": "Veins in flowing ice",
    "tip": "Pause on a white vein and scrub backward.",
    "criterion": "Narrow highlights split and rejoin across the blue field."
  },
  "pastel-plasma": {
    "title": "Cycle color through plasma",
    "tip": "Follow a curved band of color.",
    "criterion": "Hues move along a rolling field while its contours slowly change."
  },
  "cell-drift": {
    "title": "Drifting cells",
    "tip": "Follow neighboring bubbles.",
    "criterion": "Cells swell independently and their luminous edges meet and separate."
  },
  "hex-mosaic": {
    "title": "Light beneath hexagons",
    "tip": "Compare one hexagon with its neighbors.",
    "criterion": "Tiles remain fixed as passing patches of fog change their brightness."
  },
  "blueprint-grid": {
    "title": "Two-speed blueprint grid",
    "tip": "Watch the crossings between the coarse and fine grids.",
    "criterion": "Both layers move diagonally. The coarse grid travels twice as fast."
  },
  "checker-scroll": {
    "title": "Diagonal checkerboard",
    "tip": "Track a corner between dark and light tiles.",
    "criterion": "Tiles stay square as corners travel equally along both axes."
  },
  "scrolling-stripes": {
    "title": "Scrolling stripes",
    "tip": "Follow a vertical green band.",
    "criterion": "Bands slide horizontally at a steady speed with constant spacing."
  },
  "pulse-rings": {
    "title": "Fading pulse rings",
    "tip": "Follow a ring from the center.",
    "criterion": "A new ring appears each second and fades as it expands."
  },
  "spotlight-floor": {
    "title": "Breathing pool of light",
    "tip": "Compare the light near the start and end.",
    "criterion": "The center stays slightly above halfway as the illuminated radius changes."
  },
  "dawn-sky": {
    "title": "Six-second dawn",
    "tip": "Scrub to the end and return to the start.",
    "criterion": "The lower edge warms from near black to orange while the blue above brightens."
  },
  "sweeping-light": {
    "title": "Moving band of light",
    "tip": "Track the highlight across the plate.",
    "criterion": "The tilted highlight crosses the dark surface in three seconds."
  },
  "grainy-wash": {
    "title": "Animated grain on a wash",
    "tip": "Pause and step through neighboring frames.",
    "criterion": "The diagonal wash stays fixed while grain changes with each frame and repeats on seeking back."
  },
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
