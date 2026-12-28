const scenes = [
  ["mixed", "Mixed Shapes", "混合形状", "拖出底层长条，观察上方多边形翻滚填空", "Pull a bar from the base and watch polygons tumble into the gap"],
  ["mixedSolid", "Solid Shapes", "实心形状", "抛起彩色方块，观察实心轮廓相互遮挡", "Toss a colored block and follow the overlap of solid silhouettes"],
  ["svg", "Concave SVG Paths", "凹形 SVG 路径", "拖动图标，观察凸角如何卡进缺口", "Drag icons together and fit a corner into a notch"],
  ["terrain", "Concave Terrain", "凹形地形", "把物体移到山坡上，观察它滑入低谷", "Drop a shape on a slope and follow it into a hollow"],
  ["concave", "Concave Bodies", "凹多边形", "转动带缺口的物体，观察相互嵌合的位置", "Turn a concave body and find where the outlines interlock"],
  ["compound", "Compound Bodies", "复合刚体", "拉住一个端点，观察其他部件同步转动", "Pull one end and watch all parts rotate together"],
  ["newtonsCradle", "Newton's Cradle", "牛顿摆", "拉起最外侧的小球再松手，观察另一端弹起", "Release an outer bob and watch the far end swing out"],
  ["wreckingBall", "Wrecking Ball", "破坏球", "向左拉开重球再松手，观察砖墙从撞击处倒塌", "Swing the weight from the left and trace the collapse from the impact"],
  ["slingshot", "Slingshot Game", "弹弓", "向左下方拉动弹丸，松手击倒砖块", "Pull down and left, then release the projectile into the blocks"],
  ["rounded", "Rounded Corners", "圆角碰撞", "沿地面拖动圆角方块，观察转角滚过接触点", "Drag a rounded block along the floor and watch it roll over its corners"],
  ["views", "Views", "平移与缩放", "滚轮缩放后把指针移到边缘，观察视野平移", "Zoom with the wheel and move to the edge to pan"],
  ["timescale", "Time Scaling", "时间缩放", "等待场景变速，比较慢动作与常速下的下落节奏", "Wait for a speed change and compare slow and normal falls"],
  ["manipulation", "Body Manipulation", "刚体变换", "跟踪单个方块，比较平移、旋转和缩放", "Follow individual blocks to distinguish translation, rotation and scaling"],
  ["compositeManipulation", "Composite Manipulation", "组合变换", "观察整组物体绕中心旋转时彼此间距的变化", "Track spacing as a group turns around its center"],
  ["raycasting", "Raycasting", "射线检测", "移动指针，观察射线经过哪些物体", "Move the pointer and track which bodies the ray intersects"],
  ["sprites", "Sprites", "贴图刚体", "抛起木箱，观察贴图跟随碰撞旋转", "Toss a crate and watch its texture rotate on impact"],
  ["pyramid", "Pyramid", "金字塔", "抽出底层砖块，观察上层逐级坍塌", "Remove a base block and follow the collapse up the pyramid"],
  ["car", "Car", "小车悬挂", "拖动车身越过坡面，观察车轮与车身的相对运动", "Pull a chassis over a ramp and watch the wheels travel against it"],
  ["catapult", "Catapult", "杠杆弹射", "提起重块再放下，观察杠杆另一端的物体升空", "Drop the weight and watch the opposite end launch its load"],
  ["gravity", "Reverse Gravity", "反向重力", "向下拉动物体再松手，观察它回到顶部", "Pull a shape down and release it to see it rise"],
  ["bridge", "Bridge", "悬索桥", "把物体放到桥面中央，观察相邻桥板下沉", "Place a load at midspan and watch nearby planks sag"],
  ["avalanche", "Avalanche", "落石", "跟踪一个滚石，观察斜坡如何改变运动方向", "Follow one boulder as ramps redirect its fall"],
  ["softBody", "Basic Soft Bodies", "软体网格", "拉伸网格一角，观察形变向周围传递", "Stretch one corner and follow deformation across the mesh"],
  ["cloth", "Cloth", "布料", "提起布边再释放，观察褶皱绕过障碍物", "Lift the hem and release it to see folds drape over obstacles"],
  ["events", "Events", "碰撞事件", "按下画布震起球群，观察碰撞前后的颜色变化", "Press to shake the balls and compare colors before and after contact"],
  ["collisionFiltering", "Collision Filtering", "碰撞过滤", "拖动不同颜色的球相遇，比较穿透与阻挡", "Bring different colors together and compare overlap with contact"],
  ["chains", "Chains", "链条", "甩动链条末端，观察摆动逐节传递", "Flick the free end and follow the swing through each link"],
  ["ballPool", "Ball Pool", "海洋球池", "把大块物体推入球群，观察小球向两侧挤开", "Push a large body into the pool and watch balls scatter sideways"],
  ["stack", "Stack", "方块堆叠", "拉出中间方块，观察上方重物重新落稳", "Pull a middle block out and watch the stack settle again"],
  ["circleStack", "Circle Stack", "圆球堆叠", "横向推开底球，观察上方圆球滚落", "Push a bottom ball sideways and watch the column roll apart"],
  ["compoundStack", "Compound Stack", "复合体堆叠", "抽出一件复合体，观察突出部分勾住相邻物体", "Extract one compound body and watch protrusions catch on neighbors"],
  ["restitution", "Restitution", "弹性系数", "比较同一轮落地后不同形状回弹的高度", "Compare rebound heights after the first impact"],
  ["friction", "Friction", "滑动摩擦", "比较三条斜坡上的方块滑到末端的先后顺序", "Compare how quickly blocks reach the ends of three ramps"],
  ["airFriction", "Air Friction", "空气阻力", "比较并排物体下落时逐渐拉开的距离", "Compare the growing separation of falling bodies"],
  ["staticFriction", "Static Friction", "静摩擦", "观察底座换向时上方物体是否跟随移动", "Watch whether the stack follows the base as it reverses"],
  ["sleeping", "Sleeping", "刚体休眠", "等物体静止变淡，再拖动一个唤醒邻近物体", "Wait for resting bodies to fade and drag one to wake its neighbors"],
  ["beachBalls", "Beach Balls", "沙滩球", "抛起五个大球中的一个，观察连续回弹", "Toss one of five large balls and follow repeated rebounds"],
  ["stress", "Stress 1", "密集碰撞一", "拖动物体扫过密集堆叠，观察扰动向外传播", "Sweep a body through the pile and follow the disturbance outward"],
  ["stress2", "Stress 2", "密集碰撞二", "从方阵底部抽出一块，观察整列方块下沉", "Pull a block from the grid base and watch its column drop"],
  ["sensors", "Sensors", "传感区域", "让球穿过横条，观察边线变色而运动未受阻挡", "Pass the ball through the band and watch its outline change without blocking motion"],
];

