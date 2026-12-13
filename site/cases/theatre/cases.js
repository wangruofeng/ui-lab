export const collection = {
  "id": "theatre",
  "title": "Theatre.js",
  "author": "Theatre.js",
  "type": "参考项目",
  "url": "https://github.com/theatre-js/theatre",
  "description": "通过星空中的环绕镜头观察相机位置与注视目标的关系。",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/theatre.svg"
  },
  "categories": [
    {
      "title": "相机关键帧",
      "items": [
        {
          "id": "target-orbit",
          "sceneId": "camera",
          "title": "环绕拍摄时锁定注视目标",
          "tip": "观察中央棱晶的轮廓和星空，拖动进度查看相机从低位升到高位的过程。",
          "criterion": "镜头环绕并推近，主体中心保持稳定，表面高光和遮挡关系随角度改变。",
          "reference": "https://github.com/theatre-js/theatre/blob/6ea82b938ea49609489f6377ded693ccc6ee8f5b/packages/playground/src/shared/camera/App.tsx",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "theatre/target-orbit"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "Theatre.js",
  "Study a target-locked camera orbit against a field of stars.",
  [
    "Camera keyframes"
  ]
];

export const copyEn = {
  "target-orbit": {
    "title": "Orbit a locked target",
    "tip": "Track the central crystal as the camera moves from a low angle to a higher one.",
    "criterion": "The camera orbits and moves closer while the center stays locked. Highlights and occlusion change with the view."
  }
};
