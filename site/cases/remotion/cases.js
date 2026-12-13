const presentations = "https://www.remotion.dev/docs/transitions/presentations";

function example(id, title, tip, criterion, reference = `${presentations}/${id}`) {
  return {
    id, title, tip, criterion,
    reference,
    outline: [],
    kind: "interactive",
    demo: "embedded-case",
    variant: `remotion/${id}`,
  };
}

export const collection = {
  id: "remotion",
  type: "参考项目",
  title: "Remotion",
  author: "Remotion AG",
  artwork: { kind: "logo", src: "./assets/source-art/remotion.svg" },
  description: "逐帧观察转场、文字、图案、字幕和叙事动效，比较图表的入场节奏，听同一段录音怎样带动波形和频谱。",
  url: "https://www.remotion.dev",
  categories: [
    {
      title: "遮罩转场",
      items: [
        example("clock-wipe", "Clock Wipe · 顺时针揭幕",
          "看粉色画面从十二点方向扫入，在扇面经过画面中央的字母时暂停。",
          "扇面绕中心顺时针展开，逐渐放慢。暂停后边界停在原处，继续播放后从同一位置展开。"),
        example("iris", "Iris · 圆形揭幕",
          "观察字母 B 如何先于画面四角出现，暂停查看圆形遮罩的边缘。",
          "转场从中心开始，圆形边界匀速扩张至四角，整幅粉色画面短暂停留后从头播放。"),
        example("wipe", "Wipe · 定向擦除",
          "先看左边缘扫过中央的字母，再切到左上角，观察分界线的角度。",
          "两张底图保持原位。从边缘进入时分界线平行于该边，从角落进入时则沿对角线揭开 B。"),
      ],
    },
    {
      title: "画面切换",
      items: [
        example("slide-to-split-screen", "Slide to Split Screen · 全屏滑入六四分屏",
          "看右侧画面推入时左侧主体的位置，再观察收回过程。",
          "白色分隔条跟着右侧画面滑动。左图重新居中并保持原比例，分屏停留后回到全屏。",
          "https://www.remotion.dev/elements/layouts/slide-to-split-screen"),
        example("picture-in-picture-transition", "Picture in Picture Transition · 全屏缩入画中画",
          "拖到第 15 至 50 帧，观察主画面边缘和右上角。",
          "蓝色主画面缩小并裁成圆角竖窗，粉色背景逐步显露，最终小窗停在右上方。",
          "https://www.remotion.dev/elements/layouts/picture-in-picture-transition"),
        example("fade", "Fade · 叠化淡入",
          "在 B 刚浮现时暂停，看看 A 和 B 的笔画在哪里重叠。",
          "两张图始终对齐。蓝色透过半透明的粉色逐渐消失，最后只看得到 B。"),
        example("slide", "Slide · 推移换幕",
          "盯住字母 A，看看 B 从左侧推入时它移到了哪里，再换一个方向。",
          "A 和 B 随各自的画面一起平移。两幅图沿接缝同步移动，直到 B 填满画面。"),
        example("push-cut", "Push Cut · 推进硬切",
          "盯住 A 的轮廓，观察画面放大、闪光和切到 B 的先后顺序。",
          "A 轻微放大后直接切到 B。切点处短暂泛白，B 延续推进方向，随后闪光消退。"),
      ],
    },
    {
      title: "立体转场",
      items: [
        example("flip", "Flip · 双面翻转",
          "在翻面到一半时暂停，再切换上下方向，观察翻转轴。",
          "A 绕中心轴转到侧面时收窄，背面的 B 随后转正。切换上下方向后，转轴变为水平。"),
        example("cube", "Cube · 立方体转场",
          "在 A 和 B 同时可见时暂停，沿着两幅画面的交界处观察透视。",
          "两幅画面像立方体相邻的两个面，共用一条移动的棱边。A 转出时 B 同时转向正面。"),
      ],
    },
    {
      title: "文字动效",
      items: [
        example("cylinder-text", "Cylinder Text · 圆柱环绕字幕",
          "盯住一个字母，看它转到圆柱背面，再回到前景。",
          "文字沿倾斜圆柱连续旋转，边缘字距随透视压缩，六秒转一周。",
          "https://www.remotion.dev/elements/text/cylinder-text"),
        example("text-marker", "Text Marker · 荧光笔划词",
          "拖动进度条观察 remarkable。先看黄色笔迹扫过文字，再看第二笔怎样加深底色。",
          "前两笔在同一个词下往返叠加，字母和换行位置保持固定。约一秒后标记完成，保留到本轮结束。",
          "https://www.remotion.dev/elements/text/text-marker"),
        example("spinning-text-wheel", "Spinning Text Wheel · 星期文字滚轮",
          "从头播放，盯住中央一行，观察星期词经过上下边缘和停在 Friday 时的透明度。",
          "七个星期词绕同一横轴滚动，上下边缘逐渐淡出。滚轮减速，Friday 在中央变深，其余行保持浅色。",
          "https://www.remotion.dev/elements/text/spinning-text-wheel"),
      ],
    },
    {
      title: "动态图案",
      items: [
        example("moving-zigzags", "Moving Zigzags · 无缝上行的锯齿纹",
          "跟着一个折角向上移动，再观察循环接缝。",
          "两种颜色的折线以同一速度上移，条带间距和折角不变。",
          "https://www.remotion.dev/elements/backgrounds/moving-zigzags"),
        example("liquid-contours", "Liquid Contours · 流体等高线",
          "跟随一块浅蓝色区域，观察它怎样分裂和合并。",
          "两色边界连续弯曲，回到起始相位时图案无缝衔接。",
          "https://www.remotion.dev/elements/backgrounds/liquid-contours"),
        example("rotating-starburst", "Rotating Starburst · 旋转放射纹",
          "盯住上边缘的一条蓝色扇形，拖动进度条，看它与中心的距离和角度如何变化。",
          "两种蓝色交替排成 28 个等角扇形，共用一个固定的中心。整幅图案在八秒内顺时针旋转约 43 度。",
          "https://www.remotion.dev/elements/backgrounds/rotating-starburst"),
        example("moving-waves", "Moving Waves · 流动波纹",
          "选一个波峰，沿着它向下看；再把进度拖到结尾，观察下一轮从哪里接上。",
          "两色波带保持波高和间距，波峰沿竖直方向移动。八秒走过四组双色波带，首尾连续。",
          "https://www.remotion.dev/elements/backgrounds/moving-waves"),
        example("speed-lines", "Speed Lines · 漫画速度线",
          "暂停后用方向键逐帧移动，观察白线尖端何时换位，以及画面中央留出了多少空间。",
          "白色细长三角从四周指向中央，每两帧改变一次分布。中心始终留空，线条在片头淡入、片尾淡出。",
          "https://www.remotion.dev/elements/storytelling/speed-lines"),
      ],
    },
    {
      title: "字幕",
      items: [
        example("moving-pill-captions", "Moving Pill Captions · 滑块跟词字幕",
          "暂停在 0.8 秒附近，用方向键观察蓝色底块从 Captions 滑到 can。",
          "文字位置固定，底块平移并收窄以贴合 can。换到下一行时，底块回到新行的首词。",
          "https://www.remotion.dev/elements/captions/moving-pill-captions"),
        example("popping-word-captions", "Popping Word Captions · 逐词弹起字幕",
          "拖到 can 开始的瞬间，逐帧看它变蓝、轻微放大，再落回原大小。",
          "当前词从底部中心放大约 3%，结束时收回。相邻词保持原位，蓝色强调随时间戳交给下一个词。",
          "https://www.remotion.dev/elements/captions/popping-word-captions"),
      ],
    },
    {
      title: "叙事",
      items: [
        example("name-lower-third", "Name Lower Third · 错峰展开人物姓名条",
          "比较蓝色姓名条和黑色职务条的进出顺序。",
          "姓名先展开，职务晚四帧跟进。退场时职务先收起，文字始终不被横向压扁。",
          "https://www.remotion.dev/elements/overlays/name-lower-third"),
        example("on-screen-messages", "On-Screen Messages · 对话气泡接力",
          "从头播放，留意第二条回复出现前的停顿，再看最后一个问题出现在对话的哪一侧。",
          "三条气泡依次从下方浮入。来信靠左、回复靠右，上一条始终保留，最后三条可同时阅读。",
          "https://www.remotion.dev/elements/storytelling/on-screen-messages"),
        example("polaroid-pictures", "Polaroid Pictures · 拍立得照片入场",
          "慢拖开头两秒，跟着 A、B、C 三张照片，看它们从哪个方向进入、停在哪个角度。",
          "三张照片错开入场并保留不同倾角。摆齐后整组缓慢推进，结尾各张照片沿不同方向散开并淡出。",
          "https://www.remotion.dev/elements/storytelling/polaroid-pictures"),
      ],
    },
    {
      title: "图表与数据",
      items: [
        example("vertical-bar-chart", "Vertical Bar Chart · 错峰弹起柱图",
          "从 0.7 秒处慢拖，观察第一根柱何时越过最终高度，以及数值 34 何时从柱顶露出。",
          "三根柱依次从同一基线长出，略微回弹后分别停在 34、89 和 163。数值跟随柱顶，姓名从基线下方出现。",
          "https://www.remotion.dev/elements/data/vertical-bar-chart"),
        example("line-chart", "Line Chart · 逐点描线",
          "跟着蓝线从三月走到九月，暂停在五月的小幅回落处，再看最后的 74K 标签何时出现。",
          "七个圆点依次弹出，蓝线沿数据路径展开。线条抵达九月后，74K 从末点上方弹出并停稳。",
          "https://www.remotion.dev/elements/data/line-chart"),
        example("pie-chart", "Pie Chart · 顺时针展开饼图",
          "盯住十二点方向，拖动进度条，看蓝色扇区何时交给灰色扇区，再比较右侧百分比与名称的出现顺序。",
          "灰色底盘先显现，四个扇区随后顺时针铺满圆盘。右侧图例从右向左展开，百分比先于类别名出现。",
          "https://www.remotion.dev/elements/data/pie-chart"),
        example("number-counter", "Number Counter · 减速计数器",
          "对比开头半秒和第三秒的数字变化，再拖过最后一秒，观察它停在哪个读数。",
          "整数从 0 快速增加，越接近终点变化越小。等宽数字保持居中，三秒时停在 24,789，直到下一轮。",
          "https://www.remotion.dev/elements/data/number-counter"),
      ],
    },
    {
      title: "音频可视化",
      items: [
        example("oscilloscope", "Oscilloscope · 语音示波器",
          "开启声音，听一句话中间的停顿，再往回拖，看蓝线在同一位置怎样收窄。",
          "蓝线显示播放位置前后共 0.35 秒的声音。重音处波峰变高，安静处靠近中线；暂停后可以逐帧检查。",
          "https://www.remotion.dev/elements/audio/oscilloscope"),
        example("waveform-progress", "Voice Note · 语音条播放进度",
          "先看灰色波形里两句之间的低谷，再把进度拖到这里，听蓝灰交界处对应的声音。",
          "64 根短柱标出整段录音的强弱，播放时高度固定。蓝色从左向右覆盖已播放部分，向后拖动时边界随进度退回。",
          "https://www.remotion.dev/elements/audio/waveform-progress"),
        example("mirrored-spectrum", "Mirrored Spectrum · 镜像频谱",
          "开启声音，盯住中心两侧距离相同的一对蓝柱，再换一对，比较同一音节怎样带动不同频段。",
          "65 根蓝柱沿中线向上和向下伸缩。最低频在中央，同一频段左右对称，不同频段的柱高随声音分别变化。",
          "https://www.remotion.dev/elements/audio/mirrored-spectrum"),
      ],
    },
  ],
};

