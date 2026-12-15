export const collection = {
  "id": "p5-js",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/p5-js.svg"
  },
  "type": "参考项目",
  "title": "p5.js",
  "author": "Processing Foundation",
  "description": "在画布上画镜像图案、引导视线与软体运动，或挑战不断缩小的圆点。",
  "url": "https://p5js.org/examples/",
  "categories": [
    {
      "title": "画布笔迹",
      "items": [
        {
          "id": "drawing-lines",
          "title": "Drawing Lines · 彩色笔迹",
          "tip": "在画布的不同位置拖动，观察各段笔迹如何随横纵坐标的差值变色。",
          "criterion": "松开后笔迹保留，再次按下时从新位置开始，不连接到上一笔。",
          "reference": "https://p5js.org/examples/Animation-And-Variables-Drawing-Lines/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/drawing-lines"
        },
        {
          "id": "connected-particles",
          "title": "Connected Particles · 连线粒子",
          "tip": "按住拖动，沿途留下彩色圆点。快速划动后松开，观察圆点带着连线继续漂移。",
          "criterion": "同一笔的相邻圆点以细线连接，移动速度递减，约五秒后消失。不同笔迹之间没有连线。",
          "reference": "https://p5js.org/examples/Classes-And-Objects-Connected-Particles/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/connected-particles"
        },
        {
          "id": "kaleidoscope",
          "title": "Kaleidoscope · 万花筒",
          "tip": "在画布中心旁画一个小钩，看看它如何绕中心重复，再反射成一圈花纹。",
          "criterion": "六个扇区各留下一对镜像白线。松手移动不会添线，再画一笔可叠加到原图案上。",
          "reference": "https://p5js.org/examples/Repetition-Kaleidoscope/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/kaleidoscope"
        },
        {
          "id": "conditions",
          "title": "Conditions · 反色轨迹",
          "tip": "按住画布让圆球弹跳，松开检查它经过灰白分界的位置。",
          "criterion": "中心进入灰区时填充变白，回到中央时变黑。彩色边线沿途保留。",
          "reference": "https://p5js.org/examples/Animation-And-Variables-Conditions/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/conditions"
        }
      ]
    },
    {
      "title": "指针响应",
      "items": [
        {
          "id": "aim",
          "title": "Aim · 视线追踪",
          "tip": "把指针移到两眼之间，再绕到一侧，观察两只瞳孔各自朝向哪里。",
          "criterion": "指针在两眼中间时瞳孔相向，在两眼外侧时看向同一侧；眼白的位置始终固定。",
          "reference": "https://p5js.org/examples/Angles-And-Motion-Aim/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/aim"
        },
        {
          "id": "constrain",
          "title": "Constrain · 边界约束",
          "tip": "把指针移出粉色区域，再沿外侧斜向移动。",
          "criterion": "球沿边滑动，在角落停住，整个圆始终留在矩形内。",
          "reference": "https://p5js.org/examples/Calculating-Values-Constrain/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/constrain"
        },
        {
          "id": "bezier",
          "title": "Bezier · 曲线束变形",
          "tip": "左右移动指针，观察十条彩色曲线怎样展开、交叉再收拢。",
          "criterion": "上端跟随横向移动，下端固定。只上下移动时，曲线保持原样。",
          "reference": "https://p5js.org/examples/Repetition-Bezier/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/bezier"
        },
        {
          "id": "map",
          "title": "Map · 双轴调色与缩放",
          "tip": "先横向扫过画布，再垂直向下移动。",
          "criterion": "横向只改变色相，纵向只改变直径。圆心固定，左右两端都回到红色。",
          "reference": "https://p5js.org/examples/Calculating-Values-Map/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/map"
        },
        {
          "id": "recursive-tree",
          "title": "Recursive Tree · 树枝开合",
          "tip": "从画布左边缓慢移向右边，让一条竖线展开成层层分叉的彩色树冠。",
          "criterion": "越靠右分叉角越大，树干底端始终在画布底边中央。移回左侧，左右枝条重新重合。",
          "reference": "https://p5js.org/examples/Repetition-Recursive-Tree/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/recursive-tree"
        },
        {
          "id": "soft-body",
          "title": "Soft Body · 软体跟随",
          "tip": "把指针移到画布中间，等五边形追上，再快速移向一角，观察轮廓和拖影。",
          "criterion": "快速移动时轮廓变软、颜色由黄转橙红。指针停下后，形状越过目标再折返，逐渐恢复为黄色五边形。",
          "reference": "https://p5js.org/examples/Math-And-Physics-Soft-Body/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/soft-body"
        },
        {
          "id": "create-graphics",
          "title": "Create Graphics · 双层画布",
          "tip": "沿灰色区域的边界移动指针，试着让圆心恰好落在分界线上。",
          "criterion": "黑底留下逐渐消退的实心轨迹，灰底只显示当前的白色轮廓。",
          "reference": "https://p5js.org/examples/Advanced-Canvas-Rendering-Create-Graphics/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/create-graphics"
        },
        {
          "id": "interpolate",
          "title": "Interpolate · 追随插值",
          "tip": "快速移动指针后停下，再把目标移向反方向。",
          "criterion": "白球每帧走完剩余距离的 5%，靠近目标时减速，不越过目标。",
          "reference": "https://p5js.org/examples/Calculating-Values-Interpolate/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/interpolate"
        },
        {
          "id": "triangle-strip",
          "title": "Triangle Strip · 三角环带",
          "tip": "从左向右移动指针，对比转角和色块的变化。",
          "criterion": "外圈分段从 6 增至 60，内外顶点交替连接，环带逐渐变圆。",
          "reference": "https://p5js.org/examples/Angles-And-Motion-Triangle-Strip/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/triangle-strip"
        }
      ]
    },
    {
      "title": "模拟与游戏",
      "items": [
        {
          "id": "game-of-life",
          "title": "Game of Life · 生命游戏",
          "tip": "点击黑色画布播种一盘细胞，找一簇黑格，观察它消失、稳定下来或在两种形态间交替。",
          "criterion": "首次点击后，黑白网格逐代演化。再次点击会换一盘随机初态并继续演化。",
          "reference": "https://p5js.org/examples/Math-And-Physics-Game-Of-Life/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/game-of-life"
        },
        {
          "id": "circle-clicker",
          "title": "Circle Clicker · 限时点圆",
          "tip": "点击开始，在彩色圆点消失前点中它。试试点空白处，再比较一次命中后的反馈。",
          "criterion": "命中加一分，并在新位置生成另一个收缩的圆。点空不会加分；圆消失后显示本轮得分，并在浏览器中保留最高分。",
          "reference": "https://p5js.org/examples/Games-Circle-Clicker/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/circle-clicker"
        },
        {
          "id": "animation-with-events",
          "title": "Animation With Events · 逐帧前进",
          "tip": "点击播放，再次点击暂停。暂停时按方向键单步前进。",
          "criterion": "小球每步右移 5 像素，完全离开右边后从左边重新出现。",
          "reference": "https://p5js.org/examples/Animation-And-Variables-Animation-With-Events/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/animation-with-events"
        },
        {
          "id": "forces",
          "title": "Forces · 液体阻力",
          "tip": "比较九个球进入浅灰区域前后的速度，点击重新分配质量。",
          "criterion": "小球起初齐平下落，入水后较重的球下落更快，触底后反弹。",
          "reference": "https://p5js.org/examples/Math-And-Physics-Forces/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/forces"
        },
        {
          "id": "flocking",
          "title": "Flocking · 群体转向",
          "tip": "在远离鸟群的位置拖动，沿途添加新的三角形。",
          "criterion": "近邻相互避让并逐渐同向，越界后从另一端飞回。最多保留 200 只。",
          "reference": "https://p5js.org/examples/Classes-And-Objects-Flocking/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/flocking"
        },
        {
          "id": "non-orthogonal-reflection",
          "title": "Non-Orthogonal Reflection · 斜面反射",
          "tip": "观察小球撞到斜面的一刻，点击可暂停或继续。",
          "criterion": "碰撞处闪过一段白色法线，球碰到顶边后斜面变色并改变角度。",
          "reference": "https://p5js.org/examples/Math-And-Physics-Non-Orthogonal-Reflection/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/non-orthogonal-reflection"
        }
      ]
    },
    {
      "title": "色彩与图案",
      "items": [
        {
          "id": "noise",
          "title": "Noise · 噪声点阵",
          "tip": "缩小点距，再单独拖动偏移量，观察密集区移动。",
          "criterion": "点距改变行列数，偏移只影响直径分布。调回原值可复现同一图案。",
          "reference": "https://p5js.org/examples/Repetition-Noise/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/noise"
        },
        {
          "id": "color-wheel",
          "title": "Color Wheel · 色相环",
          "tip": "对照相隔 180° 的色块，移动指针旋转起始色相。",
          "criterion": "十二个色块依次相差 30°，标签始终正立，圆点的位置保持不变。",
          "reference": "https://p5js.org/examples/Repetition-Color-Wheel/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/color-wheel"
        },
        {
          "id": "color-interpolation",
          "title": "Color Interpolation · 分段混色",
          "tip": "从上向下看色带，点击切换色相插值与 RGB 插值。",
          "criterion": "十二条色带的起点不变，中段从鲜明的青绿色变成灰绿。再次点击恢复。",
          "reference": "https://p5js.org/examples/Repetition-Color-Interpolation/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/color-interpolation"
        },
        {
          "id": "mandelbrot",
          "title": "Mandelbrot · 分形边界",
          "tip": "点击蓝色与黑色交界处逐级放大，第五次点击回到全图。",
          "criterion": "选中点移至中心，浅色细节逐步分离。重置后黑色主体的位置与大小复原。",
          "reference": "https://p5js.org/examples/Math-And-Physics-Mandelbrot/",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "p5-js/mandelbrot"
        }
      ]
    }
  ]
};

