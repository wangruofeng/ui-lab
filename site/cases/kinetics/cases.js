export const collection = {
  id: "kinetics",
  title: "Kinetics",
  type: "参考项目",
  author: "Colorion",
  url: "https://kinetics.colorion.co/",
  artwork: {
    kind: "logo",
    src: "./assets/source-art/kinetics.svg"
  },
  description: "观察弹性、按压、焦点和翻转如何反馈操作。",
  categories: [
    {
      title: "拖动与回弹",
      items: [
        {
          "id": "rotary-knob",
          "title": "旋钮松手时吸附十档",
          "tip": "沿圆周拖动，或用方向键逐档调节。",
          "criterion": "拖动中读数连续改变，松手吸附到最近的 10 的倍数，转动范围为 270 度。",
          "reference": "https://kinetics.colorion.co/effects/rotary-knob/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/rotary-knob",
          "outline": []
        },
        {
          "id": "swipe-to-reveal",
          "title": "左滑露出操作区",
          "tip": "向左拖 95px 松手，再拖 96px。也可以按左右键。",
          "criterion": "不足 96px 时回弹，达到阈值时露出两个操作位。再次按下卡片收起。",
          "reference": "https://kinetics.colorion.co/effects/swipe-to-reveal/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/swipe-to-reveal",
          "outline": []
        },
        {
          id: "rubber-band-slider",
          title: "越过端点后回弹的滑块",
          tip: "拖住滑块越过两端，观察把手继续移动，填充和数值停在边界。",
          criterion: "越界时把手只走指针额外距离的 32%。松手回到端点，数值保持在 0.00 至 1.00。",
          reference: "https://kinetics.colorion.co/effects/rubber-band-slider/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/rubber-band-slider",
          outline: []
        },
        {
          id: "drag-to-dismiss",
          title: "滑动关闭卡片",
          tip: "左右拖动卡片，比较短拖和拖过 100px 后松手的结果。也可按左右方向键关闭。",
          criterion: "卡片随拖动倾斜、变淡。水平位移不超过 100px 时回弹，超过时向同侧飞出，随后自动返回。",
          reference: "https://kinetics.colorion.co/effects/drag-to-dismiss/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/drag-to-dismiss",
          outline: []
        },
        {
          id: "elastic-lasso",
          title: "反向框选与保留选区",
          tip: "从任意方向拖出矩形，松手后在空白处重新框选。",
          criterion: "圆心进入选区时圆点放大并变橙。松手隐藏选框，下一次框选替换上次结果。",
          reference: "https://kinetics.colorion.co/effects/elastic-lasso/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/elastic-lasso",
          outline: []
        },
        {
          id: "drag-stack-collect",
          title: "拖动时聚拢多个文件",
          tip: "按住任意文件向另一侧拖动，松开后观察三个文件的归位顺序。",
          criterion: "拖动时三个文件合成一叠并显示数量，松开后错峰回位。键盘按空格也能预览。",
          reference: "https://kinetics.colorion.co/effects/drag-stack-collect/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/drag-stack-collect",
          outline: []
        },
        {
          id: "kinetic-xy-pad",
          title: "双轴拖动与弹性归中",
          tip: "把圆钮拖向角落再松开。也可按方向键微调，按 Home 归中。",
          criterion: "两个坐标独立限制在横向 ±82 和纵向 ±38，松手后读数归零，圆钮弹回中心。",
          reference: "https://kinetics.colorion.co/effects/kinetic-xy-pad/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/kinetic-xy-pad",
          outline: []
        },
        {
          id: "magnetic-button",
          title: "靠近指针的磁吸按钮",
          tip: "从不同方向把指针移近按钮，再移出感应区。",
          criterion: "按钮跟随指针偏移一部分距离，移出后返回中心。",
          reference: "https://kinetics.colorion.co/effects/magnetic-button/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/magnetic-button",
          outline: []
        },
        {
          id: "switch-spring",
          title: "开关滑钮的越位回弹",
          tip: "点按开关并留意滑钮到达端点前后的运动。",
          criterion: "开关颜色和滑钮一起切换，滑钮短暂越过终点后回稳。",
          reference: "https://kinetics.colorion.co/effects/switch-spring/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/switch-spring",
          outline: []
        }
      ]
    },
    {
      title: "按压与切换",
      items: [
        {
          "id": "snap-rail",
          "title": "悬停预览，移出回到首项",
          "tip": "依次滑过三个时间单位，再将指针移开。",
          "criterion": "高亮滑到当前项，离开整组后返回第一项。键盘焦点也可预览。",
          "reference": "https://kinetics.colorion.co/effects/snap-rail/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/snap-rail",
          "outline": []
        },
        {
          id: "ripple-button",
          title: "从点击位置扩散波纹",
          tip: "分别点击按钮的左侧和右侧。",
          criterion: "波纹从对应的按下位置扩散，在按钮边缘被裁切后淡出。",
          reference: "https://kinetics.colorion.co/effects/ripple-button/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/ripple-button",
          outline: []
        },
        {
          id: "push-button",
          title: "按压按钮改变底边厚度",
          tip: "按住 Press me，保持片刻再松手。",
          criterion: "按钮面下移 5px，底部阴影从 6px 缩到 1px，松手时恢复。",
          reference: "https://kinetics.colorion.co/effects/push-button/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/push-button",
          outline: []
        },
        {
          id: "flip-card",
          title: "翻转双面卡片",
          tip: "点击正面翻到背面，再次点击返回。",
          criterion: "卡片绕纵轴旋转半圈，背面显示为橙色，反转后恢复深色正面。",
          reference: "https://kinetics.colorion.co/effects/flip-card/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/flip-card",
          outline: []
        },
        {
          id: "animated-tabs",
          title: "滑动选中标签背景",
          tip: "依次点击 Plan、Build 和 Ship。",
          criterion: "同一个胶囊背景移动到选中项，并适应按钮宽度。",
          reference: "https://kinetics.colorion.co/effects/animated-tabs/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/animated-tabs",
          outline: []
        }
      ]
    },
    {
      title: "展开与输入",
      items: [
        {
          "id": "pointer-tooltip",
          "title": "坐标先更新，提示框后跟上",
          "tip": "在区域内迅速斜移再停住。",
          "criterion": "读数先显示目标位置，提示框逐帧靠近，离开后隐藏。",
          "reference": "https://kinetics.colorion.co/effects/pointer-tooltip/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/pointer-tooltip",
          "outline": []
        },
        {
          "id": "expanding-search",
          "title": "焦点维持展开的搜索框",
          "tip": "悬停放大镜，点击后输入几个字，移开指针再移走焦点。",
          "criterion": "宽度由 56px 展开到 230px，有焦点时保持展开，失焦收起后文字仍保留。",
          "reference": "https://kinetics.colorion.co/effects/expanding-search/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/expanding-search",
          "outline": []
        },
        {
          "id": "pin-input",
          "title": "四位数字逐格输入",
          "tip": "逐个输入数字，在空格按退格键，再试试输入字母。",
          "criterion": "数字触发短促放大并自动前进，空格退格返回上一格，非数字不保留。",
          "reference": "https://kinetics.colorion.co/effects/pin-input/",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "kinetics/pin-input",
          "outline": []
        },
        {
          id: "card-resize",
          title: "点击展开卡片高度",
          tip: "点击 Tap to expand，再点一次收起。",
          criterion: "卡片从 64px 展开到 124px，详情逐渐显示，收起后隐藏。",
          reference: "https://kinetics.colorion.co/effects/card-resize/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/card-resize",
          outline: []
        },
        {
          id: "accordion-spring",
          title: "展开带弹性箭头的问答",
          tip: "展开 Performance，再收起 Why springs。",
          criterion: "每一段可以独立开合，箭头随面板转向。",
          reference: "https://kinetics.colorion.co/effects/accordion-spring/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/accordion-spring",
          outline: []
        },
        {
          id: "floating-label",
          title: "浮动邮箱标签",
          tip: "聚焦空邮箱框、输入地址，再移出焦点。",
          criterion: "空框聚焦时标签上移，有值时保持，清空并失焦后回到原位。",
          reference: "https://kinetics.colorion.co/effects/floating-label/",
          kind: "interactive",
          demo: "embedded-case",
          variant: "kinetics/floating-label",
          outline: []
        }
      ]
    }
  ]
};

