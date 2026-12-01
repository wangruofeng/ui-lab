export const collection = {
  "id": "three-quarks",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/three-quarks.png"
  },
  "type": "参考项目",
  "title": "three.quarks",
  "author": "Forrest Sun",
  "description": "环绕观察粒子轨迹、点阵波面和爆发效果，在同一视角下对照八种发射形状与三种粒子朝向。",
  "url": "https://demo.quarks.art/",
  "categories": [
    {
      "title": "粒子轨迹",
      "items": [
        {
          "id": "particle-trails",
          "title": "Trail Renderer and Physics · 回弹轨迹",
          "tip": "拖动环绕喷射点，从侧面观察成束粒子先上升，再在同一高度反弹。",
          "criterion": "粒子从一点散开，拖尾随轨迹弯曲并逐渐变细。每五秒可观察一轮新的喷射。",
          "reference": "https://demo.quarks.art/vanilla.html#Fn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/particle-trails"
        },
        {
          "id": "noise-plume",
          "title": "Noise · 扰动粒子流",
          "tip": "从侧面观察白色粒子流，暂停查看它从底部到顶部的宽度变化。",
          "criterion": "白点从底部持续喷出，上升时向不同方向偏移。靠近发射口时密集，向上逐渐散开。",
          "reference": "https://demo.quarks.art/vanilla.html#Hn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/noise-plume"
        },
        {
          "id": "following-object",
          "title": "Following Moving Objects · 跟随移动方块",
          "tip": "播放时盯住绿色方块，再看它下方掠过的地面亮斑。",
          "criterion": "镜头与方块沿同一圆周同步平移。方块留在画面中央，白色粒子束随它一起移动，地面亮斑周期性经过。",
          "reference": "https://demo.quarks.art/vanilla.html#Zn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/following-object"
        }
      ]
    },
    {
      "title": "粒子编排",
      "items": [
        {
          "id": "texture-sequencer",
          "title": "Texture Sequencer · 粒子拼字与变形",
          "tip": "等彩色粒子拼出 Three.quarks，再观察哪些点先离开字形、移向三圆标志。可暂停并拖动视角查看轮廓。",
          "criterion": "约八秒一轮。粒子由方形点阵依次聚成文字和三圆标志，两次移动均错峰开始。",
          "reference": "https://demo.quarks.art/vanilla.html#zn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/texture-sequencer"
        },
        {
          "id": "wave-grid",
          "title": "Customized Plugin · 点阵波面",
          "tip": "沿着白色点阵找一条波峰，再拖到斜侧面，观察整张网面如何沿对角线方向起伏。",
          "criterion": "白点在网格平面内的位置保持固定，只有深度随时间变化。暂停并环绕，仍能看到波峰和波谷。",
          "reference": "https://demo.quarks.art/vanilla.html#jn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/wave-grid"
        }
      ]
    },
    {
      "title": "爆发与消散",
      "items": [
        {
          "id": "leaf-burst",
          "title": "AlphaTest · 翻转的叶片",
          "tip": "暂停后拖动视角，找一片正对镜头的叶片和一片侧对镜头的叶片，再播放观察它们如何翻转。",
          "criterion": "每五秒从一点散出一百组叶片。它们向外减速并继续翻转，叶面时宽时窄，最后逐渐消失。",
          "reference": "https://demo.quarks.art/vanilla.html#Xn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/leaf-burst"
        },
        {
          "id": "layered-burst",
          "title": "Explosion (Unity Exported) · 闪光、火星与烟团",
          "tip": "观察一次完整爆发，再在下一轮开始时暂停，看中心闪光、向外飞的细线和烟团各占哪一层。",
          "criterion": "每两秒一轮。短促的中心闪光和放射状火星先出现，成团的灰烟留得更久，随后消散。",
          "reference": "https://demo.quarks.art/vanilla.html#Un",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/layered-burst"
        },
        {
          "id": "sub-emitters",
          "title": "Sub Emitter · 气泡飞溅与冲击环",
          "tip": "先看左侧绿泡表面跳出的细点，再看右侧蓝色冲击环上方的亮点如何沿途留下烟团。可暂停后环绕查看。",
          "criterion": "左右两个效果相隔约一秒重新触发。绿泡飞溅与蓝色亮点的烟迹同时可见，右侧烟团在环形闪光褪去后继续扩散。",
          "reference": "https://demo.quarks.art/vanilla.html#Vn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/sub-emitters"
        }
      ]
    },
    {
      "title": "形状与朝向对照",
      "items": [
        {
          "id": "emitter-shapes",
          "title": "Different Emitter Shapes · 八种发射形状",
          "tip": "先观察矩形如何沿边逐段画出，再环绕半球、圆环和网格，比较侧面轮廓。可缩小视图查看全组。",
          "criterion": "八个有英文标签的发射器共用一个场景。金色粒子勾出各自的轮廓；暂停后旋转镜头，八种形状仍保持相对位置。",
          "reference": "https://demo.quarks.art/vanilla.html#Gn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/emitter-shapes"
        },
        {
          "id": "billboard-orientations",
          "title": "Horizon, Vertical & Stretched Billboard · 三种粒子朝向",
          "tip": "暂停后上下拖动镜头，对照左侧竖直、中间水平、右侧沿运动方向拉长的白色粒子。",
          "criterion": "三组使用同一张三角形贴图，每五秒同时从三个位置各散出十个粒子。从高处或侧面观察，三组的投影轮廓随视角呈现不同变化。",
          "reference": "https://demo.quarks.art/vanilla.html#qn",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "three-quarks/billboard-orientations"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "three.quarks",
  "Orbit particle trails, a traveling wave and layered bursts. Compare eight emitter shapes and three billboard orientations from a shared viewpoint.",
  [
    "Particle paths",
    "Particle choreography",
    "Bursts and dissipation",
    "Shape and orientation comparisons"
  ]
];

export const copyEn = {
  "particle-trails": {
    "title": "Trail Renderer and Physics",
    "tip": "Orbit the emitter and watch the trails from the side as they rise, fall and rebound at the same height.",
    "criterion": "Particles spread from a single point, leaving curved trails that taper as the particles age. A new burst starts every five seconds."
  },
  "noise-plume": {
    "title": "Noise",
    "tip": "Orbit the white plume and pause to compare its width at the base and near the top.",
    "criterion": "A continuous stream of white points rises from a narrow base. Individual points wander sideways and spread apart as they climb."
  },
  "following-object": {
    "title": "Following Moving Objects",
    "tip": "Watch the green cube, then follow the pool of light that passes underneath it.",
    "criterion": "The camera follows the cube around a circle at a fixed offset. The cube stays in the center with its white particle stream attached as the lit patch of ground passes periodically."
  },
  "texture-sequencer": {
    "title": "Texture Sequencer",
    "tip": "Wait for the particles to spell Three.quarks, then watch the first dots leave the letters for the three-circle logo. Pause and orbit either silhouette.",
    "criterion": "Across an eight-second loop, the colored grid assembles into the wordmark and then the three-circle logo. Particles start each transition in a staggered sequence."
  },
  "leaf-burst": {
    "title": "AlphaTest · Tumbling leaves",
    "tip": "Pause and orbit to find broad leaves and edge-on slivers. Resume to watch them turn.",
    "criterion": "A hundred leaf meshes burst from a point every five seconds. They slow as they spread, rotating between full silhouettes and narrow slivers before disappearing."
  },
  "layered-burst": {
    "title": "Explosion (Unity Exported) · Flash, sparks and smoke",
    "tip": "Watch one burst, then pause near the start of the next to separate the central flash, radiating streaks and smoke clouds.",
    "criterion": "The burst repeats every two seconds. A short central flash and radial sparks give way to clusters of gray smoke that linger and fade."
  },
  "sub-emitters": {
    "title": "Sub Emitter · Bubbling droplets and shockwave trails",
    "tip": "Follow the specks jumping above the green bubbles, then watch the bright points above the blue ring leave puffs along their paths. Pause and orbit to see their depth.",
    "criterion": "The two effects restart a second apart. Green droplets and blue trails can coexist, and smoke on the right continues spreading after the ring fades."
  },
  "wave-grid": {
    "title": "Customized Plugin · Wave grid",
    "tip": "Follow a crest across the white grid, then orbit to an oblique angle to see the wave travel diagonally.",
    "criterion": "The points keep their in-plane coordinates while their depth oscillates. Pausing holds the crests and troughs in place as the camera orbits."
  },
  "emitter-shapes": {
    "title": "Different Emitter Shapes · Eight emitter shapes",
    "tip": "Follow the particles around the rectangle, then orbit the hemisphere, ring and grid to compare their profiles. Zoom out to see the whole group.",
    "criterion": "Eight labeled emitters share one scene. Gold particles reveal each outline, and all eight retain their relative positions when you pause and rotate the view."
  },
  "billboard-orientations": {
    "title": "Horizon, Vertical & Stretched Billboard · Three billboard orientations",
    "tip": "Pause and tilt the camera to compare upright sprites on the left, horizontal sprites in the middle and stretched sprites on the right.",
    "criterion": "Three groups share the same triangle sprite and emit ten particles each in synchronized five-second bursts. Their projected silhouettes respond differently to overhead and side views."
  }
};
