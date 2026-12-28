import { two, three, showcase } from "./catalog.js";

export const copyEn = {};
export const sourceEn = [
  "PixiJS",
  "Explore 2D rendering, 3D materials, lighting and pointer interactions, plus projects from the PixiJS showcase.",
  [],
];
const categories = [];
function group(title, english, items) {
  categories.push({ title, items });
  sourceEn[2].push(english);
}

function entry(id, title, name, tip, english, reference, scene) {
  copyEn[id] = { title: name, tip: english, criterion: english };
  const display = scene
    ? { kind: "interactive", demo: "embedded-case", variant: "pixijs/" + scene }
    : { kind: "official-reference" };
  return { id, title, tip, criterion: tip, reference, ...display, outline: [] };
}

group("GitHub 首页", "GitHub README", [
  entry(
    "create-pixi",
    "项目初始化",
    "Create PixiJS",
    "观察终端中模板选择和项目创建的步骤。",
    "Follow template selection and project creation in the terminal.",
    "https://github.com/pixijs/pixijs#setup",
    "terminal",
  ),
]);

function gallery(dimension, rows, sections) {
  const url =
    dimension === "two" ? "https://pixijs.com/8.x/examples?example=" : "https://pixijs.com/3d/examples?example=";
  let offset = 0;
  for (const [title, english, end] of sections) {
    group(
      title,
      english,
      rows.slice(offset, end).map(([key, zh, name, tip, description]) => {
        const scene = dimension + "-" + key;
        const id = scene.toLowerCase().replaceAll("_", "-");
        return entry(id, zh, name, tip, description, url + key, scene);
      }),
    );
    offset = end;
  }
}
gallery("two", two, [
  ["精灵与容器", "Sprites and containers", 15],
  ["图形与路径", "Graphics", 29],
  ["文字与排版", "Text", 42],
  ["指针与事件", "Events", 51],
  ["资源与粒子", "Assets and particles", 64],
  ["网格与着色", "Meshes", 77],
  ["滤镜与渲染", "Filters and rendering", 91],
  ["GSAP 动画", "GSAP", 99],
  ["画布与综合示例", "Canvas and integrations", 108],
]);
gallery("three", three, [
  ["三维入门与混合视图", "Getting started and mixed views", 9],
  ["场景与几何体", "Scenes and geometry", 23],
  ["三维材质", "Materials", 40],
  ["着色器与光照", "Shaders and lighting", 56],
  ["相机与模型", "Cameras and models", 67],
  ["骨骼与实例", "Animations and instancing", 79],
  ["粒子与三维交互", "Particles and interaction", 94],
  ["后期处理", "Post-processing", 109],
  ["调试与综合作品", "Debugging and complete examples", 113],
]);
group(
  "社区作品",
  "Made with PixiJS",
  showcase.map(([id, name, tip, english, url]) => entry("showcase-" + id, name, name, tip, english, url)),
);
export const collection = {
  id: "pixijs",
  title: "PixiJS",
  type: "参考项目",
  author: "PixiJS",
  url: "https://github.com/pixijs/pixijs",
  artwork: { kind: "logo", src: "./assets/source-art/pixijs.svg" },
  description: "探索二维图形、三维材质、灯光和指针交互，查看社区游戏与创作工具。",
  categories,
};