export const sourceEn = [
  "p5.js",
  "Draw mirrored patterns, guide a pair of eyes or a springy shape, and race a shrinking target.",
  [
    "Drawing on a canvas",
    "Following the pointer",
    "Simulations and games",
    "Color and pattern"
  ]
];

export const copyEn = {
  "drawing-lines": {
    "title": "Drawing Lines",
    "tip": "Drag across the canvas to see how each stroke changes hue with the difference between the horizontal and vertical coordinates.",
    "criterion": "Strokes remain after release. Starting elsewhere creates a separate stroke without a connecting line."
  },
  "connected-particles": {
    "title": "Connected Particles",
    "tip": "Drag to lay down colored dots. Move quickly and release to see the dots and their connecting lines drift.",
    "criterion": "Neighbors in one stroke remain connected as they slow and fade over about five seconds. Separate strokes stay disconnected."
  },
  "kaleidoscope": {
    "title": "Kaleidoscope",
    "tip": "Draw a small hook off center and watch it repeat and reflect around the canvas.",
    "criterion": "Each of the six sectors retains a mirrored pair of white strokes. Release to move without drawing, then add another stroke to the pattern."
  },
  "aim": {
    "title": "Aim",
    "tip": "Move between the eyes, then off to one side, and follow the direction of each pupil.",
    "criterion": "Between the eyes, the pupils turn toward each other. Outside the pair, both look to the same side while the whites stay fixed."
  },
  "constrain": {
    "title": "Constrain",
    "tip": "Move beyond the pink area and travel diagonally along its outside edge.",
    "criterion": "The disc slides along the boundary and stops at the corner without crossing either edge."
  },
  "bezier": {
    "title": "Bezier",
    "tip": "Sweep sideways to fan out and cross ten colored curves.",
    "criterion": "The upper ends follow horizontal motion. Lower ends stay anchored and vertical motion alone has no effect."
  },
  "map": {
    "title": "Map",
    "tip": "Sweep horizontally, then move straight down.",
    "criterion": "Horizontal motion cycles through hues from red to red. Vertical motion changes only the diameter. The center stays fixed."
  },
  "recursive-tree": {
    "title": "Recursive Tree",
    "tip": "Move slowly from left to right to open a single vertical line into a branching canopy.",
    "criterion": "The branches open wider toward the right while the trunk stays rooted at bottom center. Returning to the left brings the branches back together."
  },
  "soft-body": {
    "title": "Soft Body",
    "tip": "Move to the center, let the pentagon catch up, then move quickly toward a corner and watch the outline and trail.",
    "criterion": "In motion, the outline flexes and warms toward red. After the pointer stops, the shape overshoots, returns, and settles into a yellow pentagon."
  },
  "game-of-life": {
    "title": "Game of Life",
    "tip": "Click the black canvas to seed a board. Pick a cluster of black cells and watch it disappear, settle, or oscillate.",
    "criterion": "The first click starts successive generations on a black-and-white grid. Clicking again seeds a fresh random board and starts it evolving."
  },
  "circle-clicker": {
    "title": "Circle Clicker",
    "tip": "Click to play and hit the colored circle before it disappears. Compare a miss with a hit.",
    "criterion": "A hit scores one point and spawns a shrinking target at a new position. A miss leaves the score alone. When time runs out, the result shows the score and preserves the best in this browser."
  },
  "create-graphics": {
    "title": "Create Graphics",
    "tip": "Move across the border of the gray rectangle and balance the circle on the edge.",
    "criterion": "The solid trail fades on black. Only the current outline appears on gray."
  },
  "interpolate": {
    "title": "Interpolate",
    "tip": "Stop after a quick sweep, then reverse direction.",
    "criterion": "The disk closes 5% of the remaining distance per frame and settles without overshooting."
  },
  "triangle-strip": {
    "title": "Triangle Strip",
    "tip": "Sweep from left to right and compare the corners and color bands.",
    "criterion": "The outer edge grows from 6 to 60 segments. Alternating outer and inner points form a rounder strip."
  },
  "conditions": {
    "title": "Conditions",
    "tip": "Hold the canvas to move the ball, then release near a boundary.",
    "criterion": "The fill flips to white over gray and black in the center. Colored outlines remain behind."
  },
  "animation-with-events": {
    "title": "Animation With Events",
    "tip": "Click to play or pause. Press an arrow key while paused to step.",
    "criterion": "The ball advances five pixels per step and wraps after clearing the right edge."
  },
  "forces": {
    "title": "Forces",
    "tip": "Compare the nine balls before and after entering the lighter field. Click to randomize their masses.",
    "criterion": "They start level. Heavier balls fall faster in liquid and rebound at the floor."
  },
  "flocking": {
    "title": "Flocking",
    "tip": "Drag away from the flock to add more triangles.",
    "criterion": "Neighbors separate and align as they fly. Birds wrap around the edges, with a local cap of 200."
  },
  "non-orthogonal-reflection": {
    "title": "Non-Orthogonal Reflection",
    "tip": "Watch the ball hit the slope. Click to pause and resume.",
    "criterion": "A white normal flashes at impact. Hitting the ceiling changes the slope and palette."
  },
  "noise": {
    "title": "Noise",
    "tip": "Reduce spacing, then change just the offset to move the dense areas.",
    "criterion": "Spacing changes the grid count. Offset affects diameter alone. Restoring both values reproduces the pattern."
  },
  "color-wheel": {
    "title": "Color Wheel",
    "tip": "Compare opposite swatches and move the pointer to shift the starting hue.",
    "criterion": "The twelve stationary dots stay 30 degrees apart with upright labels."
  },
  "color-interpolation": {
    "title": "Color Interpolation",
    "tip": "Read down the bands. Click to switch between hue and RGB interpolation.",
    "criterion": "The first stripe stays fixed across twelve steps. Vivid turquoise gives way to muted greens. Click again to restore."
  },
  "mandelbrot": {
    "title": "Mandelbrot",
    "tip": "Click near the boundary to zoom in. A fifth click restores the full view.",
    "criterion": "The selected point moves to the center and fine bands separate. Reset restores the original silhouette."
  }
};
