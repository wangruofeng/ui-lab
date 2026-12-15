const motions = [
  ["accessibility", "无障碍标记转动", "轮圈转过半圈，人物轻摆。", "The wheel turns half a revolution while the figure rocks."],
  ["activity", "脉搏轨迹重绘", "折线沿路径重新显现。", "A pulse traces the angular path again."],
  ["alarm-clock", "闹钟左右震响", "钟体与顶部铃铛的摆幅逐渐减小。", "The body and bells rock with diminishing amplitude."],
  ["anchor", "船锚减幅摆动", "船锚向两侧摆动后垂直停住。", "The anchor swings from side to side and settles upright."],
  ["angry", "怒容颤动", "五官短促左右震动后回正。", "The features shake sideways and return."],
  ["archive", "归档盒弹盖", "盖子先抬升，落下时盒身轻压。", "The lid lifts and the box compresses as it lands."],
  ["atom", "原子轨道旋转", "轨道旋转半周，中心点放大再缩小。", "The orbits turn halfway while the center pulses."],
  ["audio-lines", "音量柱起伏", "各竖线以不同幅度伸缩。", "The vertical bars stretch by different amounts."],
  ["audio-waveform", "波形压缩与回升", "波形先压低再达到不同峰值。", "The waveform compresses before rising to uneven peaks."],
  ["badge-check", "认证标记描勾", "外圈弹动，内部勾线重新画出。", "The badge pulses as the check draws in."],
  ["barcode", "条码明暗切换", "竖线依次减淡再恢复。", "The bars dim and return in sequence."],
  ["bike", "自行车穿越边界", "车身从右侧淡出再从左侧返回。", "The bicycle fades out on the right and reappears on the left."],
  ["blend", "色圈靠拢", "两圆相向移动，重叠面积变化后还原。", "Two circles converge and then restore their overlap."],
  ["bluetooth", "连接符号重绘", "折线重新描出，整体略微放大再复位。", "The angular path draws in and pulses."],
  ["book-open", "展开书页伸缩", "左右书页收窄再展开。", "The two pages narrow and reopen."],
  ["bot", "机器人点头", "头部上下弹动并左右倾斜。", "The head bobs and tilts to either side."],
  ["box", "立方体抬起倾斜", "立方体轻抬并左右倾斜后回落。", "The cube lifts and tips before settling."],
  ["brain", "脑回路脉动", "外轮廓伸缩，内部节点随之放大。", "The outline pulses and the inner nodes expand."],
  ["bug", "小虫爬动", "虫身摇摆并伴随短距离起伏。", "The body rocks and bobs in short steps."],
  ["calculator", "按键与显示区联动", "按键依次放大，显示区的横线重新出现。", "Keys pulse and the display line reappears."],
  ["calendar-days", "日历格逐点反馈", "日历轻弹，日期圆点放大后恢复。", "The calendar bounces and its date dots pulse."],
  ["chart-pie", "扇区抽出与归位", "右上扇区沿对角线移开再归位。", "The top right slice separates diagonally and returns."],
  ["check-check", "双勾先后描画", "两道勾线分开起笔，结束时均可见。", "Two checks draw separately and both remain visible."],
  ["cloud-rain", "云下落雨", "云层轻移，雨丝向下描出。", "The cloud shifts as the rain strokes draw down."],
  ["compass", "指南针越位校正", "指针越过半圈再反向修正。", "The needle overshoots a half turn and corrects itself."],
  ["copy", "复制图层错开", "两层相互错开，旋转后复位。", "The sheets separate and return after a turn."],
  ["cpu", "处理器核心收放", "中心方块先缩小，再放大并恢复。", "The central chip contracts, overshoots and settles."],
  ["database", "数据层落位", "上方盘片下移，与其余层叠合。", "The upper layer drops into the stack."],
  ["eye", "左右扫视与眨眼", "瞳孔横移，眼睛短暂闭合后睁开。", "The pupil moves sideways and the eye blinks."],
  ["gift", "礼盒开盖", "盒盖抬起再落回盒身。", "The lid jumps clear of the gift box and drops back."],
  ["globe", "经线翻转", "经线横向收窄再展开，外圈留在原处。", "The meridians narrow and expand inside the rim."],
  ["headphones", "耳罩随节拍跳动", "耳罩跟随两次强弱不同的节拍。", "The ear pads pulse to two uneven beats."],
  ["key", "钥匙转动试锁", "钥匙转过小角度再回摆。", "The key turns a few degrees and springs back."],
  ["lock", "锁体受阻摇晃", "锁体左右抖动后仍然闭合。", "The lock shakes sideways and stays closed."],
  ["mail", "翻开信封折页", "折页沿纵向翻转再盖回。", "The flap flips vertically and closes again."],
  ["map-pin", "图钉落点回摆", "标记上下落座并左右摇摆。", "The marker settles with a side to side wobble."],
  ["message-circle", "气泡收缩弹开", "气泡先缩小再略微放大，最后恢复。", "The bubble shrinks and rebounds beyond its resting size."],
  ["mic", "麦克风拾音脉动", "麦克风内外两层以不同幅度缩放。", "The capsule and its support pulse at different scales."],
  ["moon", "新月来回倾斜", "月牙先逆时针倾斜再摆回。", "The crescent tilts counterclockwise and swings back."],
  ["music", "两个音符交替打拍", "音符起伏时两个符头轮流放大。", "The note heads pulse in turn as the beam bobs."],
  ["navigation", "导航箭头偏转", "箭头缩小偏转后回到原方向。", "The arrow shrinks and veers before returning to its bearing."],
  ["pencil", "铅笔来回摆动", "笔身左右摆动，最后恢复斜放角度。", "The pencil rocks and returns to its original angle."],
  ["play", "播放三角前冲", "三角形向右冲出，略微回退后停住。", "The triangle moves right and recoils slightly before settling."],
  ["power", "按下电源开关", "中间短线下压，圆环弹动。", "The short stroke dips as the ring pulses."],
  ["printer", "打印机送纸", "纸张相对机身上移后回落。", "The paper lifts relative to the case and drops back."],
  ["radar", "雷达扫描一周", "扫描线转过一圈，目标点闪现。", "The sweep completes a turn as a target flashes."],
  ["rocket", "火箭斜向发射", "火箭向右上飞离，再从左下进入。", "The rocket exits at the upper right and enters from the lower left."],
  ["search", "放大镜来回搜寻", "镜圈沿斜向移动，握柄同时摆动。", "The lens scans diagonally as the handle rocks."],
  ["settings", "齿轮转动回弹", "齿轮转动约 30 度，中心圆同时缩放。", "The gear turns about 30 degrees while its center pulses."],
  ["shield-check", "盾牌内确认", "盾牌晃动后，勾线在内部显现。", "The shield rocks and the check appears inside."],
  ["shopping-cart", "购物车轻颠", "车身前后晃动并短暂抬升。", "The cart rocks back and forth and lifts briefly."],
  ["sparkles", "星芒错位旋转", "大小星芒以不同角度转动。", "Large and small glints rotate through different angles."],
  ["star", "收藏星形摆动", "星形放大，左右摆动逐渐减弱。", "The star grows and rocks with diminishing swings."],
  ["sun", "太阳光线呼吸", "太阳转动，周围光线的长度与亮度变化。", "The sun turns as its rays change length and brightness."],
  ["trash-2", "垃圾桶翻盖", "桶盖一侧掀起，落下时桶身略微压缩。", "One side of the lid lifts and the bin compresses on landing."],
  ["triangle-alert", "警告符号震动", "三角框弹动，感叹号左右晃动。", "The triangle pulses while the exclamation mark rocks."],
  ["umbrella", "伞面受压回弹", "伞面压扁变宽，再回到原来的弧度。", "The canopy flattens and widens before springing back."],
  ["wifi", "无线信号逐层扩散", "圆点放大，信号弧向外传播。", "The dot pulses and the arcs travel outward."],
  ["zap", "闪电闪烁", "闪电从半透明变亮并短暂放大。", "The bolt brightens from translucent and grows briefly."],
];