const gallery = [
  ["Patrick Heng", "https://patrickheng.com/", "Patrick Heng", "portfolio", "移动指针让项目预览跟随，点选项目切换海报。", "Move to pull the preview, then select another poster.", "作品集项目名来自原站，跟随效果为推演。", "Original project names with an inferred trailing effect."],
  ["USELESS", "https://useless.london/", "Nice and Serious", "plastic", "移动指针推开塑料杯，切换到塑料瓶再试。", "Sweep cups away, then try bottles.", "按原站清理塑料的操作重做，数量为示意。", "Based on the site's cursor cleanup, with illustrative counts."],
  ["Secret 7", "https://secret-7.com/", "Goodness", "sleeves", "点选七张封套，观察唱片滑出。", "Pick a sleeve to slide out the record.", "用七款原创封面示意唱片展览，抽碟动作为推演。", "Seven original covers interpret the exhibition with an imagined reveal."],
  ["New Company", "https://www.new.company/", "New Company", "studio", "切换图片与列表，按类别筛选项目。", "Switch between images and a list, then filter by discipline.", "沿用现站的视图与分类，项目和转场为原创。", "Current site view and filter controls with original projects and transitions."],
  ["Game of The Year", "https://gameoftheyear.withgoogle.com/", "Google", "quiz", "选择答案，观察答题反馈和累计得分。", "Choose an answer and follow the score.", "原站已跳转。这里用原创物理问答演示选择反馈。", "The original redirects. This uses an original physics quiz."],
  ["Pablo The Flamingo", "https://pablotheflamingo.com/", "Nathan Gordon", "bird", "拖动鸟喙再松手，观察颈部回摆。", "Drag the beak and release to watch the neck sway.", "原创水鸟与弹性动作，未使用原作角色或音轨。", "An original waterbird and spring motion without the original character or audio."],
  ["Les métamorphoses de Mr. Kalia", "https://lab212.org/oeuvres/2:art/18/Les-metamorphoses-de-Mr-Kalia", "Lab212", "body", "移动指针控制关节，切换形态观察轮廓。", "Move to pose the joints and switch silhouettes.", "用指针替代体感输入，造型为原创。", "Pointer input replaces depth sensing, with original shapes."],
  ["Phaser", "https://phaser.io/", "Photon Storm", "pins", "点击上方空白处落球，观察碰撞后的落点。", "Tap above the pegs to drop a ball and track its landing.", "用 Matter.js 独立演示框架支持的碰撞机制。", "A standalone Matter.js collision study without the Phaser runtime."],
  ["Sorry I Have No Filter", "https://sorryihavenofilter.com/pages/about/", "Jessica Walsh", "stickers", "拖动贴纸重新排版，点击贴纸改变角度。", "Drag stickers to arrange them or tap one to rotate.", "原域名已停放。按设计师作品档案重做原创贴纸。", "The domain is parked. Original stickers interpret the designer’s archive."],
  ["Fuse", "https://fuse.blog/", "Fuse", "index", "拉动目录节点，点选标题切换文章。", "Pull an index node or select a title to change the article.", "根据导航档案推演弹性列表，内容为示例。", "An inferred spring list based on archived navigation, with sample content."],
  ["Glyphfinder", "https://www.glyphfinder.com/", "überdosis", "glyphs", "输入星、箭头或 dot 搜索，点击字符查看编码。", "Search for star, arrow or dot and select a character for its code.", "以小型字符集合演示关键词检索，排列动效为原创。", "A sample character set demonstrates keyword search with custom motion."],
  ["Isolation", "https://isolation.is/postcards/my-week", "sabato studio", "week", "打散七天，再让它们按星期顺序归位。", "Scatter the days and restore their weekly order.", "根据隔离明信片的一周主题推演。", "An interpretation of the postcard’s blurred week theme."],
];

