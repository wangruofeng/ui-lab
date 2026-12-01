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
  "rubber-band-slider": {
    title: "Stretch a slider past its endpoints",
    tip: "Drag the thumb beyond either endpoint. The thumb keeps moving while the fill and value stop at the boundary.",
    criterion: "The thumb travels 32% of the extra pointer distance beyond an endpoint. Release to return to the boundary, with the value still between 0.00 and 1.00."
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
