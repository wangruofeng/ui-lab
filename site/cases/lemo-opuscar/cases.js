export const collection = {
  "id": "lemo-opuscar",
  "title": "Lemo-Opuscar",
  "author": "Lemomo",
  "type": "参考项目",
  "url": "https://github.com/lemomo-ai/lemo-opuscar",
  "description": "用原创场景演示版画长镜头、移轴微缩与流场风线。",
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
        }
      ]
    }
  ]
};

export const sourceEn = [
  "Lemo-Opuscar",
  "Explore a continuous engraved landscape, tilt-shift miniatures and ink streamlines.",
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
  }
};