export const sourceEn = [
  "Remotion",
  "Explore transitions, animated text and patterns, timed captions and visual stories. Scrub through animated charts and compare three ways to visualize the same recording.",
  ["Masked transitions", "Scene changes", "3D transitions", "Text animation", "Animated patterns", "Captions", "Storytelling", "Charts & Data", "Audio visualization"],
];

export const copyEn = {
  "cylinder-text": {
    "title": "Cylinder Text",
    "tip": "Follow one letter around the tilted cylinder.",
    "criterion": "Side letters compress in perspective and return to the foreground after a six-second turn."
  },
  "liquid-contours": {
    "title": "Liquid Contours",
    "tip": "Follow one light blue region as it splits and merges.",
    "criterion": "The two colors form flowing bands that loop back to the initial phase."
  },
  "moving-zigzags": {
    "title": "Moving Zigzags",
    "tip": "Track one corner as it travels upward.",
    "criterion": "Both colors scroll together without changing spacing or angle at the loop."
  },
  "picture-in-picture-transition": {
    "title": "Picture in Picture Transition",
    "tip": "Scrub between frames 15 and 50.",
    "criterion": "The blue shot shrinks and crops to a rounded portrait inset above the pink background."
  },
  "slide-to-split-screen": {
    "title": "Slide to Split Screen",
    "tip": "Watch how the first shot reframes while the second slides in.",
    "criterion": "A white divider follows the incoming shot. The first keeps its aspect ratio and returns to full screen after the hold."
  },
  "name-lower-third": {
    "title": "Name Lower Third",
    "tip": "Compare the entry and exit order of the two strips.",
    "criterion": "The role follows the name by four frames and leaves first. The text is revealed without stretching."
  },
  "clock-wipe": {
    title: "Clock Wipe",
    tip: "Watch the pink scene sweep in from twelve o’clock. Pause as its edge crosses the letter.",
    criterion: "The sector opens clockwise and slows as it fills the frame. Pausing holds its edge in place. Playing continues from that angle.",
  },
  iris: {
    title: "Iris",
    tip: "Watch B appear before the corners. Pause to inspect the circular edge.",
    criterion: "The circle expands at a constant rate from the center to the corners. The pink scene holds briefly before the loop restarts.",
  },
  wipe: {
    title: "Wipe",
    tip: "Watch the left edge sweep across the letters, then choose the top-left corner and compare the angle.",
    criterion: "Both images stay in place. An edge wipe reveals B behind a straight boundary parallel to that edge. A corner wipe reveals B on a diagonal.",
  },
  fade: {
    title: "Fade",
    tip: "Pause as B appears and look for the overlapping strokes of the two letters.",
    criterion: "The two images stay aligned. Blue shows through the translucent pink layer until B becomes opaque.",
  },
  slide: {
    title: "Slide",
    tip: "Follow A as B pushes in from the left, then try a different direction.",
    criterion: "Each letter travels with its scene. Both images move together along their shared edge until B fills the frame.",
  },
  "push-cut": {
    title: "Push Cut",
    tip: "Watch the outline of A just before the cut. Look for the flash as the letter changes.",
    criterion: "A grows slightly before the hard cut to B. A pale flash marks the cut and fades as B continues to move closer.",
  },
  flip: {
    title: "Flip",
    tip: "Pause when the card is nearly edge-on. Choose a vertical direction to change the axis.",
    criterion: "A narrows as it turns around the center. B comes into view on the reverse side. A flip from the top or bottom turns around a horizontal axis.",
  },
  cube: {
    title: "Cube",
    tip: "Pause while both letters are visible and follow the edge between the two faces.",
    criterion: "The scenes share a moving edge like adjacent faces of a cube. A turns away as B rotates into view.",
  },
  "text-marker": {
    title: "Text Marker",
    tip: "Scrub through the first second and follow the yellow marker underneath “remarkable”.",
    criterion: "Two passes deepen the highlight behind one word. The lettering and line breaks stay in place while the finished mark holds.",
  },
  "spinning-text-wheel": {
    title: "Spinning Text Wheel",
    tip: "Watch the days pass through the center and fade near the edges. Pause as Friday settles.",
    criterion: "Seven days roll around a horizontal axle. The wheel slows and Friday darkens in the center while its neighbors stay faint.",
  },
  "rotating-starburst": {
    title: "Rotating Starburst",
    tip: "Follow one blue sector at the top edge as you scrub through the clip.",
    criterion: "Twenty-eight alternating sectors share a fixed center. The pattern turns clockwise by about 43 degrees in eight seconds.",
  },
  "moving-waves": {
    title: "Moving Waves",
    tip: "Follow a crest down the frame, then scrub to the end and watch the loop wrap.",
    criterion: "The bands keep their amplitude and spacing. Four pairs pass in eight seconds and the pattern loops continuously.",
  },
  "speed-lines": {
    title: "Speed Lines",
    tip: "Pause and use the arrow keys on the timeline to see when the white tips move.",
    criterion: "Slender triangles point inward from the edges and change positions every two frames. The center stays open as the lines fade in and out.",
  },
  "moving-pill-captions": {
    title: "Moving Pill Captions",
    tip: "Pause near 0.8 seconds and step through the move from “Captions” to “can”.",
    criterion: "The words stay put as the blue pill slides and shrinks to fit “can”. Each new phrase starts with the pill under its first word.",
  },
  "popping-word-captions": {
    title: "Popping Word Captions",
    tip: "Step through the start and end of “can” to see the change in color and scale.",
    criterion: "The active word turns blue and grows by about 3% from its bottom center, then settles. Neighboring words stay in place.",
  },
  "on-screen-messages": {
    title: "On-Screen Messages",
    tip: "Watch the pause before the reply, then follow the last question back to the other side.",
    criterion: "Three messages rise into place in order, alternating left, right and left. Earlier messages stay visible as the exchange unfolds.",
  },
  "polaroid-pictures": {
    title: "Polaroid Pictures",
    tip: "Scrub through the first two seconds to follow the arrival and resting angle of each photo.",
    criterion: "Three photos arrive in sequence at different angles. The group drifts closer before the cards fan out and fade.",
  },
  "vertical-bar-chart": {
    title: "Vertical Bar Chart",
    tip: "Scrub from 0.7 seconds to see the first column overshoot and its value emerge above it.",
    criterion: "Three columns rise from a shared baseline and settle at 34, 89 and 163. The values follow their tops as the names slide into view below.",
  },
  "line-chart": {
    title: "Line Chart",
    tip: "Follow the blue stroke from March to September. Pause at the May dip, then look for the final 74K label.",
    criterion: "Seven points appear in sequence as the line traces the trend. Once the stroke reaches September, the 74K badge pops up above its endpoint.",
  },
  "pie-chart": {
    title: "Pie Chart",
    tip: "Start at twelve o’clock and watch blue give way to gray. Compare when each percentage and category name becomes readable.",
    criterion: "Four slices sweep clockwise over a pale disc. The legend reveals from right to left, with percentages appearing ahead of category names.",
  },
  "number-counter": {
    title: "Number Counter",
    tip: "Compare the first half-second with the third second, then scrub across the last second to find the held value.",
    criterion: "Centered tabular digits climb quickly from zero and slow near the end. The display holds at 24,789 from three seconds until the loop restarts.",
  },
  "oscilloscope": {
    title: "Oscilloscope",
    tip: "Unmute and listen for a pause in the speech. Seek back to it and watch the blue trace narrow.",
    criterion: "The line shows a 0.35-second window around the playhead. Peaks grow on louder syllables and settle near the centerline in quiet passages.",
  },
  "waveform-progress": {
    title: "Voice Note",
    tip: "Find a dip between phrases in the gray waveform. Seek to it and listen at the blue edge.",
    criterion: "All 64 bars keep their height. Blue advances over the played portion of the recording and retreats when you seek backward.",
  },
  "mirrored-spectrum": {
    title: "Mirrored Spectrum",
    tip: "Unmute and follow a pair of bars equally far from the center. Try another pair on the same syllable.",
    criterion: "The 65 bars expand above and below the centerline. The lowest frequency sits in the middle, with each successive band mirrored to its left and right.",
  },
};
