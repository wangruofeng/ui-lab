export const collection = {
  "id": "onetake",
  "title": "OneTake",
  "author": "feitangyuan",
  "type": "参考项目",
  "url": "https://github.com/feitangyuan/onetake",
  "description": "通过三个独立镜头比较焦点转移、甩镜和穿越式推进。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/onetake.svg"
  },
  "categories": [
    {
      "title": "连续运镜",
      "items": [
        {
          "id": "rack-focus",
          "moves": ["view", "dof"],
          "title": "从近景拉焦到远景",
          "tip": "观察前方霓虹招牌和远处钟楼，留意焦点交接的时刻。",
          "criterion": "焦点从招牌移到钟楼再返回，近处栏杆横移比远处楼群快。",
          "reference": "https://github.com/feitangyuan/onetake/blob/10ca725efa17697e31fd48394df0921b18509d97/references/motion-library.md#L83",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "onetake/rack-focus"
        },
        {
          "id": "whip-pan",
          "moves": ["whip", "shake"],
          "title": "追随列车甩镜停靠",
          "tip": "跟着列车从 01 站移到 02 站，暂停观察中途的灯带。",
          "criterion": "镜头在两站停留，站间快速横移形成拖影，到站后轻微回稳。",
          "reference": "https://github.com/feitangyuan/onetake/blob/10ca725efa17697e31fd48394df0921b18509d97/references/motion-library.md#L84",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "onetake/whip-pan"
        },
        {
          "id": "zoom-through",
          "moves": ["zoomThrough"],
          "title": "穿过画框进入下一层空间",
          "tip": "跟住暖色海报里的小画框，连续看两次推进。",
          "criterion": "内层画框在推进中逐渐占满画面，再成为下一层的外框，全程没有硬切。",
          "reference": "https://github.com/feitangyuan/onetake/blob/10ca725efa17697e31fd48394df0921b18509d97/references/motion-library.md#L57",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "onetake/zoom-through"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "OneTake",
  "Compare rack focus, whip pans and continuous push-ins.",
  [
    "Continuous camera"
  ]
];

export const copyEn = {
  "rack-focus": {
    "title": "Rack focus across a skyline",
    "tip": "Compare the foreground sign and distant clock.",
    "criterion": "The sign softens as the clock sharpens, then focus returns. The railing moves faster than the skyline."
  },
  "whip-pan": {
    "title": "Whip pan between platforms",
    "tip": "Follow the train from platform 01 to 02. Pause on the streaks of light.",
    "criterion": "The camera holds at each station, sweeps sideways with motion blur and settles on arrival."
  },
  "zoom-through": {
    "title": "Push through nested frames",
    "tip": "Track the smaller print through two consecutive push-ins.",
    "criterion": "The inner print expands to fill the frame and becomes the outer frame of the next shot without a cut."
  }
};