export const sourceEn = ["Kinetics", "Explore springs, pressure, focus and flips in response to input.", ["Drag and release", "Press and toggle", "Expansion and input"]];

export const copyEn = {
  "swipe-to-reveal": {"title": "Swipe to reveal actions", "tip": "Drag left by 95px and then by 96px, or use the arrow keys.", "criterion": "Only the second gesture reveals both action slots. Press the card again to close."},
  "rotary-knob": {"title": "Snap a dial on release", "tip": "Drag around the dial or step with the arrow keys.", "criterion": "The value tracks rotation across 270 degrees and rounds to the nearest multiple of ten on release."},
  "snap-rail": {"title": "Preview time scales on hover", "tip": "Move across the three units, then leave the group.", "criterion": "The highlight follows hover and returns to the first item on exit. Keyboard focus also previews a unit."},
  "pin-input": {"title": "Step through a four-digit code", "tip": "Type digits, press Backspace in an empty slot and try a letter.", "criterion": "Digits pop and advance focus. Backspace from an empty slot moves back and letters are discarded."},
  "expanding-search": {"title": "Keep a search field open on focus", "tip": "Hover, enter text, move away and then blur the field.", "criterion": "The width grows from 56px to 230px. Focus keeps it open and the query survives collapse."},
  "pointer-tooltip": {"title": "Let a coordinate label trail the pointer", "tip": "Move diagonally inside the panel and stop.", "criterion": "The readout changes immediately. The label eases toward it and hides on exit."},
  "kinetic-xy-pad": {
    title: "Return a two-axis control to center",
    tip: "Drag toward a corner and release. Arrow keys adjust the position and Home resets it.",
    criterion: "Coordinates clamp independently at ±82 and ±38. Releasing resets the readout and springs the puck home."
  },
  "drag-stack-collect": {
    title: "Gather files into a drag stack",
    tip: "Hold any file and drag across the row. Watch the order of return on release.",
    criterion: "Three files gather under a count badge and spring back in sequence. Space previews the stack."
  },
  "elastic-lasso": {
    title: "Select points in either direction",
    tip: "Drag a rectangle, release and draw another one over empty space.",
    criterion: "Enclosed centers highlight their dots. Release hides the rectangle and the next selection replaces the previous one."
  },
  "rubber-band-slider": {
    title: "Stretch a slider past its endpoints",
    tip: "Drag the thumb beyond either endpoint. The thumb keeps moving while the fill and value stop at the boundary.",
    criterion: "The thumb travels 32% of the extra pointer distance beyond an endpoint. Release to return to the boundary, with the value still between 0.00 and 1.00."
  },
  "drag-to-dismiss": {
    title: "Drag a card to dismiss it",
    tip: "Release after a short drag, then try dragging past 100px. The left and right arrow keys also dismiss the card.",
    criterion: "The card tilts and fades while dragging. It springs back up to 100px and flies off beyond that distance before returning."
  },
  "magnetic-button": {
    title: "Pull a magnetic button off center",
    tip: "Approach the button from different directions and leave the zone.",
    criterion: "It follows a fraction of pointer travel and returns to center on exit."
  },
  "switch-spring": {
    title: "Toggle a spring switch",
    tip: "Press the switch and watch the thumb near each end.",
    criterion: "The track changes color and the thumb briefly overshoots before settling."
  },
  "ripple-button": {
    title: "Anchor a ripple to the click",
    tip: "Press the left and right sides of the button.",
    criterion: "Each ripple starts at the pressed point, clips to the button and fades."
  },
  "push-button": {
    title: "Depress a raised button",
    tip: "Hold Press me, then release.",
    criterion: "The face drops five pixels while its bottom edge shrinks from six pixels to one."
  },
  "flip-card": {
    title: "Flip a two-sided card",
    tip: "Click the front, then click again to return.",
    criterion: "A half-turn reveals the orange back and reversing the turn restores the dark front."
  },
  "animated-tabs": {
    title: "Glide a pill between tabs",
    tip: "Select Plan, Build and Ship in turn.",
    criterion: "One pill slides behind the selected tab and matches its width."
  },
  "card-resize": {
    title: "Expand a compact card",
    tip: "Click Tap to expand, then click again.",
    criterion: "The card grows from 64 to 124 pixels and reveals its supporting text."
  },
  "accordion-spring": {
    title: "Open spring accordion panels",
    tip: "Open Performance and collapse Why springs.",
    criterion: "Each panel expands independently and its chevron turns with the content."
  },
  "floating-label": {
    title: "Float an email label",
    tip: "Focus the empty field, enter an address and leave it.",
    criterion: "The label stays raised while the field has a value and returns when empty and blurred."
  }
};
