const examples = [
  ["advanced-anchors", "Advanced Anchors", "https://codepen.io/jonobr1/pen/jOLQoov", "贝塞尔锚点", "拖动蓝色节点和控制柄，观察字母 C 的曲率变化。", "Drag blue nodes and handles to reshape the C."],
  ["animate-strokes", "Animate Strokes", "https://codepen.io/jonobr1/pen/qBXgQQN", "手写描边", "左右移动指针，控制手写笔画的显示进度。", "Move horizontally to reveal or retract the handwriting."],
  ["clipping-mask", "Clipping Mask", "https://codepen.io/jonobr1/pen/abyRyoY", "圆形遮罩", "移动圆形窗口，观察窗口内外的图案。", "Move the circular window across the patterned field."],
  ["depth-via-groups", "Depth via Groups", "https://codepen.io/jonobr1/pen/qBXLzMq", "图层纵深", "观察前景和背景的相对运动如何表现远近。", "Compare foreground and background motion for depth."],
  ["dynamic-text", "Dynamic Text", "https://codepen.io/jonobr1/pen/MWvVBdx", "弹跳文字", "点击画布后键入字符，观察文字弹起再落下。", "Focus the scene and type to launch falling letters."],
  ["dynamic-vertices", "Dynamic Vertices", "https://codepen.io/jonobr1/pen/gOxQRXd", "动态顶点", "按住并拖出线条，观察曲线上的抖动。", "Drag to draw and watch vertices jitter."],
  ["get-point-on-path", "Get Point on Path", "https://codepen.io/jonobr1/pen/OJjBwwG", "路径取点", "横向移动指针控制圆点，点击切换路径旋转。", "Move horizontally to scrub the path and click to toggle rotation."],
  ["gradients", "Gradients", "https://codepen.io/jonobr1/pen/yLoEEQJ", "跟随指针的渐变", "移动指针，观察渐变中心和光晕半径。", "Move the pointer to shift the gradient and watch its radius pulse."],
  ["interpret-svgs", "Interpret SVG's", "https://codepen.io/jonobr1/pen/KKvYXzp", "解析 SVG 轮廓", "观察原创矢量轮廓依次放大，边缘轻微抖动。", "Watch original SVG outlines grow in turn with jittering edges."],
  ["morphing-vertices", "Morphing Vertices", "https://codepen.io/jonobr1/pen/wvqRLbR", "变形顶点", "跟踪圆周上的顶点，观察轮廓起伏。", "Follow the circle’s vertices as its outline undulates."],
  ["particle-sandbox", "Particle Sandbox", "https://codesandbox.io/s/twojs-particle-sandbox-wsxcx", "粒子实验台", "增减粒子，切换渲染器、形状和顶点动画。", "Adjust the count and switch renderers, shapes and vertex motion."],
  ["rendering-types", "Rendering Types", "https://codepen.io/jonobr1/pen/NWvJZPp", "三种渲染方式", "移动指针，比较 SVG、WebGL 和 Canvas 绘制的眼睛。", "Move to compare tracking eyes in SVG, WebGL and Canvas."],
  ["rubber-ball", "Rubber Ball", "https://codepen.io/jonobr1/pen/mdMzzQB", "橡皮球", "快速移动指针再停下，观察球体拉伸与回弹。", "Move quickly and stop to see the ball stretch and recover."],
  ["simple-pen-tool", "Simple Pen Tool", "https://codepen.io/jonobr1/pen/gOxNejb", "钢笔工具", "点击落点，拖动拉出曲线，双击闭合路径。", "Click to add nodes, drag for curves and double-click to finish."],
  ["transform-shape", "Transform Shape", "https://codepen.io/jonobr1/pen/QWqMmma", "形状变换", "拖动星形和边框控制点，改变位置、角度和大小。", "Drag the star and handles to move, rotate and scale it."],
  ["watch-face", "Watch Face", "https://codepen.io/jonobr1/pen/MWEzMGv", "模拟表盘", "对照当前时间，观察三根指针的转速。", "Compare the speeds of the three hands against local time."],
  ["with-tween-js", "With Tween.js", "https://codepen.io/jonobr1/pen/dyzrZjM", "补间位移", "观察十字图形往返时的加速与减速。", "Follow the cross as it eases between positions."],
  ["zoom-pan-ui", "Zoom & Pan UI", "https://codepen.io/jonobr1/pen/PobMKwb", "缩放与平移", "滚轮缩放或双指捏合，拖动画布找到红色方块。", "Zoom with the wheel or pinch and pan to the red square."],
  ["folded-corner", "Folded Corner", "https://codepen.io/jonobr1/pen/yLwMOmj", "折叠纸角", "移动指针改变折线方向，观察翻折区域。", "Move the pointer to steer the fold and its mask."],
  ["video-texture", "Video Texture", "https://codepen.io/jonobr1/pen/PoazvEv", "视频纹理", "观察同一段原创无声视频在三种轮廓内播放。", "Compare three masks playing the same original silent clip."],
  ["animated-spritesheet", "Animated Spritesheet", "https://codepen.io/jonobr1/pen/ZEowwQR", "逐帧精灵动画", "观察原创小机器人用十帧动作循环待机。", "Follow an original robot through its ten-frame idle loop."],
  ["luniland", "Luniland", "https://luniland.halabe.com/", "飞船推力实验", "按住目标位置施加推力，松开后观察飞船惯性。", "Hold to thrust toward a point and release to coast in this original flight study."],
  ["two-js-as-three-js-texture", "Two.js as Three.js Texture", "https://codepen.io/jonobr1/pen/RwjPVZg", "画布映射到立方体", "对照平面文字与旋转立方体上的实时纹理。", "Compare the flat text with its live texture on the rotating cube."],
  ["download-scene-as-svg", "Download Scene as SVG", "https://codepen.io/jonobr1/pen/ZEXeojy", "导出 SVG", "点击下载，打开文件核对矩形填充与描边。", "Download the SVG and check the rectangle’s fill and stroke."],
  ["animated-flag", "Animated Flag", "https://observablehq.com/@jonobr1/turn-any-svg-logo-into-an-animated-flag-using-two-js", "波动旗帜", "观察条纹和标记如何沿波形同步起伏。", "Follow the stripes and emblem along the same wave."],
  ["arrow", "Arrow", "https://jsfiddle.net/jonobr1/0reh49of/", "矢量箭头", "拖动箭头端点，观察箭头方向与长度。", "Drag the tip to change the arrow’s direction and length."],
  ["basic-angular-template", "Basic Angular Template", "https://codesandbox.io/s/nostalgic-volhard-6zzfd", "Angular 模板中的方块", "在旋转方块旁滚轮缩放，观察缩放中心。", "Zoom around the pointer beside the spinning square."],
  ["basic-react-template", "Basic React Template", "https://codesandbox.io/s/sharp-proskuriakova-h5weu", "React 模板中的视口", "移动指针或调整窗口，查看坐标与视口尺寸。", "Move or resize to read pointer coordinates and viewport dimensions."],
  ["basic-gsap-animation-setup", "Basic GSAP Animation Setup", "https://codepen.io/jonobr1/pen/YzYZgvq", "GSAP 旋转", "点击画布，让宇航员旋转一周。", "Click to spin the astronaut through one turn."],
  ["dashes", "Dashes", "https://jsfiddle.net/jonobr1/x1gc2d0L/", "环形虚线", "比较不同间隔的虚线沿圆周移动的节奏。", "Compare the pace of dash patterns around concentric rings."],
  ["fake-camera", "Fake Camera", "https://codepen.io/jonobr1/pen/wvmYXXr", "模拟镜头", "盯住红色圆点，观察星形背景相对移动。", "Watch the red dot against the moving field of stars."],
  ["gm-animated-sticker", "GM: Animated Sticker", "https://codepen.io/jonobr1/pen/QWqdVLb", "渐变贴纸", "观察贴纸上的渐变和轮廓变化。", "Track the gradient and outline changes on the sticker."],
  ["haiku-generator", "Haiku Generator", "https://glitch.com/~haiku-generator", "俳句生成器", "点击切换原创短诗，移动指针拨动文字。", "Click for a new original poem and move to shift its lines."],
  ["handshake", "Handshake", "https://codepen.io/jonobr1/pen/MWaeWRr", "握手动效", "观察两只手靠拢、上下摆动再分开。", "Watch two hands meet, shake and separate."],
  ["insta-logo", "Insta Logo", "https://codepen.io/lrsordi/pen/rvWZPm", "相机标志", "移动指针，观察镜头与渐变边框的变化。", "Move to adjust the lens and gradient frame."],
  ["over-google-maps", "Over Google Maps", "https://jsfiddle.net/jonobr1/sj1q47vp/", "地图叠层", "拖动示意街区，观察标注跟随地图移动。", "Drag the schematic streets and follow the anchored labels."],
  ["points", "Points", "https://jsfiddle.net/jonobr1/r2zumg0w/9/", "点阵样式", "比较多组点的尺寸、颜色和描边。", "Compare marker size, color and outline across rows."],
  ["rain", "Rain", "https://codepen.io/jonobr1/pen/eedpwP", "雨滴与涟漪", "按住并移动指针，观察雨滴落地后的涟漪。", "Press and move to follow drops and ripples."],
  ["rainbow", "Rainbow", "https://codepen.io/jonobr1/pen/ieFnh", "彩虹弧线", "观察多条彩色弧线依次绘出和收回。", "Follow the staggered drawing and erasing of colored arcs."],
  ["south-tirol", "South Tirol", "https://observablehq.com/@ivanbacher/map-drawing-with-two-js-south-tirol-1", "南蒂罗尔边界", "点击切换市镇和地区，比较两级行政边界。", "Click to switch between municipalities and districts to compare boundaries."],
  ["sparks", "Sparks", "https://codepen.io/jonobr1/pen/yRpoPQ", "火花轨迹", "移动指针，观察火花线条向外散开。", "Move to scatter streaks of sparks."],
  ["spring-tree", "Spring Tree", "https://codepen.io/jonobr1/pen/BmKRGj", "弹簧树", "按住树冠拖动，松开后观察树枝回摆。", "Pull the crown and release to watch the branches settle."],
  ["sprite-sheet-circle", "Sprite Sheet: Circle", "https://observablehq.com/@jonobr1/two-js-circle-sprite-sheet", "圆形精灵表", "对照四行四列的帧图与连续播放的椭圆。", "Compare a four-by-four sheet with the playing ellipse."],
  ["starfield", "Starfield", "https://observablehq.com/@phocks/two-js-starfield-experiment", "星空穿行", "观察星点在暗色背景上的运动与远近变化。", "Follow stars drifting at different depths against a dark field."],
  ["swash-sword", "Swash Sword", "https://codepen.io/jonobr1/pen/Nwrdpp", "挥剑轨迹", "拖动剑柄转向，观察剑尖拖尾如何消散。", "Drag to swing the blade and watch its trail fade."],
  ["tv-jitter", "TV Jitter", "https://codepen.io/jonobr1/pen/WXPEgJ", "电视抖动", "观察扫描条经过时图像的横向抖动。", "Watch the picture shift as the scan line passes."],
  ["twisting-squares", "Twisting Squares", "https://codepen.io/daniel-hult/pen/bGbojYm", "扭转方阵", "比较内外方框旋转时的相位差。", "Compare the rotation phases of nested squares."],
  ["animated-logo", "Animated Logo", "https://codepen.io/jonobr1/pen/poyBggB", "几何标志动画", "观察基本形状如何组成 TWO 字母标志。", "Watch simple shapes assemble the TWO mark."],
  ["usa", "USA", "https://codepen.io/jonobr1/pen/ORrrvY", "定格字母", "观察 USA 字母边缘逐帧变化的手绘感。", "Follow the frame-by-frame wobble of the USA lettering."],
  ["wavy-road", "Wavy Road", "https://codepen.io/jonobr1/pen/ajkdp", "弯曲公路", "横向移动指针，观察道路和虚线如何弯曲。", "Move across the scene to bend the road and lane markings."],
  ["word-stacks", "Word Stacks", "https://codepen.io/jonobr1/pen/qBONdKX", "词块堆叠", "拖出底部词块，观察其他词块重新堆叠。", "Pull a word from the base and watch the stack settle."],
  ["drawing-your-first-shapes", "Drawing Your First Shapes", "https://two.js.org/#drawing-your-first-shapes", "绘制基础图形", "比较圆形描边与半透明方块。", "Compare the stroked circle with a translucent square."],
  ["shapes-and-groups", "Shapes and Groups", "https://two.js.org/#shapes-and-groups", "组合图形", "对照基础图形，观察整组旋转和缩小后的排列。", "Compare the rotated and scaled group with the original pair."],
  ["adding-motion", "Adding Motion", "https://two.js.org/#adding-motion", "添加运动", "观察圆形与方块绕共同中心旋转放大。", "Watch the pair grow and turn around a common origin."],
];