export const collection = {
  id: "animateicons",
  title: "AnimateIcons",
  type: "参考项目",
  author: "Avijit Dey",
  url: "https://animateicons.in/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/animateicons.png"
  },
  description: "逐个观察通知、状态及操作图标的关键动作。",
  categories: [
    {
      title: "控件中的图标",
      items: [
        {
          id: "buttons-tooltips",
          title: "整颗按钮触发图标反馈",
          tip: "将指针移到 Download 的文字上，再移到删除按钮。比较下载箭头和垃圾桶盖的动作。",
          criterion: "移入按钮的文字区域也会触发图标；删除提示随悬停或键盘焦点出现。移开后图标回到原位。",
          reference: "https://animateicons.in/icons/docs/examples/buttons",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/buttons-tooltips",
          outline: []
        }
      ]
    },
    {
      title: "动态图标",
      items: [
        ...motions.map(([id, title, criterion]) => ({
          id, title, criterion,
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          reference: `https://animateicons.in/icons/lucide/${id}`,
          kind: "interactive",
          demo: "embedded-case",
          variant: `animateicons/${id}`,
          outline: []
        })),
        {
          id: "bell-ring",
          title: "铃铛与铃舌的错位摆动",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "铃身摆幅递减，铃舌与两侧声波跟随。",
          reference: "https://animateicons.in/icons/lucide/bell-ring",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/bell-ring",
          outline: []
        },
        {
          id: "battery-charging",
          title: "充电闪电的弹跳反馈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "电池外壳与触点位移，内部闪电伸缩。",
          reference: "https://animateicons.in/icons/lucide/battery-charging",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/battery-charging",
          outline: []
        },
        {
          id: "camera",
          title: "模拟快门收缩的镜头",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "镜头先缩小再回弹，机身随快门轻动。",
          reference: "https://animateicons.in/icons/lucide/camera",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/camera",
          outline: []
        },
        {
          id: "hourglass",
          title: "沙漏翻转半圈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "沙漏绕中心转过 180 度。",
          reference: "https://animateicons.in/icons/lucide/hourglass",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/hourglass",
          outline: []
        },
        {
          id: "folder-open",
          title: "文件夹开启反馈",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "文件夹轻抬后落回，观察夹盖与底部的相对动作。",
          reference: "https://animateicons.in/icons/lucide/folder-open",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/folder-open",
          outline: []
        },
        {
          id: "scan-line",
          title: "扫描框内往返的横线",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "横线向上再向下扫描，最后回到中心。",
          reference: "https://animateicons.in/icons/lucide/scan-line",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/scan-line",
          outline: []
        },
        {
          id: "heart-pulse",
          title: "心跳线与心形的同步脉动",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "心形先放大后收回，心电线跟随脉冲。",
          reference: "https://animateicons.in/icons/lucide/heart-pulse",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/heart-pulse",
          outline: []
        },
        {
          id: "send",
          title: "纸飞机飞离并重新入场",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "飞机向右上飞出并渐隐，再从左下进入。",
          reference: "https://animateicons.in/icons/lucide/send",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/send",
          outline: []
        },
        {
          id: "refresh-cw",
          title: "刷新箭头的半圈旋转",
          tip: "悬停图标或按 Replay 重播，调整 Duration 可放慢观察。",
          criterion: "两个箭头一起旋转 180 度，中途略微收缩。",
          reference: "https://animateicons.in/icons/lucide/refresh-cw",
          kind: "interactive",
          demo: "embedded-case",
          variant: "animateicons/refresh-cw",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["AnimateIcons", "Inspect the motion of individual notification, status and action icons.", ["Icons inside controls", "Animated icons"]];

export const copyEn = {
  ...Object.fromEntries(motions.map(([id, , , criterion]) => [id, {
    title: id.replaceAll("-", " ").replace(/^./, first => first.toUpperCase()).replace("Trash 2", "Bin lid").replace("Wifi", "Wi-Fi"),
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion
  }])),
  "buttons-tooltips": {
    title: "Trigger the icon from the whole button",
    tip: "Hover the Download text, then the delete button. Compare the arrow movement with the lifting bin lid.",
    criterion: "Entering the text area also animates the icon. Hover or focus the delete button to see its label. Leaving returns the icon to rest."
  },
  "bell-ring": {
    title: "Ring a bell",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The bell rocks with decreasing amplitude while its clapper and sound waves respond."
  },
  "battery-charging": {
    title: "Pulse a charging battery",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The casing and terminal recoil while the inner bolt stretches."
  },
  camera: {
    title: "Trigger a camera shutter",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The lens contracts and overshoots as the body reacts."
  },
  hourglass: {
    title: "Turn over an hourglass",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The glass rotates half a turn around its center."
  },
  "folder-open": {
    title: "Lift an open folder",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The folder lifts and settles as its layers move."
  },
  "scan-line": {
    title: "Sweep a scan line",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The horizontal line sweeps up, down and back to center."
  },
  "heart-pulse": {
    title: "Pulse a heart monitor",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The outline expands and settles while the trace pulses."
  },
  send: {
    title: "Send a paper plane",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "The plane fades out toward the upper right and returns from the lower left."
  },
  "refresh-cw": {
    title: "Rotate the refresh arrows",
    tip: "Hover or press Replay. Increase Duration to slow down the movement.",
    criterion: "Both arrows rotate half a turn while briefly scaling down."
  }
};
