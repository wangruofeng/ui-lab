const reference = "https://libraries.dev/beam#playground";

export const beamCases = [
  {
    id: "prompt-card",
    title: "提示词卡片 · 环绕发光",
    tip: "观察彩光沿卡片的圆角边框移动时，卡片中央的文字如何保持清晰。",
    criterion: "观察彩光经过卡片的四边和圆角。暂停时确认光效淡出，继续播放时确认光效恢复。",
  },
  {
    id: "icon-button",
    title: "图标按钮 · 紧凑边框发光",
    tip: "观察小尺寸光束在紧凑按钮上的覆盖范围，以及中央图标的辨识度。",
    criterion: "播放时确认彩光沿按钮的小圆角移动，中央图标保持清晰。暂停后观察按钮原有轮廓。",
  },
  {
    id: "search-bar",
    title: "搜索框 · 底边光束",
    tip: "观察光束如何沿搜索框底边移动，以及上沿和侧边的轮廓。",
    criterion: "观察完整一轮，确认光束沿底边移动，上沿保持静止。暂停和恢复播放，确认底边光效随之淡出和恢复。",
  },
  {
    id: "playground",
    title: "边框光效试验台 · 环绕与呼吸",
    tip: "播放后切换动效、类型、外观和颜色，比较沿边移动、内侧呼吸、外侧扩散和像素抖动。",
    criterion: "播放后分别测试大号环绕、底边线、内侧呼吸和外侧呼吸。切换柔光与像素抖动、彩色与单色，确认预览和可复制代码同步更新。暂停时观察效果淡出。",
  },
].map(item => ({
  ...item,
  id: item.id === "playground" ? "beam-playground" : item.id,
  kind: "interactive",
  demo: "embedded-case",
  variant: `beam/${item.id}`,
  reference,
  outline: [],
}));