export const copyEn = {};
export const sourceEn = ["Two.js", "Draw and animate paths, textures and shapes with SVG, Canvas and WebGL.", ["Official examples", "Community examples", "Homepage"]];

const studies = new Set([
  "interpret-svgs",
  "particle-sandbox",
  "video-texture",
  "animated-spritesheet",
  "luniland",
  "animated-flag",
  "arrow",
  "basic-angular-template",
  "basic-react-template",
  "dashes",
  "haiku-generator",
  "handshake",
  "insta-logo",
  "over-google-maps",
  "points",
  "south-tirol",
  "spring-tree",
  "sprite-sheet-circle",
  "starfield",
  "swash-sword",
  "twisting-squares",
  "usa",
]);

const items = examples.map(([id, name, reference, title, tip, english]) => {
  const study = studies.has(id);
  copyEn[id] = { title: name, tip: study ? english + " (Independent study)" : english, criterion: english };
  return { id, title, tip: study ? tip + "（独立实现）" : tip, criterion: tip, reference, kind: "interactive", demo: "embedded-case", variant: "two-js/" + id, outline: [] };
});

export const collection = {
  id: "two-js", title: "Two.js", type: "参考项目", author: "Jono Brandel",
  url: "https://github.com/jonobr1/two.js",
  artwork: { kind: "logo", src: "./assets/source-art/two-js.svg" },
  description: "用 SVG、Canvas 和 WebGL 绘制路径、纹理与动态图形。",
  categories: [
    { title: "官方示例", items: items.slice(0, 18) },
    { title: "社区示例", items: items.slice(18, 51) },
    { title: "首页入门", items: items.slice(51) }
  ]
};
