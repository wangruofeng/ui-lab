export const emblaCollection = {
  "id": "embla-carousel",
  "artwork": {
    "kind": "logo",
    "src": "./assets/source-art/embla-carousel.svg"
  },
  "type": "参考项目",
  "title": "Embla Carousel",
  "author": "David Jerleke",
  "description": "从基础拖动与分页，到自动播放、滚动补间和时间滚轮，体验官方全部预设示例。",
  "url": "https://www.embla-carousel.com/docs/examples/predefined",
  "categories": [
    {
      "title": "基础示例",
      "items": [
        {
          "id": "default",
          "title": "Default · 按页切换",
          "tip": "依次前进到最后一张，再用圆点回到第一页。",
          "criterion": "依次前进到最后一张，再用圆点回到第一页。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#default",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/default"
        },
        {
          "id": "loop",
          "title": "Loop · 首尾循环",
          "tip": "从第 5 张继续前进，观察第 1 张如何从同一方向进入。",
          "criterion": "前进和后退都可以跨过首尾，圆点跟随当前卡片。",
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#loop",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/loop"
        },
        {
          "id": "right-to-left",
          "title": "Right To Left · 从右向左排列",
          "tip": "点击下一页，观察新卡片从左侧进入。",
          "criterion": "点击下一页，观察新卡片从左侧进入。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#right-to-left",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/right-to-left"
        },
        {
          "id": "slides-to-scroll",
          "title": "Slides To Scroll · 成组翻页",
          "tip": "点击下一页，观察同屏两张卡片一起移动。",
          "criterion": "十张卡片对应五个分页圆点，每次前进一组。",
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#slides-to-scroll",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/slides-to-scroll"
        },
        {
          "id": "drag-free",
          "title": "Drag Free · 自由拖动",
          "tip": "快速拖动并松手，让轨道在两张卡片之间自然停下。",
          "criterion": "快速拖动并松手，让轨道在两张卡片之间自然停下。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#drag-free",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/drag-free"
        },
        {
          "id": "drag-free-snap",
          "title": "Drag Free Snap · 惯性吸附",
          "tip": "快速拖动后松手，观察轨道滑行后吸附到最近的停靠点。",
          "criterion": "快速拖动后松手，观察轨道滑行后吸附到最近的停靠点。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#drag-free-snap",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/drag-free-snap"
        },
        {
          "id": "align",
          "title": "Align · 居中对齐",
          "tip": "切换到首尾两张，观察卡片居中时两侧的留白。",
          "criterion": "切换到首尾两张，观察卡片居中时两侧的留白。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#align",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/align"
        },
        {
          "id": "variable-widths",
          "title": "Variable Widths · 不等宽卡片",
          "tip": "拖过宽窄不同的卡片，对照下方的位置计数。",
          "criterion": "拖过宽窄不同的卡片，对照下方的位置计数。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#variable-widths",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/variable-widths"
        },
        {
          "id": "y-axis",
          "title": "Y-axis · 纵向轮播",
          "tip": "上下拖动编号卡片，再用圆点跳到指定位置。",
          "criterion": "上下拖动编号卡片，再用圆点跳到指定位置。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#y-axis",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/y-axis"
        },
        {
          "id": "slides-per-view",
          "title": "Slides Per View · 响应式可见数量",
          "tip": "改变窗口宽度，比较一屏可见的卡片数量。",
          "criterion": "改变窗口宽度，比较一屏可见的卡片数量。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#slides-per-view",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/slides-per-view"
        },
        {
          "id": "thumbnails",
          "title": "Thumbnails · 缩略图导航",
          "tip": "点击下方编号，检查主卡片与缩略图选中状态同步。",
          "criterion": "点击下方编号，检查主卡片与缩略图选中状态同步。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#thumbnails",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/thumbnails"
        }
      ]
    },
    {
      "title": "插件示例",
      "items": [
        {
          "id": "accessibility",
          "title": "Accessibility · 无障碍导航",
          "tip": "用 Tab 定位翻页按钮，按 Enter 切换并检查读屏播报区域。",
          "criterion": "用 Tab 定位翻页按钮，按 Enter 切换并检查读屏播报区域。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#accessibility",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/accessibility"
        },
        {
          "id": "autoplay",
          "title": "Autoplay · 定时播放",
          "tip": "观察倒计时进度，暂停后再恢复自动翻页。",
          "criterion": "观察倒计时进度，暂停后再恢复自动翻页。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#autoplay",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/autoplay"
        },
        {
          "id": "auto-scroll",
          "title": "Auto Scroll · 连续自动滚动",
          "tip": "启动或暂停轨道，比较连续移动与按页跳转。",
          "criterion": "启动或暂停轨道，比较连续移动与按页跳转。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#auto-scroll",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/auto-scroll"
        },
        {
          "id": "auto-height",
          "title": "Auto Height · 自适应高度",
          "tip": "切换高度不同的卡片，观察视口底边和按钮位置。",
          "criterion": "切换高度不同的卡片，观察视口底边和按钮位置。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#auto-height",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/auto-height"
        },
        {
          "id": "fade",
          "title": "Fade · 交叉淡化",
          "tip": "切换照片，观察原位置的画面淡出和淡入。",
          "criterion": "切换照片，观察原位置的画面淡出和淡入。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#fade",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/fade"
        },
        {
          "id": "class-names",
          "title": "Class Names · 状态样式",
          "tip": "拖动卡片并切换选中项，观察状态类控制的外观。",
          "criterion": "拖动卡片并切换选中项，观察状态类控制的外观。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#class-names",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/class-names"
        }
      ]
    },
    {
      "title": "补间动画示例",
      "items": [
        {
          "id": "parallax",
          "title": "Parallax · 图片视差",
          "tip": "缓慢拖动照片，观察图像与外框的位移差。",
          "criterion": "缓慢拖动照片，观察图像与外框的位移差。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#parallax",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/parallax"
        },
        {
          "id": "scale",
          "title": "Scale · 随滚动缩放",
          "tip": "缓慢拖动，观察两侧卡片靠近中心时的大小变化。",
          "criterion": "卡片靠近中心时逐渐放大，跨过首尾后缩放连续。",
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#scale",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/scale"
        },
        {
          "id": "opacity",
          "title": "Opacity · 随滚动淡化",
          "tip": "缓慢拖动，观察卡片离开中心时逐渐变淡。",
          "criterion": "缓慢拖动，观察卡片离开中心时逐渐变淡。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#opacity",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/opacity"
        }
      ]
    },
    {
      "title": "其他示例",
      "items": [
        {
          "id": "progress",
          "title": "Progress · 连续滚动进度",
          "tip": "轻推轮播并松手，观察进度条跟随惯性滑动。",
          "criterion": "进度条随实际滚动距离变化，在两端分别到达起点和终点。",
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#progress",
          "outline": [],
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/progress"
        },
        {
          "id": "lazy-load",
          "title": "Lazy Load · 图片懒加载",
          "tip": "翻到尚未浏览的照片，观察加载指示器和图片出现的顺序。",
          "criterion": "翻到尚未浏览的照片，观察加载指示器和图片出现的顺序。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#lazy-load",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/lazy-load"
        },
        {
          "id": "scroll-bar",
          "title": "Scroll Bar · 可拖动滚动条",
          "tip": "拖动滚动条定位卡片，再拖动卡片检查滑块同步。",
          "criterion": "拖动滚动条定位卡片，再拖动卡片检查滑块同步。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#scroll-bar",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/scroll-bar"
        },
        {
          "id": "infinite-scroll",
          "title": "Infinite Scroll · 追加加载",
          "tip": "滑到末尾等待加载更多编号，然后继续向后拖动。",
          "criterion": "滑到末尾等待加载更多编号，然后继续向后拖动。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#infinite-scroll",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/infinite-scroll"
        },
        {
          "id": "ios-style-picker-default",
          "title": "IOS Style Picker Default · 有边界的时间滚轮",
          "tip": "分别上下拖动小时和分钟，检查首尾边界。",
          "criterion": "分别上下拖动小时和分钟，检查首尾边界。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#ios-style-picker-default",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/ios-style-picker-default"
        },
        {
          "id": "ios-style-picker-loop",
          "title": "IOS Style Picker Loop · 循环时间滚轮",
          "tip": "将小时或分钟拖过末尾，观察滚轮衔接回起点。",
          "criterion": "将小时或分钟拖过末尾，观察滚轮衔接回起点。",
          "outline": [],
          "reference": "https://www.embla-carousel.com/docs/examples/predefined#ios-style-picker-loop",
          "kind": "interactive",
          "demo": "embedded-case",
          "variant": "embla-carousel/ios-style-picker-loop"
        }
      ]
    }
  ]
};
