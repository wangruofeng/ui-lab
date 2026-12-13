export const collection = {
  "id": "lemo-opuscar",
  "title": "Lemo-Opuscar",
  "author": "Lemomo",
  "type": "参考项目",
  "url": "https://github.com/lemomo-ai/lemo-opuscar",
  "description": "从版画长镜头到全息扫描、粒子变形、双重曝光与节拍剪辑。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/lemo-opuscar.svg"
  },
  "categories": [
    {
      "title": "影像风格",
      "items": [
        {
          "id": "printed-long-take",
          "title": "在黑白版画森林中穿行",
          "tip": "跟住远处的红日，对比近处树干和远处山脊的移动速度。",
          "criterion": "镜头向林中推进，树干从两侧掠过，远山缓慢偏移，红日始终留在远景。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/printed-long-take/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/printed-long-take"
        },
        {
          "id": "tilt-shift",
          "title": "移轴镜头下的微缩街区",
          "tip": "盯住道路中间的车辆，再看街区上下两侧的建筑。",
          "criterion": "道路落在窄焦带内，远近建筑逐渐虚化，车辆以延时摄影的节奏穿过街区。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/tilt-shift/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/tilt-shift"
        },
        {
          "id": "flow-field",
          "title": "让墨线绕过流场中的障碍",
          "tip": "观察纸面上两处圆形障碍，沿线追踪深色笔触。",
          "criterion": "墨线在障碍前分开，沿两侧绕行后汇合，较窄通道中的笔触移动更快。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/flow-field/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/flow-field"
        },
        {
          "id": "hologram-hud",
          "title": "全息 HUD 扫描与拆解",
          "tip": "跟随扫描线，再看右侧读数。",
          "criterion": "光线扫出线框，顶部模块升起，标注线伸出后数字锁定。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/hologram-hud/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/hologram-hud"
        },
        {
          "id": "firefly-pointillism",
          "title": "萤火粒子从月亮聚成蝶翼",
          "tip": "拖到中间观察光点的飞行轨迹。",
          "criterion": "月面散成光点，同一批粒子飞向两侧，聚成振翅的蝴蝶。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/firefly-pointillism/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/firefly-pointillism"
        },
        {
          "id": "double-exposure",
          "title": "鲸影里的港湾双重曝光",
          "tip": "对照鲸尾和港口灯火的移动方向。",
          "criterion": "鲸向右游，轮廓内的楼群向左滑动，暖光只出现在鲸影内。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/double-exposure/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/double-exposure"
        },
        {
          "id": "glass-product",
          "title": "玻璃产品广告的分层合拢",
          "tip": "观察边缘高光和层间距离。",
          "criterion": "玻璃层缓慢分离，条形光掠过边缘，三层快速合拢。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/glass-product/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/glass-product"
        },
        {
          "id": "kino-montage",
          "title": "机器节拍与城市蒙太奇",
          "tip": "逐格看车轮与厂房的切点。",
          "criterion": "车轮与烟囱按节拍硬切，最后在红色斜带两侧并置。",
          "reference": "https://lemomo-ai.github.io/lemo-opuscar/styles/kino-montage/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "lemo-opuscar/kino-montage"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "Lemo-Opuscar",
  "Explore long takes, holograms, particle motion, double exposure and rhythmic cuts.",
  [
    "Film studies"
  ]
];

export const copyEn = {
  "printed-long-take": {
    "title": "Fly through an engraved forest",
    "tip": "Track the red sun and compare the speed of trees and ridges.",
    "criterion": "Near trunks sweep past the camera while mountains drift slowly beneath the red sun."
  },
  "tilt-shift": {
    "title": "Tilt-shift city in motion",
    "tip": "Focus on the traffic and compare buildings at either edge.",
    "criterion": "Traffic crosses a narrow band of sharp focus while nearer and farther buildings blur."
  },
  "flow-field": {
    "title": "Ink streamlines around obstacles",
    "tip": "Trace dark strokes as they pass two circular obstacles.",
    "criterion": "Lines divide and rejoin around each obstacle. Strokes accelerate in narrow passages."
  },
  "hologram-hud": {
    "title": "Holographic scan and teardown",
    "tip": "Follow the scan line and watch the readout.",
    "criterion": "The scan reveals a mesh. The upper module lifts and a leader extends before the digits settle."
  },
  "firefly-pointillism": {
    "title": "From moonlight to butterfly wings",
    "tip": "Scrub midway to follow individual sparks.",
    "criterion": "The moon disperses and the same points gather into flapping wings."
  },
  "double-exposure": {
    "title": "A harbor inside a whale",
    "tip": "Compare the tail with the harbor lights.",
    "criterion": "The whale swims right as the skyline drifts left. Warm lights stay within its silhouette."
  },
  "glass-product": {
    "title": "Exploded glass product shot",
    "tip": "Watch the rim lights and gaps.",
    "criterion": "Glass plates separate slowly under a moving strip light and snap together."
  },
  "kino-montage": {
    "title": "Industrial beat montage",
    "tip": "Seek across the wheel and factory cuts.",
    "criterion": "A wheel and chimneys alternate on the beat before sharing a diagonal red divide."
  }
};
