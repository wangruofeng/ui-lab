// Bilingual tips and acceptance criteria for the official Pen embeds.
export const additionalCases = [
  // 播放与编排
  {
    id: "interruptible-single-timeline-enterexit",
    pen: "qEaKJZr",
    group: "timing",
    zh: [
      "在菜单入场途中改变主意",
      "点开菜单后立即再点一次。接着让菜单完全展开，再关闭，比较两次退出的方向。",
      "中途关闭时面板从当前位置沿入场路径返回。完全展开后关闭，面板向下散落并带有旋转。",
    ],
    en: [
      "Interrupting a menu halfway through its entrance",
      "Open the menu and immediately toggle it again. Then let it open completely before closing it.",
      "An interrupted entrance reverses from the current position. After a full entrance, the panels fall away with different rotations.",
    ],
  },
  {
    id: "timeline-clear-and-rebuild",
    pen: "raMQBVQ",
    group: "timing",
    zh: [
      "重建时间线，让菜单面板从当前位置落下",
      "点开菜单，等第一块面板进入后就关闭。再次打开，留意菜单图标和文字出现的先后顺序。",
      "入场时面板滑入、文字依次显现，菜单图标变成叉号。中断时面板从各自当前位置下落，再次打开时回到统一的起点。",
    ],
    en: [
      "Rebuilding a timeline for separate menu transitions",
      "Open the menu, close it while the first panel is entering, then open it again and follow the icon and labels.",
      "Panels slide in, labels stagger into view and the menu icon becomes a cross. Closing drops the panels from their current positions. Opening starts them from the same entry positions again.",
    ],
  },
  {
    id: "orchestrated-easereverse",
    pen: "JoRMPLg",
    group: "timing",
    zh: [
      "为导航岛的各部分分别设置退场缓动",
      "展开顶部导航岛，看胶囊拉宽、菜单弹出、五个链接依次出现。用 Esc 收起，切换 easeReverse 和退场速度后再做一次。",
      "打开时胶囊越过目标宽度后回弹。启用反向缓动后，收起胶囊、淡出链接和缩小面板各按自己的曲线播放。",
    ],
    en: [
      "Giving each part of a navigation island its own exit easing",
      "Open the island and watch its width, panel and five links. Press Escape, change easeReverse and the exit speed, then try again.",
      "The opening capsule overshoots its target width. With reverse easing enabled the capsule, panel and links each follow their own return curve.",
    ],
  },
  {
    id: "easereverse-ui-interactions",
    pen: "JoRZaLY",
    group: "timing",
    zh: [
      "比较悬停按钮、下拉菜单和提示框的退场",
      "悬停按钮和问号，移开指针，再展开并收起 Options。关闭 easeReverse 后重复操作。",
      "三个控件分别从放大、展开或弹出的状态复位。启用 easeReverse 时，退场速度滑块可以加快复位过程。",
    ],
    en: [
      "Comparing reverse easing across three controls",
      "Hover over the button and question mark, move away, then open and close Options. Repeat with easeReverse turned off.",
      "The hover button, dropdown and tooltip return to their resting states. With easeReverse enabled, increasing the exit speed shortens the return.",
    ],
  },
  {
    id: "toggle-direction",
    pen: "yyByMar",
    group: "timing",
    zh: [
      "在动效中途切换方向",
      "点击「切换方向」，在图形旋转移动时再次点击，再试一次。",
      "每次点击都会反转当前的播放方向，图形从所在的位置折返。",
    ],
    en: [
      "Reversing a tween in flight",
      "Click toggle direction, click again while the shape is moving and rotating, then toggle once more.",
      "Each click reverses playback at its current position without restarting the journey.",
    ],
  },
  {
    id: "responsive-animation",
    pen: "wvLPVGz",
    group: "timing",
    zh: [
      "在宽窄屏之间切换旋转方向",
      "将演示宽度从不超过 800 像素扩大到至少 801 像素，对照两种状态。",
      "窄屏显示顺时针旋转图形，宽屏显示逆时针旋转图形。跨越断点后只保留当前状态。",
    ],
    en: [
      "Reversing rotation across a viewport breakpoint",
      "Resize the demo from at most 800 pixels wide to at least 801 pixels and compare both states.",
      "The small-screen graphic rotates clockwise and the large-screen graphic counterclockwise. Crossing the breakpoint replaces the previous state.",
    ],
  },
  {
    id: "generating-randomness",
    pen: "yLxyxdb",
    group: "timing",
    zh: [
      "每次循环换一个水平落点",
      "观察方块连续移动几轮，比较它每次停留的位置和颜色。",
      "每段移动持续一秒，短暂停留后重新取样目标位置和颜色。",
    ],
    en: [
      "Choosing a new destination on each repeat",
      "Watch several passes and compare where the square stops and which color it takes.",
      "Each move lasts one second. After a short pause the tween samples another horizontal destination and color.",
    ],
  },
  {
    id: "keyframes",
    pen: "mdMYrBM",
    group: "timing",
    zh: [
      "用关键帧编排一组弹跳",
      "观察四个方块的起步间隔，再跟随其中一个从下落、回弹到停稳。",
      "每个方块沿相同的五个高度变化并转过半圈，相邻方块相隔 0.2 秒起步。",
    ],
    en: [
      "Combining keyframed bounces with rotation",
      "Watch the four squares start in sequence, then follow one through its fall, rebound and landing.",
      "Each square follows the same five vertical positions while turning half a revolution. Starts are spaced 0.2 seconds apart.",
    ],
  },
  {
    id: "complex-timeline",
    pen: "PorGpww",
    group: "timing",
    zh: [
      "在时间轴上检查五组图形的转场",
      "播放图形序列，暂停并拖动底部播放头，查看圆形遮罩和分块遮罩如何切换画面。",
      "拖动播放头时画面立即跟到对应阶段，恢复播放后从当前位置继续。",
    ],
    en: [
      "Scrubbing a sequence of five graphic transitions",
      "Play the sequence, pause it and drag the playhead to inspect the circular and tiled mask transitions.",
      "Scrubbing reveals the corresponding stage immediately. Playback resumes from the selected point.",
    ],
  },
  {
    id: "basic-timeline",
    pen: "gOYdyYE",
    group: "timing",
    zh: [
      "让三段动作按顺序往返",
      "按顺序观察三个方块，等第三个方块移到右侧后再看回程。",
      "第一个方块原地旋转，第二个向左弹出，第三个向右移动并旋转。回程依次倒放三个动作。",
    ],
    en: [
      "Reversing three movements in sequence",
      "Follow the three squares in order, then watch the return after the third square moves right.",
      "The first spins in place, the second springs left and the third turns while moving right. The sequence then runs backward.",
    ],
  },
  {
    id: "simple-animation",
    pen: "myeLGNV",
    group: "timing",
    zh: [
      "让位移、旋转和缩放同步往返",
      "等待一秒，跟随绿色方块向右移动，再观察它如何回到起点。",
      "方块向右移动时同步转一圈、放大到 1.2 倍，回程恢复原有位置、角度和大小。",
    ],
    en: [
      "Moving, turning and scaling in one tween",
      "After the initial pause, follow the green square to the right and back to its start.",
      "The forward tween travels 200 pixels, turns once and scales to 1.2. The reverse restores all three starting values.",
    ],
  },
  // 布局过渡
  {
    id: "flip-gallery-modal",
    pen: "XWOeLEb",
    group: "layout",
    zh: [
      "让相片从网格展开到浮层",
      "点击一张相片，再点放大的相片，跟随它往返于网格和浮层。",
      "背景在放大时变暗。关闭时同一张相片缩回原来的格子。",
    ],
    en: [
      "Expanding a gallery photo into a modal",
      "Click a photo, then click the enlarged photo to return it to the grid.",
      "The backdrop darkens during expansion. The same photo scales back into its original cell on close.",
    ],
  },
  {
    id: "animate-auto-height",
    pen: "QwjNwpo",
    group: "layout",
    zh: [
      "把图片菜单展开到内容高度",
      "点击「探索」，观察菜单高度和三张相片，再点一次收回菜单。",
      "菜单从零展开到内容所需的高度，三张相片依次淡入。收起时同一条时间线反向播放。",
    ],
    en: [
      "Expanding a menu to its natural height",
      "Click Explore and watch the menu and its three photos. Click again to close it.",
      "The menu grows from zero to its content height as the photos fade in with a stagger. Closing reverses the same sequence.",
    ],
  },
  {
    id: "flip-carousel",
    pen: "eYwbjdz",
    group: "layout",
    zh: [
      "用布局过渡轮换四张图片",
      "点击「下一项」，等图片停稳后点击「上一项」，检查首尾图片的位置。",
      "前进时首图缩小消失并从末端进入，其他三张依次补位。后退后恢复原顺序。",
    ],
    en: [
      "Rotating four images through a FLIP carousel",
      "Click Next, let the transition finish and click Previous. Follow the image at each end.",
      "The first image shrinks out and reappears at the end while its neighbors shift. Moving back restores the original order.",
    ],
  },
  {
    id: "animate-css-grid-positions",
    pen: "dyBwbeR",
    group: "layout",
    zh: [
      "点击缩略图交换网格主位",
      "依次点击底部的不同图形，跟随选中的图形放大到主展示区。",
      "被点选的图形移动到大网格区域，原主图同时缩小并移到缩略图区域。",
    ],
    en: [
      "Swapping the featured image in a CSS grid",
      "Click different thumbnails and follow the selected shape into the large grid area.",
      "The selected tile moves and expands into the featured slot as the previous featured tile shrinks into the thumbnail area.",
    ],
  },
  {
    id: "animate-between-different-targets",
    pen: "XWKLYWe",
    group: "layout",
    zh: [
      "把可拖动的缩略图展开为大图",
      "先拖动缩略图改变起点，再点击画面展开。再次点击，观察大图返回的位置。",
      "缩略图与大图两个元素衔接成一次位移和缩放，收起时回到拖动后的位置。",
    ],
    en: [
      "Connecting a draggable thumbnail to a full-size image",
      "Drag the thumbnail to a new starting point, click to expand and click again to return.",
      "The two image elements form a continuous transition. The return finishes at the thumbnail’s dragged position.",
    ],
  },
  {
    id: "enter-and-exit",
    pen: "qBGRxMy",
    group: "layout",
    zh: [
      "在增删和打乱顺序时保持列表连续",
      "点击 Add Box 在开头新增一项，点击列表项移除它，再点击 Shuffle。",
      "新增项从左侧淡入并放大，删除项缩小淡出，其余项目在每次布局变化中移入新位置。",
    ],
    en: [
      "Animating insertion, removal and reordering",
      "Use Add Box to prepend an item, click an item to remove it and then choose Shuffle.",
      "New items slide and scale in, removed items shrink and fade out, and the remaining items animate to their new positions.",
    ],
  },
  {
    id: "card-stack",
    pen: "Yzdzxem",
    group: "layout",
    zh: [
      "点击把顶层照片移到卡堆底部",
      "连续点击卡堆，等每次切换结束后再点击，跟随编号 1 的照片。",
      "每点击一次，最上面的照片退出，下一张露出。点击五次后原来的照片回到顶层。",
    ],
    en: [
      "Cycling the top photograph to the back of a stack",
      "Click the stack once per transition and follow the photograph numbered 1.",
      "Each click removes the front photograph and reveals the next. Five clicks restore the original front photograph.",
    ],
  },
  // 指针、拖动与手势
  {
    id: "proximity-scale-grid",
    pen: "zxKyeEm",
    group: "pointer",
    zh: [
      "用指针与图形的距离控制放大倍率",
      "把指针移到一个图形的中心，再缓慢移向另一个。调大感应半径，观察同时受到影响的图形数量。",
      "最近的图形放大最多，超出半径的图形保持原尺寸。移出画布后，图形恢复原大小。",
    ],
    en: [
      "Scaling nearby shapes by pointer distance",
      "Move the pointer between two shapes. Increase the radius and watch how many neighbors respond at once.",
      "The nearest shape scales up the most. Shapes beyond the radius keep their size, and leaving the stage returns all shapes to their original scale.",
    ],
  },
  {
    id: "magnetic-button-overwrite-modes",
    pen: "azmKBBJ",
    group: "pointer",
    zh: [
      "对比磁吸按钮的动画覆盖模式",
      "分别移入 true 和 auto 按钮附近，来回移动指针。打开按钮旁的代码窗口，查看覆盖模式与旋转设置。",
      "两种按钮都会追随指针。true 会终止按钮上原有的摇摆动画，auto 会保留不冲突的旋转。",
    ],
    en: [
      "Comparing overwrite modes on magnetic buttons",
      "Move the pointer around the true and auto buttons. Open the code beside each button to inspect its motion settings.",
      "Both buttons follow the pointer. The true mode interrupts the existing wiggle, while auto preserves rotation as it updates position.",
    ],
  },
  {
    id: "cursor-driven-perspective-tilt",
    pen: "qBzaNQy",
    group: "pointer",
    zh: [
      "让标识随指针倾斜并产生视差",
      "把指针从演示区左上移到右下，再移出区域。比较标识外层的倾斜与内层的平移。",
      "水平和垂直移动分别改变倾斜方向，内层标识同时产生位移。指针离开后两层都回到正中。",
    ],
    en: [
      "Tilting a logo in perspective with the pointer",
      "Move from the upper left to the lower right of the demo, then leave the area. Compare the outer tilt with the inner logo's movement.",
      "Horizontal and vertical movement change the respective tilt angles while the inner logo shifts. Both layers recenter when the pointer leaves.",
    ],
  },
  {
    id: "cursor-trail",
    pen: "WbbEGmp",
    group: "pointer",
    zh: [
      "按指针移动距离留下图形轨迹",
      "从一侧快速划向另一侧，再停住指针。比较短距离移动和长距离划过留下的图形数量。",
      "移动超过约 100 像素后出现下一个图形。图形从指针位置放大、旋转并落下，指针静止后停止生成。",
    ],
    en: [
      "Leaving a trail of shapes at distance intervals",
      "Sweep the pointer across the stage and stop. Compare a short movement with a longer one.",
      "After roughly 100 pixels of travel another shape appears. Shapes expand, rotate and drop from the pointer position, and new shapes stop appearing when the pointer stops.",
    ],
  },
  {
    id: "cursor-tracking-image-preview",
    pen: "PwqrzeG",
    group: "pointer",
    zh: [
      "沿文字行移动照片预览",
      "将指针移入一行文字，沿着该行移动，再越过行边界。比较切换前后的照片。",
      "进入某行时该行的照片从指针位置淡入并跟随移动。离开该行后照片淡出，下一行显示对应的照片。",
    ],
    en: [
      "Following text rows with a photo preview",
      "Enter a text row, move along it and cross into another row. Compare the photographs before and after the boundary.",
      "Each row reveals its own photograph at the entry point. The photo follows the pointer, fades on exit and gives way to the next row's preview.",
    ],
  },
  {
    id: "macos-dock-effect",
    pen: "PwNeKZy",
    group: "pointer",
    zh: [
      "让程序坞图标随指针距离放大",
      "横向扫过图标栏，在一个图标上停留，然后把指针移出栏外。",
      "指针附近的图标放大，邻近图标依距离逐渐减小。指针离开后整栏恢复原尺寸。",
    ],
    en: [
      "Magnifying dock icons by pointer distance",
      "Sweep across the dock, hold over an icon, then move outside the toolbar.",
      "Nearby icons grow by different amounts according to their distance from the pointer. Leaving restores the dock.",
    ],
  },
  {
    id: "create-physics-based-effects",
    pen: "VwGdvj",
    group: "pointer",
    zh: [
      "从发射器当前位置弹出粒子",
      "点击发射器观察扩散轨迹，再把它拖到另一处，松手并再次点击。",
      "每次触发时，25 个粒子从发射器中心附近向外散开，在重力作用下下落并淡出。",
    ],
    en: [
      "Bursting particles from a movable emitter",
      "Click the emitter, drag it to a different spot and click again after release.",
      "Each burst originates near the emitter’s current center. Twenty-five particles spread outward, fall under gravity and fade.",
    ],
  },
  {
    id: "observe-events",
    pen: "YzEMpja",
    group: "pointer",
    zh: [
      "用滚轮或滑动驱动方向指针",
      "在演示中上下滚动，再沿水平方向拖动，观察指针在各个方向间转动。",
      "指针朝向匹配最近一次方向输入，方向改变时沿较短的角度转过去。",
    ],
    en: [
      "Turning a compass with wheel and swipe input",
      "Scroll up and down, then drag horizontally to compare how the arrow responds.",
      "The arrow follows the most recent directional input and takes the shorter turn to its next heading.",
    ],
  },
  {
    id: "cursor-follower",
    pen: "xxpbORN",
    group: "pointer",
    zh: [
      "让图形平滑跟随指针",
      "将鼠标移入画面，快速改变方向，再移出并从另一侧进入。",
      "首次进入时图形在指针位置淡入，移动时平滑追赶，离开时淡出。",
    ],
    en: [
      "Following the pointer with a retargeted tween",
      "Move into the demo, change direction sharply and re-enter from the other side.",
      "The shape fades in at the entry point, eases toward new pointer positions and fades out on exit.",
    ],
  },
  // 滚动与分屏
  {
    id: "stagger-items-in-on-scroll",
    pen: "NWGPxGZ",
    group: "scroll",
    zh: [
      "让同时进入视口的图片分批显现",
      "缓慢向下滚动图片网格，再快速滚过一行。观察同一批进入视口的图片。",
      "同批图片按约 0.2 秒的间隔依次淡入，已经显示的图片在回滚时保持可见。",
    ],
    en: [
      "Revealing incoming rows of images in batches",
      "Scroll slowly down the image grid, then move through a row more quickly. Follow the images entering the viewport together.",
      "Images in each incoming batch fade in about 0.2 seconds apart. Revealed images stay visible when scrolling back.",
    ],
  },
  {
    id: "directionally-aware-header",
    pen: "qBawMGb",
    group: "scroll",
    zh: [
      "根据滚动方向收放页头",
      "向下滚动，让页头离开视口。在页面中段向上滚动一小段。",
      "向下滚动时页头上移隐藏。改变方向后页头重新出现，无需先回到页首。",
    ],
    en: [
      "Showing the header on upward scroll",
      "Scroll down until Header disappears, then scroll up a short distance from the middle of the page.",
      "The toolbar slides above the viewport on downward scroll and returns as soon as the direction changes.",
    ],
  },
  {
    id: "infinite-looped-panels",
    pen: "VwbywPd",
    group: "scroll",
    zh: [
      "让分屏滚动首尾相接",
      "连续向下滚过五个编号面板，再反向滚过首屏。",
      "面板在视口顶部依次叠放。继续向下可再次到达开场页，反向滚动也能跨过接缝。",
    ],
    en: [
      "Looping a stack of pinned panels",
      "Scroll past all five numbered panels, then scroll backward across the opening panel.",
      "Panels stack at the top of the viewport. Crossing the end returns to the opening panel and the seam also works in reverse.",
    ],
  },
  {
    id: "pinned-panels-with-overscroll",
    pen: "bGRdvMy",
    group: "scroll",
    zh: [
      "长面板读完后再切屏",
      "向下滚到第 2 节，继续阅读，找到结尾提示后再进入下一屏。",
      "当内容高于视口时，固定面板中的文字先向上移动。读到末尾后，面板缩小淡出。",
    ],
    en: [
      "Reading tall panels before the next transition",
      "Scroll through Section 2 and locate its ending message before moving on to the next panel.",
      "Content taller than the viewport moves upward inside its pinned panel. The panel then scales down and fades.",
    ],
  },
  {
    id: "image-sequence",
    pen: "VwgevYW",
    group: "scroll",
    zh: [
      "用滚动逐帧查看产品",
      "从演示顶部慢慢滚到底，再停在中途并向上回滚，观察耳机画面。",
      "滚动进度对应同一组 147 张连续图片。停止滚动后画面定格，回滚时按相反顺序逐帧恢复。",
    ],
    en: [
      "Scrubbing a product image sequence",
      "Scroll from the top to the bottom, stop midway on the way back and inspect the earbuds.",
      "Scroll position selects one of 147 frames. The image holds at rest and retraces the same frames on the return trip.",
    ],
  },
  {
    id: "footer-bounce",
    pen: "bGeZvpO",
    group: "scroll",
    zh: [
      "按滚动速度改变页脚回弹",
      "缓慢滚入页脚，再向上离开，用更快的速度滚入一次。",
      "页脚的曲线在进入视口时回弹后变平。触发瞬间的滚动速度参与计算回弹曲线。",
    ],
    en: [
      "Bouncing a footer edge on arrival",
      "Scroll slowly into the footer, back out and enter again at a higher speed.",
      "The curved edge rebounds and settles flat as the footer enters. Its easing changes with the scroll velocity at entry.",
    ],
  },
  {
    id: "smooth-scrolling",
    pen: "KKXZOyZ",
    group: "scroll",
    zh: [
      "平滑跳转到视口中央并固定图形",
      "点击「跳转到图形」，等图形抵达中央，再继续向下滚动。",
      "跳转让图形与视口中心对齐。随后 300 像素的滚动区间内，图形保持固定。",
    ],
    en: [
      "Scrolling smoothly to a pinned shape",
      "Click Jump to shape, wait for the shape to reach the center, then continue scrolling down.",
      "The jump centers the shape in the viewport. It stays pinned for the next 300 pixels of scrolling.",
    ],
  },
  {
    id: "animate-scroll-position",
    pen: "LZOMKY",
    group: "scroll",
    zh: [
      "从固定导航平滑跳转到章节",
      "点击「第 2 节」，待滚动停止后再点击「第 1 节」。",
      "页面平滑滚到对应章节，并在视口顶部预留 120 像素，以容纳固定导航。",
    ],
    en: [
      "Scrolling to sections below a fixed navigation bar",
      "Click Section 2, wait for the scroll to finish and return using Section 1.",
      "The viewport scrolls to the chosen section with a 120-pixel top offset for the fixed navigation.",
    ],
  },
  {
    id: "trigger-on-scroll",
    pen: "xxoPrKX",
    group: "scroll",
    zh: [
      "跨过滚动边界时拨动开关",
      "依次向下跨过起止线，再向上越过两条线，观察状态文字和滑块。",
      "进入、离开、反向进入和反向离开各有对应标签。进入区间时滑块前进，离开时退回。",
    ],
    en: [
      "Triggering a switch at scroll boundaries",
      "Cross both markers downward, then scroll back across them while watching the label and knob.",
      "The four crossings report distinct event names. Entering the interval drives the knob forward and leaving reverses it.",
    ],
  },
  {
    id: "velocity-skew",
    pen: "eYpGLYL",
    group: "scroll",
    zh: [
      "按滚动速度倾斜照片",
      "先慢速浏览照片，再快速滚动并停下。反向滚动时留意倾斜方向。",
      "照片以右边缘为轴倾斜，倾角限制在正负 20 度内。停止后照片逐渐恢复竖直。",
    ],
    en: [
      "Skewing photographs with scroll velocity",
      "Browse slowly, flick the page and stop. Reverse direction and compare the tilt.",
      "Images skew from their right edge within a range of 20 degrees in either direction and ease back to upright.",
    ],
  },
  {
    id: "image-mask-on-scroll",
    pen: "oNjgEjm",
    group: "scroll",
    zh: [
      "用滚动揭开前后对比图",
      "向下滚动到对比图，在画面固定后继续滚动，再向上收回遮罩。",
      "后一张图从右侧逐步显现，两张图的内容保持对齐。向上滚动时分界线沿原路返回。",
    ],
    en: [
      "Revealing a before-and-after image with scroll",
      "Scroll into the comparison, continue while it is pinned, then reverse the reveal.",
      "The second image appears from the right while both subjects stay aligned. Scrolling back retraces the boundary.",
    ],
  },
  {
    id: "swipe-slider",
    pen: "XWzRraJ",
    group: "scroll",
    zh: [
      "用滑动手势逐屏切换章节",
      "向上滑动或向下滚动一格，等章节标题出现后再反向操作。",
      "一次手势切换一个章节，背景和分字标题一同入场。越过首尾时章节循环衔接。",
    ],
    en: [
      "Stepping through sections with swipe gestures",
      "Swipe upward or roll the wheel down once, wait for the heading and then reverse.",
      "Each gesture advances one section. Its backdrop and split heading enter together, and navigation wraps at both ends.",
    ],
  },
  {
    id: "scroll-waypoints",
    pen: "JjVPyxd",
    group: "scroll",
    zh: [
      "让圆形图案依次经过布局路标",
      "向下滚动穿过两个虚线标记，再反向滚过中间位置。",
      "图案在第一个标记处短暂停留，再向第二个标记移动。向上滚动时沿原路径回退。",
    ],
    en: [
      "Fitting a graphic to successive scroll waypoints",
      "Scroll through the two markers, then reverse through the middle position.",
      "The graphic reaches the first marker and holds briefly before moving to the next. Reversing the scroll retraces the route.",
    ],
  },
  {
    id: "scrubbed-bento-gallery",
    pen: "vYMzKZx",
    group: "scroll",
    zh: [
      "在滚动中放大网格相册",
      "将相册滚动到中央，再缓慢向下滚动，观察中央图片与四周照片的面积变化。",
      "相册固定后，中央图片随滚动放大，周围图片逐渐移出视口。向上滚动恢复原有拼图。",
    ],
    en: [
      "Zooming into a bento gallery with scroll",
      "Scroll the gallery to the center, then continue slowly and follow the central photograph.",
      "While the gallery stays pinned, the center image grows and neighboring tiles move out of view. Scrolling back restores the mosaic.",
    ],
  },
  {
    id: "lateral-pin-indicator",
    pen: "pomvabo",
    group: "scroll",
    zh: [
      "让侧栏指示条跟随固定画廊",
      "滚动进入展示区，观察 Animate、Anything、With 和 GSAP 四个词与编号图的对应关系。",
      "当前词变绿，对应编号图淡入。指示条从四分之一延长到全高，离开固定区后页面继续滚动。",
    ],
    en: [
      "Tracking a pinned gallery with a side indicator",
      "Scroll through the four labels and follow the numbered image paired with each word.",
      "The active word turns green as its image fades in. The vertical fill grows from one quarter to full height before the section unpins.",
    ],
  },
  {
    id: "horizontal-scrolling-gallery",
    pen: "dydpJzY",
    group: "scroll",
    zh: [
      "用纵向滚动横向浏览照片",
      "从提示文字向下滚动，进入相册后继续滚动到最后一张。",
      "相册在屏幕中央固定，照片横向移动。最后一张到位后，继续滚动可看到结束提示。",
    ],
    en: [
      "Browsing a horizontal photo strip with vertical scroll",
      "Scroll down from the introduction and continue through the gallery to its final image.",
      "The strip moves horizontally while its wrapper stays pinned. After the last image, vertical scrolling reaches the closing message.",
    ],
  },
  {
    id: "infinite-looped-scrolling-sections",
    pen: "rNOebyo",
    group: "scroll",
    zh: [
      "让首尾章节无缝循环",
      "从介绍页一直向下滚动，经过四个编号后继续，再向上越过起点。",
      "旧章节缩小淡出，新章节在原区域显现。越过最后或最前的边界仍可双向继续浏览。",
    ],
    en: [
      "Looping sections across both scroll boundaries",
      "Scroll past the four numbered sections and continue, then scroll upward across the beginning.",
      "The outgoing section shrinks and fades as the next appears. Both ends wrap so the sequence can continue in either direction.",
    ],
  },
  {
    id: "infinite-card-slider",
    pen: "RwKwLWK",
    group: "scroll",
    zh: [
      "用滚动、拖动和按钮切换循环卡片",
      "点击 Next 和 Prev 切换一张，再横向拖动或滚动，观察松手后的落点。",
      "三种操作控制同一组编号卡片。停止时卡片吸附到中心，跨过末张可继续浏览下一轮。",
    ],
    en: [
      "Controlling an infinite card slider three ways",
      "Try Next and Prev, then drag horizontally or scroll and watch where the cards settle.",
      "All three inputs control the same numbered cards. The slider snaps to a centered card and wraps beyond the end.",
    ],
  },
  // 文字动画
  {
    id: "rolling-text",
    pen: "dPMjJWv",
    group: "text",
    zh: [
      "用逐字翻转衔接四层文字",
      "观察同一个词连续滚过的过程，先跟踪首字母，再看末尾字母。",
      "四层文字在不同时间开始绕水平轴翻转。同一层内字母依次经过正面，产生连续滚动的效果。",
    ],
    en: [
      "Rolling four layers of text with staggered letters",
      "Watch the word roll through several cycles. Track the first letter, then the last letter.",
      "The four text layers start their turns at different times. Each letter rotates across the front in sequence within its own layer.",
    ],
  },
  {
    id: "horizontal-text",
    pen: "MYyBrZw",
    group: "text",
    zh: [
      "在横向移动的文字中逐字对齐基线",
      "在演示内向下滚动，跟随从右侧进入的字母。再向上滚动，观察单个字母的位置和角度。",
      "滚动时整行文字向左移动。新出现的字母从各自的垂直偏移和倾角过渡到基线，回滚时沿原轨迹返回。",
    ],
    en: [
      "Aligning letters inside a horizontally scrolling line",
      "Scroll down and follow the letters entering from the right. Scroll back while watching one letter's height and angle.",
      "The line travels left with scroll. Incoming letters move from different offsets and angles to the baseline, retracing their motion on the return.",
    ],
  },
  {
    id: "revert-after-animation",
    pen: "poZaJQa",
    group: "text",
    zh: [
      "在逐字入场后恢复完整文本",
      "点击 animate me，跟踪一两个字母的翻转，待标题完全出现后尝试选择文字。",
      "字符从下方翻转、放大并依次显现。入场结束后拆字包装被移除，标题恢复成连续的原文。",
    ],
    en: [
      "Restoring intact text after a character entrance",
      "Click animate me, follow a few letters as they turn, then select the text once the heading settles.",
      "Letters rise, rotate and scale into view one at a time. After the entrance the character wrappers are removed and the original text is restored.",
    ],
  },
  {
    id: "ignore-nested-elements",
    pen: "JojaebV",
    group: "text",
    zh: [
      "逐词动画中保留上标结构",
      "观看标题逐词落下，留意数字上标和商标符号的位置。",
      "文字按词错峰移动和旋转，两处上标保留原来的元素结构，和相邻词一起显示。",
    ],
    en: [
      "Keeping superscripts intact during a word entrance",
      "Watch the words enter and look closely at the raised number and trademark symbol.",
      "Words move and rotate in sequence while both superscript elements keep their original structure within the heading.",
    ],
  },
  {
    id: "responsive-line-splits-on-scroll",
    pen: "GggpRoB",
    group: "text",
    zh: [
      "让随滚动显现的文字适应重新换行",
      "滚动穿过一段文字，改变窗口宽度，再回滚同一段落。",
      "每一行从自己的遮罩内显现。宽度变化后按新的换行位置重建动画，回滚时沿新行边界收起。",
    ],
    en: [
      "Resplitting a scroll reveal when lines wrap",
      "Scroll through a paragraph, change the window width, then scroll back through the same paragraph.",
      "Each line rises within its own mask. Resizing recomputes the line breaks and the reveal so the return follows the new lines.",
    ],
  },
  {
    id: "text-masking",
    pen: "LEYqezo",
    group: "text",
    zh: [
      "慢放观察逐行遮罩显现",
      "等待段落出现，点击 Replay Slowly，观察紧邻两行之间的边界。",
      "各行从本行下边缘向上显现，行外文字被裁切。慢放会从开头以原速的五分之一重播。",
    ],
    en: [
      "Replaying a masked line reveal in slow motion",
      "Let the paragraph appear, then click Replay Slowly and watch the boundary between two neighboring lines.",
      "Each line rises into view from below its own clipped window. Replay starts at the beginning and runs at one fifth of the original speed.",
    ],
  },
  {
    id: "animate-text-replacement",
    pen: "bGPBpeY",
    group: "text",
    zh: [
      "在按钮内逐字更新发送状态",
      "点击 Send，观察文字如何进入发送中状态，等待最后的完成反馈。",
      "按钮显示 Sending，省略号反复变化，最后显示 Sent!。再次点击能重新播放。",
    ],
    en: [
      "Replacing a send button’s label in place",
      "Click Send, watch the pending label and wait for confirmation.",
      "The button spells out Sending, animates its trailing dots and ends on Sent!. Clicking again replays the sequence.",
    ],
  },
  {
    id: "text-scrambling",
    pen: "QWzZwxR",
    group: "text",
    zh: [
      "用随机字符渐进揭示下一句",
      "连续点击「下一项」 切换三段文字，每次等待随机字符稳定后再继续。",
      "中间字符持续变化并逐步组成目标句。第三段显现时带有边框强调，继续切换会返回首段。",
    ],
    en: [
      "Resolving scrambled text into the next sentence",
      "Cycle through the three blurbs with Next, waiting for the letters to settle each time.",
      "Random characters resolve into each target sentence. The third blurb gains a border and the following click returns to the first.",
    ],
  },
  {
    id: "animate-text",
    pen: "xxmaNYj",
    group: "text",
    zh: [
      "对照按字符、单词和行入场",
      "依次点击「字符」「单词」和「整行」，比较同一句话的入场方式。",
      "字符从右侧逐个滑入，单词从上方带旋转落下，整行文字绕水平轴翻入。",
    ],
    en: [
      "Comparing character, word and line entrances",
      "Try Characters, Words and Lines in sequence and compare the same sentence in each mode.",
      "Characters slide in from the right, words drop in with rotation, and full lines rotate into view around a horizontal axis.",
    ],
  },
  {
    id: "directional-marquee",
    pen: "zYaxEKV",
    group: "text",
    zh: [
      "随滚动方向切换跑马灯",
      "先看文字自行横移，再向下和向上滚动，比较方向改变和速度回落的过程。",
      "滚动会短暂加快文字横移。反向输入会反转跑马灯，停止输入后文字以较低速度循环。",
    ],
    en: [
      "Changing a marquee’s direction with the wheel",
      "Watch the text loop, then scroll down and up and compare its direction and speed.",
      "A wheel gesture accelerates the marquee. Reversing the gesture changes its direction, and it settles back to a slower loop.",
    ],
  },
  // SVG 绘制、路径与形变
  {
    id: "curve-swipe",
    pen: "EaKpEpJ",
    group: "svg",
    zh: [
      "用弯曲边缘扫过画面",
      "点击画面触发遮罩，再次点击让过渡倒放。观察遮罩经过画面中央时的边缘。",
      "遮罩前沿在移动途中形成拱形，到达边界时展平。重复点击可沿同一曲线往返。",
    ],
    en: [
      "Sweeping a curved edge across the screen",
      "Click the stage to move the overlay, then click again to reverse it. Follow the edge as it crosses the middle.",
      "The edge bows during the sweep and straightens at the boundary. Further clicks move it back and forth along the same transition.",
    ],
  },
  {
    id: "converttopath",
    pen: "gagNeR",
    group: "svg",
    zh: [
      "把三种基本图形转换成可形变路径",
      "依次跟踪三角形、方形和圆形。等最后一个图形变形后继续观察回程。",
      "三种基本图形按顺序过渡到各自的目标轮廓，短暂停顿后按相反的顺序恢复。",
    ],
    en: [
      "Converting geometric shapes into morphable paths",
      "Follow the triangle, square and circle in order. Keep watching after the last one changes shape.",
      "The three primitives morph into their respective destination outlines in sequence, pause briefly, then return in reverse order.",
    ],
  },
  {
    id: "shape-index",
    pen: "NWZMKXv",
    group: "svg",
    zh: [
      "比较不同路径起点产生的变形轨迹",
      "对照 default、3、6 和 9 四组图形。关注同一个边角在形变中向哪个方向移动。",
      "四组使用相同的源轮廓和目标轮廓。不同的 shapeIndex 改变点的对应关系，因此中间轮廓各不相同。",
    ],
    en: [
      "Comparing morphs with different point mappings",
      "Compare the four versions labeled default, 3, 6 and 9. Follow a corner as each shape morphs.",
      "All four share the same source and destination outlines. Changing shapeIndex pairs their points differently, producing distinct intermediate contours.",
    ],
  },
  {
    id: "smooth-morph",
    pen: "EaKLgKZ",
    group: "svg",
    zh: [
      "调节锚点数量，让轮廓平滑过渡",
      "打开控制面板和 Show anchors，调节 Points。切换 Smooth GSAP 和 Zoom，对照轮廓边缘与锚点间距。",
      "启用平滑后可调整点数和重绘设置。放大会显示更细的局部差异，点击图形区域可暂停观察中间轮廓。",
    ],
    en: [
      "Adjusting anchor density to smooth a morph",
      "Open Controls, show the anchors and change Points. Toggle Smooth GSAP and Zoom to inspect the edge and anchor spacing.",
      "Smoothing enables the point-count and redraw settings. Zoom magnifies local details and clicking the artwork pauses the morph for inspection.",
    ],
  },
  {
    id: "dynamic-morphing",
    pen: "qBedXpg",
    group: "svg",
    zh: [
      "用多层波浪遮罩切换画面",
      "等开场的彩色遮罩停下后点击。多切换几次，跟踪最前一层的波浪边缘。",
      "各层带有时间差，边缘各点的启动延迟每次重新生成。相邻两次切换会改变图层穿过画面的先后顺序。",
    ],
    en: [
      "Switching scenes with layered wave masks",
      "Wait for the opening sweep to finish and click. Repeat and follow the leading edge of a colored layer.",
      "The layers travel at staggered times, with fresh delays along their edges on each run. Successive toggles reverse the layer order.",
    ],
  },
  {
    id: "motionpath-waypoints",
    pen: "raerLaK",
    group: "svg",
    zh: [
      "让图形沿曲线穿过滚动路标",
      "沿页面向下滚动，跟踪图形经过各区标记。缩窄窗口后再次从上往下滚动。",
      "图形通过一条连续曲线穿过路标中心。改变宽度后按新布局重算路线，反向滚动时图形沿曲线退回。",
    ],
    en: [
      "Moving a shape through scroll waypoints",
      "Scroll down and follow the shape through the section markers. Narrow the window and scroll through the route again.",
      "The path curves through the marker centers. Resizing recomputes the route for the new layout, and scrolling upward moves the shape back along it.",
    ],
  },
  {
    id: "curvemode",
    pen: "zxvRmrY",
    group: "svg",
    zh: [
      "比较曲线手柄在形变途中是否保持对齐",
      "打开 Controls，显示手柄。切换 curveMode，用底部进度条拖到形变中段，比较锚点两侧手柄的方向。",
      "手柄夹角偏差超过五度时标记会变红。启用曲线模式可比较按角度和长度插值时的手柄轨迹。",
    ],
    en: [
      "Comparing handle alignment during a morph",
      "Open Controls and show the handles. Toggle curveMode and scrub to the middle to compare the handle directions on either side of the anchor.",
      "The handles turn red when their alignment differs by more than five degrees. Curve mode changes their trajectory by interpolating angle and length.",
    ],
  },
  {
    id: "morph-between-svg-shapes",
    pen: "MWMVKmp",
    group: "svg",
    zh: [
      "在多种图标轮廓间连续变形",
      "观察对话框、火箭和闪电之间的过渡。使用底部播放控件查看中间轮廓。",
      "同一条可见路径连续变形，在每一段终点与对应图标的轮廓重合。",
    ],
    en: [
      "Morphing one path through a series of icons",
      "Watch the speech bubble, rocket and lightning bolt. Use the playback controls to inspect an intermediate contour.",
      "A single visible path deforms continuously and matches the target icon at the end of each transition.",
    ],
  },
  {
    id: "draw-a-path",
    pen: "OJeOewJ",
    group: "svg",
    zh: [
      "沿同一条路径绘制并擦除描边",
      "顺着彩色线条的前端观察完整一轮，比较出现和消失的方向。",
      "线条先从起点绘制到终点，随后从起点开始擦除，末段消失后重新循环。",
    ],
    en: [
      "Drawing and erasing an SVG stroke",
      "Follow the leading end of the colored stroke for a full cycle and compare the two phases.",
      "The stroke traces the full path, then clears from its starting end until the remaining segment disappears.",
    ],
  },
  {
    id: "edit-a-path-in-the-browser",
    pen: "MWMVKJp",
    group: "svg",
    zh: [
      "在浏览器里拖动运动路径的锚点",
      "选中路径并拖动一个锚点或它的手柄，再看小方块经过修改的部分。",
      "拖动会改变曲线的形状。移动中的方块在接下来的循环中经过新的路径位置。",
    ],
    en: [
      "Editing a motion path in the browser",
      "Select the path and drag an anchor or handle. Follow the square through the edited section.",
      "Moving a control point changes the curve. The traveling square follows the new trajectory.",
    ],
  },
  {
    id: "animate-along-a-path",
    pen: "jOjzWqW",
    group: "svg",
    zh: [
      "沿 SVG 轮廓匀速移动",
      "跟随渐变方块走过曲线与直角，观察它再次回到起点。",
      "方块按固定节奏沿路径运动，经过交叉处时仍沿路径本来的顺序继续。",
    ],
    en: [
      "Following a winding SVG path",
      "Track the gradient square through bends and corners until it returns to the start.",
      "The square follows the path at a steady pace and preserves the drawing order through crossings.",
    ],
  },
  // Canvas 与 WebGL
  {
    id: "canvas-particles",
    pen: "NWZRRNb",
    group: "canvas",
    zh: [
      "在画布中心收拢旋转的粒子",
      "观察彩色图形从画面边缘向中心收缩。点击画布暂停，再点击继续。",
      "粒子边移动边旋转、缩小。暂停会逐渐停住当前画面，恢复后从同一位置继续。",
    ],
    en: [
      "Drawing particles that spiral toward the center",
      "Watch the colorful shapes shrink toward the center. Click the canvas to pause, then click again to resume.",
      "The particles rotate and shrink as they move inward. Pausing brings the current pattern to a stop and resuming continues from it.",
    ],
  },
  {
    id: "canvas-morphs",
    pen: "WYWZab",
    group: "canvas",
    zh: [
      "对照 Canvas 与 SVG 的同一帧形变",
      "观察并排的 Canvas 和 SVG。单击画面停在两种轮廓之间，再点一次恢复。",
      "两侧使用同一组路径点同步变形。暂停时两边都冻结在对应的中间轮廓。",
    ],
    en: [
      "Comparing the same shape morph in Canvas and SVG",
      "Watch the two renderings side by side. Click to freeze the shapes between two outlines, then click to resume.",
      "Both views follow the same interpolated path points. Pausing freezes the corresponding intermediate outlines on both sides.",
    ],
  },
  {
    id: "shader-on-scroll",
    pen: "EaVbXeM",
    group: "canvas",
    zh: [
      "让滚动速度改变图像的波纹和色边",
      "在风景照片间快速向下滚动，停住后再向上滚动，对照照片边缘。",
      "滚动越快，照片的波纹和分色越明显。反向滚动改变色边的偏移方向，停住后失真消退。",
    ],
    en: [
      "Distorting photographs with scroll velocity",
      "Scroll quickly through the landscapes, stop and then reverse direction while watching image edges.",
      "Faster scrolling strengthens the ripples and color separation. Reversing swaps the color offset and stopping lets the distortion subside.",
    ],
  },
  {
    id: "threejs-scroll-waypoints",
    pen: "GgpMeZp",
    group: "canvas",
    zh: [
      "沿滚动路标移动一个三维立方体",
      "缓慢向下滚动，观察立方体经过中间与末端标记，再反向滚回。",
      "同一块画布在三个布局位置间移动并改变尺寸，立方体在两段移动中分别转动。",
    ],
    en: [
      "Moving a rotating cube between scroll waypoints",
      "Scroll toward the middle and final markers, then scroll back through both.",
      "One canvas moves and resizes between three layout positions. The cube rotates during each leg of the journey.",
    ],
  },
];

export const groups = [
  ["timing", "播放与编排", "Playback and timing"],
  ["layout", "布局过渡", "Layout transitions"],
  ["pointer", "指针、拖动与手势", "Pointer, drag and gesture interactions"],
  ["scroll", "滚动与分屏", "Scrolling and pinned sections"],
  ["text", "文字动画", "Text animation"],
  ["svg", "SVG 绘制、路径与形变", "SVG drawing, paths and morphing"],
  ["canvas", "Canvas 与 WebGL", "Canvas and WebGL"],
];

export const additionalEnglish = Object.fromEntries(
  additionalCases.map(({ id, en: [title, tip, criterion] }) => [id, { title, tip, criterion }]),
);
