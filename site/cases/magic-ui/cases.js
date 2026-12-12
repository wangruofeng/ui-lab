const url = "https://magicui.design/docs/components";
const groups = [
  {
    "title": "按钮反馈",
    "items": [
      [
        "rainbow-button",
        "Rainbow Button · 彩虹描边",
        "观察按钮边缘和底部光晕的颜色如何循环。"
      ],
      [
        "shimmer-button",
        "Shimmer Button · 沿边扫光",
        "观察亮斑沿轮廓移动，再按住按钮查看下压反馈。"
      ],
      [
        "ripple-button",
        "Ripple Button · 点击位置涟漪",
        "分别点击按钮两端，检查浅蓝色波纹是否从点击处展开。"
      ],
      [
        "pulsating-button",
        "Pulsating Button · 脉冲光环",
        "观察半透明光环从按钮边缘扩展到 8px，再收回边缘。每个周期为 1.5 秒。"
      ],
      [
        "interactive-hover-button",
        "Interactive Hover Button · 悬停切换箭头",
        "移入再移出按钮，观察圆点展开、文字移动和箭头出现的顺序。"
      ]
    ]
  },
  {
    "title": "文字动效",
    "items": [
      [
        "hyper-text",
        "HyperText · 悬停解码文字",
        "等 HOVER ME! 稳定后移入指针，观察随机字符从左到右恢复原文。"
      ],
      [
        "text-3d-flip",
        "Text3DFlip · 逐字立体翻转",
        "移入英文句子，观察字符从首字开始依次向上翻转，翻完后文字仍在原位。"
      ],
      [
        "word-rotate",
        "WordRotate · 单词接力换位",
        "等待 Word 向下移出，再看 Rotate 从上方落入同一位置。"
      ],
      [
        "spinning-text",
        "SpinningText · 环形文字旋转",
        "追踪圆周上的一个分隔点，观察文字沿圆周旋转时如何保持字距。"
      ],
      [
        "aurora-text",
        "Aurora Text · 渐变文字",
        "比较 Ship 与 beautiful，观察渐变是否只在后一个词的笔画内流动。"
      ]
    ]
  },
  {
    "title": "背景图案",
    "items": [
      [
        "retro-grid",
        "Retro Grid · 透视网格",
        "沿网格追踪一条横线，观察近处和远处的格距。"
      ],
      [
        "interactive-grid-pattern",
        "InteractiveGridPattern · 指针扫过网格",
        "用指针划过斜网格，停在一格上，再移出。经过的格子逐渐淡出，停留处保持高亮。"
      ],
      [
        "animated-grid-pattern",
        "AnimatedGridPattern · 随机网格错峰亮起",
        "盯住同一个方格，观察它渐亮、淡出，再看其他位置如何错开时间亮起。"
      ],
      [
        "grid-pattern",
        "Grid Pattern · 局部点亮网格",
        "对照实心方格与细线网格，观察图案边缘的渐隐。"
      ]
    ]
  }
];

export const magicUiCollection = {
  id: "magic-ui", title: "Magic UI", author: "Magic UI", type: "参考项目", url,
  artwork: { kind: "logo", src: "./assets/source-art/magic-ui.svg" },
  description: "通过官方示例观察按钮反馈、文字动效和网格背景。",
  categories: groups.map(({ title, items }) => ({
    title, items: items.map(([id, title, tip]) => ({
      id, title, tip, criterion: tip, outline: [], reference: `${url}/${id}`,
      kind: "interactive", demo: "embedded-case", variant: `magic-ui/${id}`,
    })),
  })),
};