export const copyEn = {};
export const sourceEn = ["Matter.js", "Drag, launch and stack rigid bodies in a 2D physics engine.", ["Physics demos", "Gallery"]];

const demos = scenes.map(([key, name, title, action, english]) => {
  const id = key.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase());
  const legacy = ["mixedSolid", "beachBalls"].includes(key);
  copyEn[id] = { title: name, tip: english + ".", criterion: english + "." };
  return {
    id, title, tip: action + "。", criterion: action + "。",
    reference: legacy ? `https://github.com/liabru/matter-js/blob/c8e5d5c/examples/${key}.js` : `https://brm.io/matter-js/demo/#${key}`,
    kind: "interactive", demo: "embedded-case", variant: "matter-js/" + key, outline: []
  };
});

const works = gallery.map(([title, reference, author, scene, action, english, note, noteEn]) => {
  const id = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  copyEn[id] = { title, tip: `${english} (${author} · ${noteEn})`, criterion: english };
  return {
    id, title, reference, outline: [], kind: "interactive", demo: "embedded-case",
    variant: "matter-js/gallery/" + scene, tip: `${action}（${author} · ${note}）`, criterion: action
  };
});

export const collection = {
  id: "matter-js", title: "Matter.js", type: "参考项目", author: "Liam Brummitt",
  url: "https://github.com/liabru/matter-js",
  artwork: { kind: "logo", src: "./assets/source-art/matter-js.svg" },
  description: "拖动、抛掷和堆叠物体，体验二维物理引擎中的碰撞与约束。",
  categories: [{ title: "物理演示", items: demos }, { title: "作品画廊", items: works }]
};
