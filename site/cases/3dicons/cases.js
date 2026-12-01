export const collection = {
  id: "3dicons",
  title: "3dicons V1",
  type: "参考项目",
  author: "Vijay Verma",
  url: "https://3dicons.co/collection/b68cf8-v1",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/3dicons.png"
  },
  description: "切换视角与材质，比较十件立体图标的轮廓。",
  categories: [
    {
      title: "立体图标",
      items: [
        {
          id: "rocket",
          title: "火箭的三个视角",
          tip: "保留同一种材质，在正面、等轴和动态视角间切换，再观察四种材质下的轮廓。",
          criterion: "初始为彩色正面。切换视角时保留材质，切换材质时保留视角，十二种组合共用同一预览尺寸。",
          reference: "https://3dicons.co/icons/744cc0-rocket",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/rocket",
          thumbnail: "./cases/3dicons/rocket/front-color.webp",
          outline: []
        },
        {
          id: "map-pin",
          title: "地图定位针的视角与材质",
          tip: "切换正面、等轴和动态视角，比较定位针尖和中间孔洞。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/1858b9-map-pin",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/map-pin",
          outline: [],
          thumbnail: "./cases/3dicons/map-pin/front-color.webp"
        },
        {
          id: "target",
          title: "箭靶的视角与材质",
          tip: "切换正面、等轴和动态视角，比较同心圆与箭杆。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/49b6f4-target",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/target",
          outline: [],
          thumbnail: "./cases/3dicons/target/front-color.webp"
        },
        {
          id: "thumb-up",
          title: "点赞手势的视角与材质",
          tip: "切换正面、等轴和动态视角，比较拇指和手掌的重叠。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/4e7918-thumb-up",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/thumb-up",
          outline: [],
          thumbnail: "./cases/3dicons/thumb-up/front-color.webp"
        },
        {
          id: "computer",
          title: "桌面电脑的视角与材质",
          tip: "切换正面、等轴和动态视角，比较屏幕、底座与侧面厚度。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/5f20be-computer",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/computer",
          outline: [],
          thumbnail: "./cases/3dicons/computer/front-color.webp"
        },
        {
          id: "calender",
          title: "日历的视角与材质",
          tip: "切换正面、等轴和动态视角，比较装订环与日期卡片。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/0ef25b-calender",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/calender",
          outline: [],
          thumbnail: "./cases/3dicons/calender/front-color.webp"
        },
        {
          id: "shield",
          title: "盾牌的视角与材质",
          tip: "切换正面、等轴和动态视角，比较外缘和中心凸起。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/b91186-shield",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/shield",
          outline: [],
          thumbnail: "./cases/3dicons/shield/front-color.webp"
        },
        {
          id: "megaphone",
          title: "扩音器的视角与材质",
          tip: "切换正面、等轴和动态视角，比较喇叭口与把手。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/313578-megaphone",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/megaphone",
          outline: [],
          thumbnail: "./cases/3dicons/megaphone/front-color.webp"
        },
        {
          id: "folder",
          title: "文件夹的视角与材质",
          tip: "切换正面、等轴和动态视角，比较前后封面间的开口。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/176980-folder",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/folder",
          outline: [],
          thumbnail: "./cases/3dicons/folder/front-color.webp"
        },
        {
          id: "heart",
          title: "心形的视角与材质",
          tip: "切换正面、等轴和动态视角，比较凹口、曲面和高光。",
          criterion: "切换材质时保留当前视角，切换视角时保留已选材质。",
          reference: "https://3dicons.co/icons/1acc3d-heart",
          kind: "interactive",
          demo: "embedded-case",
          variant: "3dicons/heart",
          outline: [],
          thumbnail: "./cases/3dicons/heart/front-color.webp"
        }
      ]
    }
  ]
};

export const sourceEn = ["3dicons V1", "Compare the silhouettes of ten 3D icons across three views and four finishes.", ["3D icons"]];

export const copyEn = {
  rocket: {
    title: "Compare three views of a rocket",
    tip: "Keep the material fixed and switch between front, isometric and dynamic views. Compare the silhouette across four finishes.",
    criterion: "Start with the colored front view. Each control preserves the other selection and all twelve combinations use the same preview size."
  },
  "map-pin": {
    title: "Map pin in three views",
    tip: "Switch among front, isometric and dynamic views to compare the point and center cutout.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  target: {
    title: "Target in three views",
    tip: "Switch among front, isometric and dynamic views to compare the rings and arrow shaft.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  "thumb-up": {
    title: "Thumb up in three views",
    tip: "Switch among front, isometric and dynamic views to compare the overlap of thumb and palm.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  computer: {
    title: "Computer in three views",
    tip: "Switch among front, isometric and dynamic views to compare the screen, stand and side profile.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  calender: {
    title: "Calendar in three views",
    tip: "Switch among front, isometric and dynamic views to compare the binding rings and date panel.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  shield: {
    title: "Shield in three views",
    tip: "Switch among front, isometric and dynamic views to compare the rim and raised center.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  megaphone: {
    title: "Megaphone in three views",
    tip: "Switch among front, isometric and dynamic views to compare the bell opening and handle.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  folder: {
    title: "Folder in three views",
    tip: "Switch among front, isometric and dynamic views to compare the opening between the covers.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  },
  heart: {
    title: "Heart in three views",
    tip: "Switch among front, isometric and dynamic views to compare the cleft, curves and highlight.",
    criterion: "Switching finishes preserves the selected view, and switching views preserves the finish."
  }
};
